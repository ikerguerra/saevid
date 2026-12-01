#!/usr/bin/env node
/**
 * Valida técnicamente archivos .glb optimizados y audita el gate de calidad (Fase 2.2).
 *
 * Uso:
 *   node scripts/validate-3d-glb.mjs --all
 *   node scripts/validate-3d-glb.mjs --file path/to/model.glb --slug delta
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getBounds, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import draco3d from "draco3dgltf";
import { MeshoptDecoder } from "meshoptimizer";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "scripts/3d-input-manifest.json");
const publicModelsRoot = path.join(root, "public/models");

const TARGET_BYTES = 2 * 1024 * 1024;
const MAX_BYTES = 3 * 1024 * 1024;

function parseArgs(argv) {
  const opts = { all: false, file: null, slug: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--all") opts.all = true;
    else if (arg === "--file") opts.file = argv[++i];
    else if (arg.startsWith("--file=")) opts.file = arg.split("=")[1];
    else if (arg === "--slug") opts.slug = argv[++i];
    else if (arg.startsWith("--slug=")) opts.slug = arg.split("=")[1];
  }
  return opts;
}

async function createIo() {
  await MeshoptDecoder.ready;
  return new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
    "draco3d.decoder": await draco3d.createDecoderModule(),
    "meshopt.decoder": MeshoptDecoder,
  });
}

export async function validateGlbFile({ filePath, expectedDimsMm = null }) {
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(filePath)) {
    return {
      ok: false,
      errors: [`Archivo no encontrado: ${filePath}`],
      warnings,
    };
  }

  const bytes = fs.statSync(filePath).size;
  const mb = (bytes / (1024 * 1024)).toFixed(2);
  if (bytes > MAX_BYTES) {
    errors.push(`Peso ${mb} MB supera el límite estricto de 3.00 MB.`);
  } else if (bytes > TARGET_BYTES) {
    warnings.push(
      `Peso ${mb} MB supera el objetivo ideal de 2.00 MB (aceptable <= 3.00 MB).`,
    );
  }

  const io = await createIo();
  const doc = await io.read(filePath);
  const rootNode = doc.getRoot();
  const scene = rootNode.getDefaultScene() || rootNode.listScenes()[0];
  if (!scene) {
    errors.push("El GLB no contiene ninguna escena válida.");
    return { ok: false, errors, warnings, bytes };
  }

  const meshes = rootNode.listMeshes();
  if (meshes.length === 0) {
    errors.push("El GLB no contiene mallas (meshes).");
  }

  const extensionsUsed = rootNode
    .listExtensionsUsed()
    .map((e) => e.extensionName);
  const hasCompression =
    extensionsUsed.includes("EXT_meshopt_compression") ||
    extensionsUsed.includes("KHR_draco_mesh_compression");
  if (!hasCompression) {
    warnings.push(
      "El GLB no declara compresión de geometría Meshopt ni Draco.",
    );
  }

  const textures = [];
  for (const tex of rootNode.listTextures()) {
    const mime = tex.getMimeType();
    const img = tex.getImage();
    let dims = null;
    if (img) {
      const meta = await sharp(Buffer.from(img)).metadata();
      dims = { width: meta.width ?? 0, height: meta.height ?? 0 };
      if ((meta.width ?? 0) > 2048 || (meta.height ?? 0) > 2048) {
        errors.push(`Textura supera 2048 px (${meta.width}x${meta.height}).`);
      }
    }
    if (mime !== "image/webp") {
      warnings.push(
        `Textura en formato ${mime || "desconocido"} en lugar de image/webp.`,
      );
    }
    textures.push({ mime, dims });
  }

  const bounds = getBounds(scene);
  const centerVec = [
    (bounds.min[0] + bounds.max[0]) / 2,
    (bounds.min[1] + bounds.max[1]) / 2,
    (bounds.min[2] + bounds.max[2]) / 2,
  ];
  const maxOffset = Math.max(...centerVec.map((v) => Math.abs(v)));
  if (maxOffset > 0.02) {
    warnings.push(
      `El pivote está descentrado respecto a (0,0,0): desviación máx ${(maxOffset * 1000).toFixed(1)} mm.`,
    );
  }

  const spanX = bounds.max[0] - bounds.min[0];
  const spanY = bounds.max[1] - bounds.min[1];
  const spanZ = bounds.max[2] - bounds.min[2];
  if (expectedDimsMm) {
    const horizDims = [spanX, spanZ].sort((a, b) => a - b);
    const actualRatio = horizDims[1] > 0 ? horizDims[0] / horizDims[1] : 0;
    const expectedRatio = expectedDimsMm.width / expectedDimsMm.length;
    const ratioDiff = Math.abs(actualRatio - expectedRatio);
    if (ratioDiff > 0.12) {
      warnings.push(
        `Relación ancho/largo (${actualRatio.toFixed(2)}) difiere de la ficha real (${expectedRatio.toFixed(2)}). Verifica silueta visualmente.`,
      );
    }
  }

  return {
    ok: errors.length === 0,
    bytes,
    mb: Number(mb),
    extensionsUsed,
    textures,
    spanMm: {
      x: Math.round(spanX * 1000),
      y: Math.round(spanY * 1000),
      z: Math.round(spanZ * 1000),
    },
    errors,
    warnings,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  if (opts.all) {
    const files = fs.existsSync(publicModelsRoot)
      ? fs.readdirSync(publicModelsRoot).filter((f) => f.endsWith(".glb"))
      : [];
    if (files.length === 0) {
      console.log(
        "No hay modelos .glb en public/models/ todavía (pendiente Fase 2 de generación real).",
      );
      return;
    }
    let hasError = false;
    for (const f of files) {
      const slug = f
        .replace(/^sillin-carbono-saevid-/, "")
        .replace(/\.glb$/, "");
      const expectedDimsMm = manifest.models[slug]?.dimensionsMm ?? null;
      const res = await validateGlbFile({
        filePath: path.join(publicModelsRoot, f),
        expectedDimsMm,
      });
      console.log(
        `[validate-3d] ${f}: ${res.ok ? "PASS" : "FAIL"} (${res.mb} MB)`,
      );
      for (const w of res.warnings) console.warn(`  WARN: ${w}`);
      for (const e of res.errors) console.error(`  ERR:  ${e}`);
      if (!res.ok) hasError = true;
    }
    if (hasError) process.exit(1);
    return;
  }

  if (opts.file) {
    const expectedDimsMm = opts.slug
      ? (manifest.models[opts.slug]?.dimensionsMm ?? null)
      : null;
    const res = await validateGlbFile({
      filePath: path.resolve(root, opts.file),
      expectedDimsMm,
    });
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exit(1);
    return;
  }

  console.error(
    "Uso: node scripts/validate-3d-glb.mjs --all | --file <path.glb> [--slug <slug>]",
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
