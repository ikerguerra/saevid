#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const catalogPath = path.join(root, "src/data/catalog.ts");
const publicDir = path.join(root, "public");
const outDir = path.join(root, "exports/product-images");
const outImagesDir = path.join(outDir, "images");

function read(p) {
  return fs.readFileSync(p, "utf8");
}

function extractCatalogImages(source) {
  const items = [];
  // Capture each object block roughly by slug and image
  const slugRe = /slug:\s*"([^"]+)"/g;
  const imageRe = /image:\s*"([^"]+)"/g;
  const slugs = [...source.matchAll(slugRe)].map((m) => ({
    slug: m[1],
    index: m.index,
  }));
  const images = [...source.matchAll(imageRe)].map((m) => ({
    image: m[1],
    index: m.index,
  }));
  // Pair by order of appearance (catalog is simple and stable)
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    // find nearest preceding slug
    let slug = null;
    for (let j = slugs.length - 1; j >= 0; j--) {
      if (slugs[j].index < img.index) {
        slug = slugs[j].slug;
        break;
      }
    }
    items.push({ slug, image: img.image, source: "src/data/catalog.ts" });
  }
  return items;
}

function extractComponentImageRefs() {
  const refs = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (/\.(astro|ts|tsx|js|jsx)$/.test(ent.name)) {
        const src = read(p);
        const re = /(["'`])(\/images\/[^"'`]+\.(?:png|jpe?g|webp|avif|svg))\1/g;
        for (const m of src.matchAll(re)) {
          refs.push({
            image: m[2],
            source: path.relative(root, p).replaceAll("\\", "/"),
          });
        }
      }
    }
  };
  walk(path.join(root, "src"));
  return refs;
}

const catalogImages = extractCatalogImages(read(catalogPath));
const componentRefs = extractComponentImageRefs();

const allRefs = [...catalogImages, ...componentRefs];
const byImage = new Map();
for (const ref of allRefs) {
  if (!byImage.has(ref.image))
    byImage.set(ref.image, { image: ref.image, usedBy: [] });
  byImage.get(ref.image).usedBy.push(ref);
}

fs.mkdirSync(outImagesDir, { recursive: true });

const manifest = [];
for (const [image, info] of [...byImage.entries()].sort((a, b) =>
  a[0].localeCompare(b[0]),
)) {
  const rel = image.replace(/^\//, "");
  const srcPath = path.join(publicDir, rel);
  const exists = fs.existsSync(srcPath);
  let destPath = null;
  let bytes = null;
  if (exists) {
    destPath = path.join(outImagesDir, path.basename(rel));
    fs.copyFileSync(srcPath, destPath);
    bytes = fs.statSync(srcPath).size;
  }
  manifest.push({
    image,
    publicPath: "/" + rel.replaceAll("\\", "/"),
    sourceFile: exists
      ? path.relative(root, srcPath).replaceAll("\\", "/")
      : null,
    copiedTo: destPath
      ? path.relative(root, destPath).replaceAll("\\", "/")
      : null,
    exists,
    bytes,
    references: info.usedBy.map((r) => ({
      slug: r.slug || null,
      source: r.source,
    })),
  });
}

const summary = {
  generatedAt: new Date().toISOString(),
  outputDir: path.relative(root, outDir).replaceAll("\\", "/"),
  totalUniqueImages: manifest.length,
  totalExisting: manifest.filter((m) => m.exists).length,
  totalMissing: manifest.filter((m) => !m.exists).length,
  images: manifest,
};

fs.writeFileSync(
  path.join(outDir, "manifest.json"),
  JSON.stringify(summary, null, 2) + "\n",
  "utf8",
);

const csvLines = ["image,exists,bytes,copiedTo,slugs,sources"];
for (const m of manifest) {
  const slugs = [
    ...new Set(m.references.map((r) => r.slug).filter(Boolean)),
  ].join("|");
  const sources = [...new Set(m.references.map((r) => r.source))].join("|");
  csvLines.push(
    [m.image, m.exists, m.bytes ?? "", m.copiedTo ?? "", slugs, sources]
      .map((v) => `"${String(v).replaceAll('"', '""')}"`)
      .join(","),
  );
}
fs.writeFileSync(
  path.join(outDir, "manifest.csv"),
  csvLines.join("\n") + "\n",
  "utf8",
);

console.log(`Product images extracted to ${path.relative(root, outDir)}`);
console.log(`Unique images: ${summary.totalUniqueImages}`);
console.log(
  `Existing: ${summary.totalExisting} | Missing: ${summary.totalMissing}`,
);
for (const m of manifest) {
  const status = m.exists ? "OK" : "MISSING";
  const slugs =
    [...new Set(m.references.map((r) => r.slug).filter(Boolean))].join(", ") ||
    "-";
  console.log(
    `- [${status}] ${m.image} (${m.bytes ?? 0} bytes) slugs: ${slugs}`,
  );
}
