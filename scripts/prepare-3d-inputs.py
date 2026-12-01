#!/usr/bin/env python3
"""
Preprocesa las fotografías reales de cada sillín candidato (full-3d / restricted-3d)
para entregarlas limpias, sin sombras ni marcas de fondo, centradas y estandarizadas
a 1024x1024 px listas para motores Multi-View Image-to-3D.

Uso:
  python3 scripts/prepare-3d-inputs.py
  python3 scripts/prepare-3d-inputs.py --only delta,s1-2
  python3 scripts/prepare-3d-inputs.py --out /tmp/3d-inputs-preview --bg white
"""

from __future__ import annotations

import argparse
from collections import deque
import json
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MANIFEST = ROOT / "scripts" / "3d-input-manifest.json"


def pixel_lum(rgb: tuple[int, int, int]) -> float:
    return (rgb[0] + rgb[1] + rgb[2]) / 3.0


def pixel_sat(rgb: tuple[int, int, int]) -> int:
    return max(rgb) - min(rgb)


def local_gradient(px, w: int, h: int, x: int, y: int) -> float:
    c = pixel_lum(px[x, y])
    max_d = 0.0
    for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nx, ny = x + dx, y + dy
        if 0 <= nx < w and 0 <= ny < h:
            d = abs(c - pixel_lum(px[nx, ny]))
            if d > max_d:
                max_d = d
    return max_d


def strip_rgba_shadow(im: Image.Image, alpha_min: int = 205) -> Image.Image:
    rgba = im.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a <= alpha_min:
                px[x, y] = (255, 255, 255, 0)
            elif a < 245:
                # Remap residual anti-aliased edge cleanly without dark drop shadow halo
                new_a = int(round((a - alpha_min) / (245 - alpha_min) * 255))
                if max(r, g, b) < 35 and new_a < 180:
                    px[x, y] = (255, 255, 255, 0)
                else:
                    px[x, y] = (r, g, b, max(0, min(255, new_a)))
    return rgba


def fg_interior_gradient(px, bg: bytearray, w: int, h: int, x: int, y: int) -> float:
    c = pixel_lum(px[x, y])
    max_d = 0.0
    for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nx, ny = x + dx, y + dy
        if 0 <= nx < w and 0 <= ny < h and not bg[ny * w + nx]:
            d = abs(c - pixel_lum(px[nx, ny]))
            if d > max_d:
                max_d = d
    return max_d


