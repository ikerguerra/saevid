#!/usr/bin/env node
/**
 * Optimiza modelos .glb crudos para producción web (Fase 2.3).
 *
 * Operaciones sobre cada .glb:
 *   - Rotación opcional de alineación frontal (--rotate-y <deg>)
 *   - Normalización de escala física real en metros según catalog/manifest
 *   - Centrado exacto del pivote en (0, 0, 0) para órbita suave
 *   - Limpieza de grafo y duplicados (dedup, weld, prune)
 *   - Conversión y redimensionado de texturas a WebP (máx. 1024 px o 2048 px)
 *   - Compresión de geometría (Meshopt por defecto o Draco)
 *   - Gate de peso: ideal < 2 MB, máximo estricto 3 MB
 *
 * Uso:
 *   node scripts/optimize-3d.mjs --all
 *   node scripts/optimize-3d.mjs --slug delta --max-tex=2048 --compression=meshopt
 *   node scripts/optimize-3d.mjs --input raw.glb --output out.glb --length-mm=240
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getBounds, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import {
  center,
  dedup,
  draco,
  meshopt,
  prune,
  quantize,
  textureCompress,
  weld,
} from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "scripts/3d-input-manifest.json");
const rawRoot = path.join(root, "exports/3d-raw");
const publicModelsRoot = path.join(root, "public/models");

const TARGET_BYTES = 2 * 1024 * 1024;
const MAX_BYTES = 3 * 1024 * 1024;

function parseArgs(argv) {
  const opts = {
    all: false,
    slug: null,
    input: null,
    output: null,
    maxTex: 1024,
    compression: "meshopt",
    rotateY: 0,
    autoAlignZ: true,
    lengthMm: null,
    finish: "matte",
    allowOversize: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => argv[++i];
    if (arg === "--all") opts.all = true;
    else if (arg === "--allow-oversize") opts.allowOversize = true;
    else if (arg === "--no-auto-align") opts.autoAlignZ = false;
    else if (arg === "--slug") opts.slug = next();
    else if (arg.startsWith("--slug=")) opts.slug = arg.split("=")[1];
    else if (arg === "--input") opts.input = next();
    else if (arg.startsWith("--input=")) opts.input = arg.split("=")[1];
    else if (arg === "--output") opts.output = next();
    else if (arg.startsWith("--output=")) opts.output = arg.split("=")[1];
    else if (arg === "--max-tex") opts.maxTex = Number(next());
    else if (arg.startsWith("--max-tex="))
      opts.maxTex = Number(arg.split("=")[1]);
    else if (arg === "--compression") opts.compression = next();
    else if (arg.startsWith("--compression="))
      opts.compression = arg.split("=")[1];
    else if (arg === "--rotate-y") opts.rotateY = Number(next());
    else if (arg.startsWith("--rotate-y="))
      opts.rotateY = Number(arg.split("=")[1]);
    else if (arg === "--length-mm") opts.lengthMm = Number(next());
    else if (arg.startsWith("--length-mm="))
      opts.lengthMm = Number(arg.split("=")[1]);
    else if (arg === "--finish") opts.finish = next();
    else if (arg.startsWith("--finish=")) opts.finish = arg.split("=")[1];
  }
  return opts;
}

function yawToQuat(deg) {
  const rad = (deg * Math.PI) / 180;
  return [0, Math.sin(rad / 2), 0, Math.cos(rad / 2)];
}

async function createIo() {
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  return new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
    "draco3d.decoder": await draco3d.createDecoderModule(),
    "draco3d.encoder": await draco3d.createEncoderModule(),
    "meshopt.decoder": MeshoptDecoder,
    "meshopt.encoder": MeshoptEncoder,
  });
}

function normalizeCarbonPbrMaterials(doc, finish = "matte") {
  // trimesh exporta metallicFactor=1.0 y roughnessFactor=1.0 por defecto cuando falta textura MR;
  // en glTF PBR eso apaga toda reflexión difusa en carbono oscuro. Ajustamos al dieléctrico real.
  const isGloss = finish === "gloss";
  for (const mat of doc.getRoot().listMaterials()) {
    if (!mat.getMetallicRoughnessTexture()) {
      mat.setMetallicFactor(isGloss ? 0.04 : 0.03);
      mat.setRoughnessFactor(isGloss ? 0.18 : 0.52);
    }
  }
}

function applyOrientationAndScale(doc, { lengthMm, rotateY, autoAlignZ }) {
  const scene =
    doc.getRoot().getDefaultScene() || doc.getRoot().listScenes()[0];
  if (!scene) return;

  const initialBounds = getBounds(scene);
  const spanX = initialBounds.max[0] - initialBounds.min[0];
  const spanZ = initialBounds.max[2] - initialBounds.min[2];

  // Si el eje más largo está en X y se solicita alineación canónica, rotamos 90° en Y
  let totalYawDeg = rotateY;
  if (autoAlignZ && spanX > spanZ * 1.15) {
    totalYawDeg += 90;
  }

  const children = scene.listChildren();
  if (totalYawDeg !== 0 || lengthMm) {
    const wrapper = doc.createNode("SaevidNormalizedRoot");
    for (const child of children) {
      scene.removeChild(child);
      wrapper.addChild(child);
    }
    scene.addChild(wrapper);

    if (totalYawDeg !== 0) {
      wrapper.setRotation(yawToQuat(totalYawDeg));
    }

    if (lengthMm && lengthMm > 0) {
      const postRotBounds = getBounds(scene);
      const sx = postRotBounds.max[0] - postRotBounds.min[0];
      const sy = postRotBounds.max[1] - postRotBounds.min[1];
      const sz = postRotBounds.max[2] - postRotBounds.min[2];
      const longestSpan = Math.max(sx, sy, sz);
      if (longestSpan > 0) {
        const targetMeters = lengthMm / 1000;
        const s = targetMeters / longestSpan;
        wrapper.setScale([s, s, s]);
      }
    }
  }
}

export async function optimizeGlb({
  inputPath,
  outputPath,
  maxTex = 1024,
  compression = "meshopt",
  rotateY = 0,
  autoAlignZ = true,
  lengthMm = null,
  finish = "matte",
  allowOversize = false,
}) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`No existe el archivo de entrada: ${inputPath}`);
  }
  if (!["meshopt", "draco"].includes(compression)) {
    throw new Error(
      `Compresión no válida: ${compression}. Usa meshopt o draco.`,
    );
  }
  if (maxTex < 256 || maxTex > 2048) {
    throw new Error(
      `--max-tex debe estar entre 256 y 2048 px (recibido: ${maxTex}).`,
    );
  }

  const io = await createIo();
  const rawBytes = fs.statSync(inputPath).size;
  const doc = await io.read(inputPath);

  normalizeCarbonPbrMaterials(doc, finish);
  applyOrientationAndScale(doc, { lengthMm, rotateY, autoAlignZ });

  await doc.transform(
    center({ pivot: "center" }),
    dedup(),
    weld(),
    prune(),
    textureCompress({
      encoder: sharp,
      targetFormat: "webp",
      resize: [maxTex, maxTex],
      quality: 86,
      effort: 5,
    }),
  );

  if (compression === "meshopt") {
    await doc.transform(meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  } else {
    await doc.transform(quantize(), draco({ method: "edgebreaker" }));
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  await io.write(outputPath, doc);

  const outBytes = fs.statSync(outputPath).size;
  const rawMb = (rawBytes / (1024 * 1024)).toFixed(2);
  const outMb = (outBytes / (1024 * 1024)).toFixed(2);
  const pct = (((rawBytes - outBytes) / rawBytes) * 100).toFixed(1);

  const scene =
    doc.getRoot().getDefaultScene() || doc.getRoot().listScenes()[0];
  const bounds = scene ? getBounds(scene) : null;
  const span = bounds
    ? {
        xMm: Math.round((bounds.max[0] - bounds.min[0]) * 1000),
        yMm: Math.round((bounds.max[1] - bounds.min[1]) * 1000),
        zMm: Math.round((bounds.max[2] - bounds.min[2]) * 1000),
      }
    : null;

  console.log(
    `[optimize-3d] ${path.basename(inputPath)} (${rawMb} MB) -> ${path.relative(root, outputPath)} (${outMb} MB, -${pct}%) [${compression}, ${finish}, webp<=${maxTex}px]`,
  );
  if (span) {
    console.log(
      `              Dimensiones normalizadas: ${span.xMm} x ${span.yMm} x ${span.zMm} mm`,
    );
  }

  if (outBytes > MAX_BYTES && !allowOversize) {
    throw new Error(
      `El modelo optimizado supera el límite máximo de 3 MB (${outMb} MB). Reduce --max-tex o simplifica la malla.`,
    );
  }
  if (outBytes > TARGET_BYTES) {
    console.warn(
      `              AVISO: supera el objetivo ideal de 2 MB (${outMb} MB <= 3 MB).`,
    );
  }

  return { rawBytes, outBytes, span };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  if (opts.all) {
    let count = 0;
    for (const [slug, modelCfg] of Object.entries(manifest.models)) {
      const rawPath = path.join(rawRoot, `${slug}.glb`);
      if (!fs.existsSync(rawPath)) continue;
      const outPath = path.join(
        publicModelsRoot,
        `sillin-carbono-saevid-${slug}.glb`,
      );
      await optimizeGlb({
        inputPath: rawPath,
        outputPath: outPath,
        maxTex: opts.maxTex,
        compression: opts.compression,
        rotateY: opts.rotateY,
        autoAlignZ: opts.autoAlignZ,
        lengthMm: modelCfg.dimensionsMm?.length ?? null,
        finish: modelCfg.finish ?? opts.finish,
        allowOversize: opts.allowOversize,
      });
      count += 1;
    }
    if (count === 0) {
      console.log("No se encontraron archivos .glb crudos en exports/3d-raw/.");
    }
    return;
  }

  if (opts.slug) {
    const modelCfg = manifest.models[opts.slug];
    if (!modelCfg) {
      throw new Error(
        `Modelo '${opts.slug}' no está aprobado para 3D en 3d-input-manifest.json.`,
      );
    }
    const inputPath = opts.input
      ? path.resolve(root, opts.input)
      : path.join(rawRoot, `${opts.slug}.glb`);
    const outputPath = opts.output
      ? path.resolve(root, opts.output)
      : path.join(publicModelsRoot, `sillin-carbono-saevid-${opts.slug}.glb`);

    await optimizeGlb({
      inputPath,
      outputPath,
      maxTex: opts.maxTex,
      compression: opts.compression,
      rotateY: opts.rotateY,
      autoAlignZ: opts.autoAlignZ,
      lengthMm: opts.lengthMm ?? modelCfg.dimensionsMm?.length ?? null,
      finish: modelCfg.finish ?? opts.finish,
      allowOversize: opts.allowOversize,
    });
    return;
  }

  if (opts.input && opts.output) {
    await optimizeGlb({
      inputPath: path.resolve(root, opts.input),
      outputPath: path.resolve(root, opts.output),
      maxTex: opts.maxTex,
      compression: opts.compression,
      rotateY: opts.rotateY,
      autoAlignZ: opts.autoAlignZ,
      lengthMm: opts.lengthMm,
      finish: opts.finish,
      allowOversize: opts.allowOversize,
    });
    return;
  }

  console.error(
    "Uso: node scripts/optimize-3d.mjs --all | --slug <slug> | --input <in.glb> --output <out.glb>",
  );
  process.exit(1);
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
