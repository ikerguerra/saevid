#!/usr/bin/env node
/**
 * Comprueba que un sillín tiene su .glb optimizado validado técnicamente y
 * los 4 checks visuales marcados como true en exports/3d-validation/checklist.json.
 * Si cumple el Quality Gate completo, habilita `enabled: true, verified: true`
 * en src/data/catalog.ts.
 *
 * Uso:
 *   node scripts/activate-3d-model.mjs --slug delta
 *   node scripts/activate-3d-model.mjs --check-all
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateGlbFile } from "./validate-3d-glb.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const checklistPath = path.join(root, "exports/3d-validation/checklist.json");
const manifestPath = path.join(root, "scripts/3d-input-manifest.json");
const catalogPath = path.join(root, "src/data/catalog.ts");
const publicModelsRoot = path.join(root, "public/models");

const args = process.argv.slice(2);
const slugArg =
  args.find((a) => a.startsWith("--slug="))?.split("=")[1] ??
  (args.includes("--slug") ? args[args.indexOf("--slug") + 1] : null);
const checkAll = args.includes("--check-all");

async function evaluateSlug(slug, checklist, manifest) {
  const entry = checklist.models[slug];
  if (!entry) {
    return { slug, ready: false, reasons: ["No existe en checklist.json"] };
  }
  if (entry.targetMode === "gallery-only" || entry.status === "rejected") {
    return {
      slug,
      ready: false,
      reasons: ["Marcado como gallery-only / rechazado"],
    };
  }

  const reasons = [];
  for (const [k, v] of Object.entries(entry.checks || {})) {
    if (v !== true) {
      reasons.push(`Check visual pendiente en checklist.json: ${k}`);
    }
  }
  if (entry.status !== "approved") {
    reasons.push(
      `Estado en checklist.json es '${entry.status}' (se requiere 'approved').`,
    );
  }

  const glbPath = path.join(
    publicModelsRoot,
    `sillin-carbono-saevid-${slug}.glb`,
  );
  const tech = await validateGlbFile({
    filePath: glbPath,
    expectedDimsMm: manifest.models[slug]?.dimensionsMm ?? null,
  });
  if (!tech.ok) {
    reasons.push(...tech.errors);
  }

  return { slug, ready: reasons.length === 0, reasons, tech };
}

function enableInCatalog(slug) {
  const src = fs.readFileSync(catalogPath, "utf8");
  const slugPattern = new RegExp(
    `(slug:\\s*"${slug}"[\\s\\S]*?model3d:\\s*\\{[\\s\\S]*?)enabled:\\s*false([\\s\\S]*?)verified:\\s*false`,
  );
  if (!slugPattern.test(src)) {
    throw new Error(
      `No se encontró el bloque model3d pendiente para '${slug}' en src/data/catalog.ts (puede que ya esté activo).`,
    );
  }
  const updated = src.replace(slugPattern, "$1enabled: true$2verified: true");
  fs.writeFileSync(catalogPath, updated, "utf8");
}

async function main() {
  const checklist = JSON.parse(fs.readFileSync(checklistPath, "utf8"));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  if (checkAll) {
    for (const slug of Object.keys(checklist.models)) {
      const res = await evaluateSlug(slug, checklist, manifest);
      console.log(
        `[${res.ready ? "LISTO" : "PENDIENTE"}] ${slug}${res.reasons.length ? ` -> ${res.reasons.join("; ")}` : ""}`,
      );
    }
    return;
  }

  if (!slugArg) {
    console.error(
      "Uso: node scripts/activate-3d-model.mjs --slug <slug> | --check-all",
    );
    process.exit(1);
  }

  const res = await evaluateSlug(slugArg, checklist, manifest);
  if (!res.ready) {
    console.error(`Bloqueado (Quality Gate no superado para '${slugArg}'):`);
    for (const r of res.reasons) console.error(`  - ${r}`);
    process.exit(1);
  }

  enableInCatalog(slugArg);
  console.log(
    `Activado '${slugArg}' (enabled: true, verified: true) en src/data/catalog.ts.`,
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
