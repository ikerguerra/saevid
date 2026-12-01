#!/usr/bin/env python3
"""
Generador Multi-View por lotes con Microsoft TRELLIS (licencia MIT).
Pensado para ejecutarse en Google Colab (GPU L4 / A100 incluida en Google AI Pro)
o en cualquier máquina Linux con GPU NVIDIA >= 16 GB VRAM.

Respeta estrictamente la Política de Cero Invención:
- Solo lee los sillines marcados como `full-3d` o `restricted-3d` en
  `scripts/3d-input-manifest.json` (nunca `gallery-only`).
- Usa simultáneamente todas las vistas reales limpiadas de `exports/3d-inputs/<slug>/`.
"""

from __future__ import annotations

import argparse
import gc
import json
import os
from pathlib import Path

os.environ.setdefault("ATTN_BACKEND", "xformers")
os.environ.setdefault("SPCONV_ALGO", "native")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Genera modelos .glb crudos con TRELLIS Multi-Image (MIT)."
    )
    parser.add_argument(
        "--manifest",
        default="scripts/3d-input-manifest.json",
        help="Ruta a scripts/3d-input-manifest.json",
    )
    parser.add_argument(
        "--inputs-dir",
        default="exports/3d-inputs",
        help="Carpeta raíz con las subcarpetas <slug>/*.png limpiadas",
    )
    parser.add_argument(
        "--out-dir",
        default="exports/3d-raw",
        help="Carpeta destino para guardar <slug>.glb crudo",
    )
    parser.add_argument(
        "--only",
        default="",
        help="Lista separada por comas de slugs a procesar (por defecto todos)",
    )
    parser.add_argument(
        "--algo",
        choices=["multidiffusion", "stochastic"],
        default="multidiffusion",
        help="Modo multi-vista (multidiffusion recomendado en L4/A100; stochastic si falta VRAM)",
    )
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--ss-steps", type=int, default=16)
    parser.add_argument("--ss-cfg", type=float, default=7.5)
    parser.add_argument("--slat-steps", type=int, default=16)
    parser.add_argument("--slat-cfg", type=float, default=3.0)
    parser.add_argument("--simplify", type=float, default=0.95)
    parser.add_argument("--texture-size", type=int, default=1024)
    parser.add_argument(
        "--repo",
        default="JeffreyXiang/TRELLIS-image-large",
        help="Checkpoint Hugging Face MIT (fallback automático a microsoft/TRELLIS-image-large)",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Regenera aunque ya exista <slug>.glb en --out-dir",
    )
    return parser.parse_args()


def load_trellis_pipeline(primary_repo: str):
    import traceback
    from huggingface_hub import snapshot_download  # type: ignore
    from trellis import models as trellis_models  # type: ignore
    from trellis.pipelines import TrellisImageTo3DPipeline  # type: ignore

    candidates = [primary_repo]
    for fallback in ("JeffreyXiang/TRELLIS-image-large", "microsoft/TRELLIS-image-large"):
        if fallback not in candidates:
            candidates.append(fallback)

    orig_from_pretrained = trellis_models.from_pretrained
    real_errors: dict[str, Exception] = {}

    def _safe_model_from_pretrained(path: str, **kwargs):
        if path in real_errors:
            raise real_errors[path]
        try:
            return orig_from_pretrained(path, **kwargs)
        except Exception as exc:  # noqa: BLE001
            rel_key = f"ckpts/{path.split('ckpts/', 1)[1]}" if "ckpts/" in path else path
            real_errors[rel_key] = exc
            print(f"[trellis] Error real cargando '{path}': {exc}", flush=True)
            traceback.print_exc()
            raise

    last_err: Exception | None = None
    trellis_models.from_pretrained = _safe_model_from_pretrained
    try:
        for repo_id in candidates:
            real_errors.clear()
            try:
                print(f"[trellis] Descargando/verificando snapshot de '{repo_id}'...", flush=True)
                try:
                    source_path = snapshot_download(repo_id)
                except Exception as snap_err:  # noqa: BLE001
                    print(f"[trellis] Aviso en snapshot_download('{repo_id}'): {snap_err}", flush=True)
                    source_path = repo_id
                print(f"[trellis] Cargando checkpoint '{repo_id}'...", flush=True)
                pipe = TrellisImageTo3DPipeline.from_pretrained(source_path)
                pipe.cuda()
                return pipe
            except Exception as err:  # noqa: BLE001
                print(f"[trellis] Aviso cargando '{repo_id}': {err}", flush=True)
                last_err = err
    finally:
        trellis_models.from_pretrained = orig_from_pretrained
    raise RuntimeError(f"No se pudo cargar ningún checkpoint de TRELLIS: {last_err}")