def flood_background(
    im: Image.Image,
    hole_seeds: list[list[int]] | None = None,
    hole_threshold: int = 160,
    shadow_min_lum: int = 165,
) -> Image.Image:
    rgb = im.convert("RGB")
    w, h = rgb.size
    raw = rgb.tobytes()
    n_px = w * h
    lums = [0] * n_px
    sats = [0] * n_px
    for i in range(n_px):
        r = raw[i * 3]
        g = raw[i * 3 + 1]
        b = raw[i * 3 + 2]
        lums[i] = (r + g + b) // 3
        hi = r if r >= g else g
        if b > hi:
            hi = b
        lo = r if r <= g else g
        if b < lo:
            lo = b
        sats[i] = hi - lo

    def loc_grad(idx: int, x: int, y: int) -> int:
        c = lums[idx]
        md = 0
        if x > 0:
            d = abs(c - lums[idx - 1])
            if d > md:
                md = d
        if x + 1 < w:
            d = abs(c - lums[idx + 1])
            if d > md:
                md = d
        if y > 0:
            d = abs(c - lums[idx - w])
            if d > md:
                md = d
        if y + 1 < h:
            d = abs(c - lums[idx + w])
            if d > md:
                md = d
        return md

    def fg_grad(bg: bytearray, idx: int, x: int, y: int) -> int:
        c = lums[idx]
        md = 0
        if x > 0 and not bg[idx - 1]:
            d = abs(c - lums[idx - 1])
            if d > md:
                md = d
        if x + 1 < w and not bg[idx + 1]:
            d = abs(c - lums[idx + 1])
            if d > md:
                md = d
        if y > 0 and not bg[idx - w]:
            d = abs(c - lums[idx - w])
            if d > md:
                md = d
        if y + 1 < h and not bg[idx + w]:
            d = abs(c - lums[idx + w])
            if d > md:
                md = d
        return md

    # 0 = foreground, 1 = background
    bg = bytearray(n_px)
    q: deque[tuple[int, int]] = deque()

    # Phase 1: Seed from all outer image borders
    for x in range(w):
        for y in (0, h - 1):
            idx = y * w + x
            if lums[idx] >= 220 and sats[idx] <= 22:
                bg[idx] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not bg[idx] and lums[idx] >= 220 and sats[idx] <= 22:
                bg[idx] = 1
                q.append((x, y))

    # Flood bright/off-white studio backdrop & soft cast shadows
    while q:
        cx, cy = q.popleft()
        cur_lum = lums[cy * w + cx]
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not bg[nidx]:
                    nlum = lums[nidx]
                    nsat = sats[nidx]
                    if nlum >= 205 and nsat <= 26:
                        bg[nidx] = 1
                        q.append((nx, ny))
                    elif (
                        nlum >= max(185, shadow_min_lum)
                        and nsat <= 26
                        and abs(nlum - cur_lum) <= 14
                        and loc_grad(nidx, nx, ny) <= 22
                    ):
                        bg[nidx] = 1
                        q.append((nx, ny))

    # Phase 2: Peel smooth cast-shadow skirts upward from floor below (never top-down into highlights!)
    frontier: set[tuple[int, int]] = set()
    for y in range(1, h - 1):
        row = y * w
        for x in range(1, w - 1):
            idx = row + x
            if not bg[idx] and bg[idx + w]:
                frontier.add((x, y))

    for _ in range(120):
        peeled: list[tuple[int, int]] = []
        for x, y in frontier:
            idx = y * w + x
            if bg[idx]:
                continue
            if lums[idx] >= shadow_min_lum and sats[idx] <= 40 and fg_grad(bg, idx, x, y) <= 20:
                peeled.append((x, y))
        if not peeled:
            break
        next_frontier: set[tuple[int, int]] = set()
        for x, y in peeled:
            bg[y * w + x] = 1
        for x, y in peeled:
            # Propagate strictly upward and horizontally along the underside shadow
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1)):
                if 1 <= nx < w - 1 and 1 <= ny < h - 1 and not bg[ny * w + nx]:
                    next_frontier.add((nx, ny))
        frontier = next_frontier

    # Phase 3: Verified interior cutout / rail-gap / shadow-pocket seeds
    if hole_seeds:
        hq: deque[tuple[int, int]] = deque()
        for sx, sy in hole_seeds:
            if 0 <= sx < w and 0 <= sy < h:
                sidx = sy * w + sx
                if not bg[sidx] and lums[sidx] >= hole_threshold and sats[sidx] <= 40:
                    bg[sidx] = 1
                    hq.append((sx, sy))
        while hq:
            cx, cy = hq.popleft()
            cur_lum = lums[cy * w + cx]
            for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                if 0 <= nx < w and 0 <= ny < h:
                    nidx = ny * w + nx
                    if not bg[nidx]:
                        nlum = lums[nidx]
                        nsat = sats[nidx]
                        if (
                            nlum >= hole_threshold
                            and nsat <= 40
                            and (nlum >= 205 or (abs(nlum - cur_lum) <= 18 and fg_grad(bg, nidx, nx, ny) <= 24))
                        ):
                            bg[nidx] = 1
                            hq.append((nx, ny))

    # Build feathered alpha mask (soft 1px edge smoothing)
    alpha_bytes = bytes(0 if bg[i] else 255 for i in range(n_px))
    alpha = Image.frombytes("L", (w, h), alpha_bytes).filter(ImageFilter.GaussianBlur(radius=0.6))
    apx = alpha.load()
    for y in range(h):
        for x in range(w):
            v = apx[x, y]
            if v < 96:
                apx[x, y] = 0
            elif v > 215:
                apx[x, y] = 255

    rgba = rgb.convert("RGBA")
    rgba.putalpha(alpha)
    return rgba