def main() -> None:
    import torch  # type: ignore
    from PIL import Image
    from trellis.utils import postprocessing_utils  # type: ignore

    if not torch.cuda.is_available():
        raise RuntimeError(
            "No se detectó GPU NVIDIA / driver CUDA en PyTorch (torch.cuda.is_available() == False). "
            "En Google Colab ve a 'Entorno de ejecución → Cambiar tipo de entorno de ejecución', "
            "selecciona GPU L4 (24 GB) o A100 (40 GB) y vuelve a ejecutar."
        )
    gpu_name = torch.cuda.get_device_name(0)
    vram_gb = torch.cuda.get_device_properties(0).total_memory / (1024 ** 3)
    print(f"[trellis] GPU activa: {gpu_name} ({vram_gb:.1f} GB VRAM, CUDA {torch.version.cuda})")

    args = parse_args()
    manifest_path = Path(args.manifest).resolve()
    inputs_root = Path(args.inputs_dir).resolve()
    out_root = Path(args.out_dir).resolve()
    out_root.mkdir(parents=True, exist_ok=True)

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    only_slugs = {s.strip() for s in args.only.split(",") if s.strip()} if args.only else None

    selected = []
    for slug, model_cfg in manifest.get("models", {}).items():
        if model_cfg.get("status") not in ("full-3d", "restricted-3d"):
            continue
        if only_slugs and slug not in only_slugs:
            continue
        selected.append((slug, model_cfg))

    if not selected:
        raise SystemExit("No hay modelos elegibles para procesar en el manifiesto.")

    pipeline = load_trellis_pipeline(args.repo)

    for slug, model_cfg in selected:
        out_glb = out_root / f"{slug}.glb"
        if out_glb.exists() and not args.force:
            print(f"[trellis] Saltando '{slug}' (ya existe {out_glb.name}; usa --force para regenerar).")
            continue

        view_paths = [
            inputs_root / slug / f"{view['id']}.png" for view in model_cfg.get("views", [])
        ]
        missing = [str(p) for p in view_paths if not p.exists()]
        if missing:
            raise FileNotFoundError(
                f"Faltan vistas preprocesadas para '{slug}': {', '.join(missing)}"
            )

        print(
            f"\n[trellis] Generando '{slug}' ({model_cfg['status']}, {len(view_paths)} vistas, modo={args.algo})..."
        )
        # Mantiene la máscara alfa limpia sin re-ejecutar rembg
        preprocessed = [
            pipeline.preprocess_image(Image.open(p).convert("RGBA")) for p in view_paths
        ]

        outputs = pipeline.run_multi_image(
            preprocessed,
            num_samples=1,
            seed=args.seed,
            formats=["gaussian", "mesh"],
            preprocess_image=False,
            sparse_structure_sampler_params={
                "steps": args.ss_steps,
                "cfg_strength": args.ss_cfg,
            },
            slat_sampler_params={
                "steps": args.slat_steps,
                "cfg_strength": args.slat_cfg,
            },
            mode=args.algo,
        )

        glb = postprocessing_utils.to_glb(
            outputs["gaussian"][0],
            outputs["mesh"][0],
            simplify=args.simplify,
            texture_size=args.texture_size,
            verbose=False,
        )
        glb.export(str(out_glb))
        size_mb = out_glb.stat().st_size / (1024 * 1024)
        print(f"[trellis] OK -> {out_glb} ({size_mb:.2f} MB crudo)")

        del outputs, glb
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()

    print("\nLote completado. Descarga los .glb en exports/3d-raw/ y ejecuta:")
    print("  npm run 3d:optimize && npm run 3d:validate")


if __name__ == "__main__":
    main()