def standardize_canvas(
    rgba: Image.Image,
    canvas_size: int,
    fill_ratio: float,
    rotate_deg: int,
    bg_mode: str,
) -> tuple[Image.Image, dict[str, int]]:
    if rotate_deg:
        # Negative in PIL rotates clockwise
        rgba = rgba.rotate(-rotate_deg, expand=True, resample=Image.Resampling.BICUBIC)

    alpha = rgba.getchannel("A")
    bbox = alpha.point(lambda v: 255 if v > 20 else 0).getbbox()
    if not bbox:
        raise ValueError("Empty foreground bounding box after background cleanup")

    cropped = rgba.crop(bbox)
    cw, ch = cropped.size
    target_max = int(round(canvas_size * fill_ratio))
    scale = min(target_max / cw, target_max / ch)
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    bg_color = (255, 255, 255, 255) if bg_mode == "white" else (255, 255, 255, 0)
    canvas = Image.new("RGBA", (canvas_size, canvas_size), bg_color)
    ox = (canvas_size - nw) // 2
    oy = (canvas_size - nh) // 2
    canvas.paste(resized, (ox, oy), resized)

    if bg_mode == "white":
        return canvas.convert("RGB"), {"width": nw, "height": nh}
    return canvas, {"width": nw, "height": nh}


def main() -> None:
    parser = argparse.ArgumentParser(description="Preprocess Saevid photos for 3D generation")
    parser.add_argument("--manifest", type=Path, default=DEFAULT_MANIFEST)
    parser.add_argument("--only", type=str, default="", help="Comma-separated model slugs")
    parser.add_argument("--out", type=Path, default=None, help="Override output directory")
    parser.add_argument(
        "--bg",
        choices=["transparent", "white"],
        default="transparent",
        help="Output background mode (default: transparent RGBA PNG)",
    )
    args = parser.parse_args()

    cfg = json.loads(args.manifest.read_text(encoding="utf-8"))
    source_dir = ROOT / cfg["sourceDir"]
    out_root = args.out if args.out else (ROOT / cfg["outputDir"])
    canvas_size = int(cfg["canvasSize"])
    fill_ratio = float(cfg["targetFillRatio"])

    only_slugs = {s.strip() for s in args.only.split(",") if s.strip()} if args.only else None

    summary = {"canvasSize": canvas_size, "bgMode": args.bg, "models": {}}

    for slug, model in cfg["models"].items():
        if only_slugs is not None and slug not in only_slugs:
            continue
        model_out = out_root / slug
        model_out.mkdir(parents=True, exist_ok=True)
        processed_views = []

        for view in model["views"]:
            src_path = source_dir / view["source"]
            if not src_path.exists():
                raise FileNotFoundError(f"Missing source image: {src_path}")

            with Image.open(src_path) as im:
                crop_rect = view.get("cropRect")
                if crop_rect:
                    im = im.crop(tuple(crop_rect))
                mode = view["mode"]
                if mode == "rgba-shadow-strip":
                    cleaned = strip_rgba_shadow(im, int(view.get("alphaMin", 205)))
                elif mode == "studio-floodfill":
                    cleaned = flood_background(
                        im,
                        hole_seeds=view.get("holeSeeds"),
                        hole_threshold=int(view.get("holeThreshold", 160)),
                        shadow_min_lum=int(view.get("shadowMinLum", 165)),
                    )
                else:
                    raise ValueError(f"Unknown mode: {mode}")

                std_im, dims = standardize_canvas(
                    cleaned,
                    canvas_size=canvas_size,
                    fill_ratio=fill_ratio,
                    rotate_deg=int(view.get("rotateDeg", 0)),
                    bg_mode=args.bg,
                )
                dest_path = model_out / f"{view['id']}.png"
                std_im.save(dest_path, format="PNG", optimize=True)

            processed_views.append(
                {
                    "id": view["id"],
                    "file": f"{view['id']}.png",
                    "source": view["source"],
                    "angle": view["angle"],
                    "subjectSizePx": dims,
                }
            )
            print(f"[{slug}] {view['id']}.png <- {view['source']} ({dims['width']}x{dims['height']})")

        summary["models"][slug] = {
            "status": model["status"],
            "finish": model["finish"],
            "dimensionsMm": model["dimensionsMm"],
            "camera": model["camera"],
            "views": processed_views,
        }

    out_root.mkdir(parents=True, exist_ok=True)
    (out_root / "batch-summary.json").write_text(
        json.dumps(summary, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"\nDone. Standardized 3D input batches written to: {out_root}")


if __name__ == "__main__":
    main()
