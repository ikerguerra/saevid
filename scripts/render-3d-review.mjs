#!/usr/bin/env node
/**
 * Renderizador comparativo local para el Quality Gate visual (Fase 2.2).
 *
 * Genera una hoja de contacto PNG (fotos reales arriba vs 6 ángulos renderizados del .glb abajo)
 * usando Playwright + @google/model-viewer + decodificadores locales (0 €, sin GPU externa).
 * El resultado queda listo para inspección visual o revisión asistida con Gemini/Antigravity.
 *
 * Uso:
 *   node scripts/render-3d-review.mjs --slug delta
 *   node scripts/render-3d-review.mjs --file path/to/model.glb --slug delta --out /tmp/delta-review.png
 *   node scripts/render-3d-review.mjs --all
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "scripts/3d-input-manifest.json");
const inputsRoot = path.join(root, "exports/3d-inputs");
const sourceImagesRoot = path.join(
  root,
  "exports/saevid-com-product-images/images",
);
const rawRoot = path.join(root, "exports/3d-raw");
const publicModelsRoot = path.join(root, "public/models");
const defaultReviewsRoot = path.join(root, "exports/3d-validation/reviews");

const ANGLES = [
  {
    id: "3q-front-left",
    label: "GLB · 3/4 Front-Left",
    orbit: "-45deg 62deg auto",
  },
  {
    id: "3q-rear-right",
    label: "GLB · 3/4 Rear-Right",
    orbit: "145deg 65deg auto",
  },
  {
    id: "profile-left",
    label: "GLB · Perfil Izq.",
    orbit: "-90deg 88deg auto",
  },
  { id: "top", label: "GLB · Superior", orbit: "0deg 0deg auto" },
  {
    id: "profile-right",
    label: "GLB · Perfil Der.",
    orbit: "90deg 88deg auto",
  },
  { id: "bottom", label: "GLB · Inferior / Railes", orbit: "0deg 175deg auto" },
];

function parseArgs(argv) {
  const opts = { all: false, slug: null, file: null, out: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--all") opts.all = true;
    else if (arg === "--slug") opts.slug = argv[++i];
    else if (arg.startsWith("--slug=")) opts.slug = arg.split("=")[1];
    else if (arg === "--file") opts.file = argv[++i];
    else if (arg.startsWith("--file=")) opts.file = arg.split("=")[1];
    else if (arg === "--out") opts.out = argv[++i];
    else if (arg.startsWith("--out=")) opts.out = arg.split("=")[1];
  }
  return opts;
}

function escapeXml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function makeLabelSvg(text, width = 360, height = 28) {
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">` +
      `<rect width="100%" height="100%" fill="#0c0c0c"/>` +
      `<text x="10" y="19" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#e5e5e5">${escapeXml(text)}</text>` +
      `</svg>`,
  );
}

async function startReviewServer(glbPath) {
  const mvJsPath = path.join(
    root,
    "node_modules/@google/model-viewer/dist/model-viewer.min.js",
  );
  const glbBuf = fs.readFileSync(glbPath);

  const stageHtml = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; background: #2c2c30; overflow: hidden; }
    model-viewer { width: 100%; height: 100%; display: block; background: #2c2c30; }
  </style>
  <script>
    window.ModelViewerElement = window.ModelViewerElement || {};
    window.ModelViewerElement.dracoDecoderLocation = "/vendor/draco/";
    window.ModelViewerElement.meshoptDecoderLocation = "/vendor/meshopt/meshopt_decoder.js";
  </script>
  <script type="module" src="/model-viewer.min.js"></script>
</head>
<body>
  <model-viewer
    id="mv"
    src="/target.glb"
    environment-image="neutral"
    tone-mapping="neutral"
    exposure="1.25"
    shadow-intensity="0.65"
    interaction-prompt="none"
    field-of-view="30deg"
    camera-orbit="-45deg 62deg auto"
  ></model-viewer>
</body>
</html>`;

  const server = http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    if (reqPath === "/stage.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(stageHtml);
      return;
    }
    if (reqPath === "/model-viewer.min.js") {
      res.writeHead(200, { "Content-Type": "application/javascript" });
      res.end(fs.readFileSync(mvJsPath));
      return;
    }
    if (reqPath === "/target.glb") {
      res.writeHead(200, { "Content-Type": "model/gltf-binary" });
      res.end(glbBuf);
      return;
    }
    if (reqPath.startsWith("/vendor/")) {
      const localPath = path.join(root, "public", reqPath.slice(1));
      if (fs.existsSync(localPath)) {
        const ct = localPath.endsWith(".wasm")
          ? "application/wasm"
          : "application/javascript";
        res.writeHead(200, { "Content-Type": ct });
        res.end(fs.readFileSync(localPath));
        return;
      }
    }
    res.writeHead(404);
    res.end("Not Found");
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  return { server, baseUrl: `http://127.0.0.1:${address.port}` };
}

async function renderReviewSheet({
  slug,
  glbPath,
  outPath,
  modelCfg,
  sharedBrowser = null,
}) {
  const { server, baseUrl } = await startReviewServer(glbPath);
  const tileW = 360;
  const imgH = 320;
  const labelH = 28;
  const tileH = imgH + labelH;
  const pad = 12;

  const browser =
    sharedBrowser ??
    (await chromium.launch({
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
      ],
    }));

  const renderedTiles = [];
  let page;
  try {
    page = await browser.newPage({
      viewport: { width: tileW, height: imgH },
    });
    await page.goto(`${baseUrl}/stage.html`, { waitUntil: "networkidle" });
    await page.waitForFunction(
      () => Boolean(document.querySelector("#mv")?.loaded),
      null,
      { timeout: 45000 },
    );

    for (const angle of ANGLES) {
      await page.evaluate(
        ({ orbit, isBottom }) => {
          const mv = document.querySelector("#mv");
          mv.shadowIntensity = isBottom ? 0 : 0.65;
          mv.exposure = isBottom ? 2.2 : 1.25;
          mv.cameraOrbit = orbit;
          mv.jumpCameraToGoal?.();
        },
        { orbit: angle.orbit, isBottom: angle.id === "bottom" },
      );
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      await page.waitForTimeout(120);
      const shot = await page.screenshot({ type: "png" });
      const labelSuffix =
        angle.id === "bottom" && modelCfg?.status === "restricted-3d"
          ? " (bloqueado web)"
          : "";
      renderedTiles.push({
        buf: shot,
        label: `${angle.label}${labelSuffix}`,
      });
    }
  } finally {
    await page?.close();
    if (!sharedBrowser) {
      await browser.close();
    }
    server.close();
  }

  // Fila superior: fotos reales del manifiesto (más decal de referencia si existe)
  const realPhotos = [];
  for (const v of modelCfg?.views ?? []) {
    const p = path.join(inputsRoot, slug, `${v.id}.png`);
    if (fs.existsSync(p)) {
      realPhotos.push({ file: p, label: `REAL · ${v.id}` });
    }
  }
  for (const r of modelCfg?.referenceOnly ?? []) {
    const p = path.join(sourceImagesRoot, r.source);
    if (fs.existsSync(p) && realPhotos.length < 6) {
      realPhotos.push({ file: p, label: `REF · ${r.id}` });
    }
  }

  const cols = 6;
  const headerH = 44;
  const canvasW = pad + cols * (tileW + pad);
  const canvasH = headerH + pad + 2 * (tileH + pad);

  const composites = [];
  composites.push({
    input: makeLabelSvg(
      `SAEViD QA VISUAL: ${slug.toUpperCase()} (${modelCfg?.status ?? "desconocido"}) — ${path.basename(glbPath)}`,
      canvasW - pad * 2,
      36,
    ),
    top: 8,
    left: pad,
  });

  for (let i = 0; i < cols; i++) {
    const left = pad + i * (tileW + pad);

    // Fila 1: foto real
    if (realPhotos[i]) {
      const resized = await sharp(realPhotos[i].file)
        .flatten({ background: "#2c2c30" })
        .resize(tileW, imgH, {
          fit: "contain",
          background: { r: 44, g: 44, b: 48, alpha: 1 },
        })
        .png()
        .toBuffer();
      composites.push({ input: resized, top: headerH + pad, left });
      composites.push({
        input: makeLabelSvg(realPhotos[i].label, tileW, labelH),
        top: headerH + pad + imgH,
        left,
      });
    }

    // Fila 2: render WebGL del GLB
    const glbTile = renderedTiles[i];
    if (glbTile) {
      const topRow2 = headerH + pad + tileH + pad;
      composites.push({ input: glbTile.buf, top: topRow2, left });
      composites.push({
        input: makeLabelSvg(glbTile.label, tileW, labelH),
        top: topRow2 + imgH,
        left,
      });
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 16, g: 16, b: 16, alpha: 1 },
    },
  })
    .composite(composites)
    .png()
    .toFile(outPath);

  console.log(`[render-3d-review] Hoja comparativa generada -> ${outPath}`);
}

function resolveGlbForSlug(slug) {
  const optPath = path.join(
    publicModelsRoot,
    `sillin-carbono-saevid-${slug}.glb`,
  );
  if (fs.existsSync(optPath)) return optPath;
  const rawPath = path.join(rawRoot, `${slug}.glb`);
  if (fs.existsSync(rawPath)) return rawPath;
  return null;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  if (opts.file) {
    if (!opts.slug) {
      throw new Error("Debes indicar --slug <slug> cuando pasas --file.");
    }
    const modelCfg = manifest.models[opts.slug] ?? null;
    const outPath = opts.out
      ? path.resolve(root, opts.out)
      : path.join(defaultReviewsRoot, `${opts.slug}-review.png`);
    await renderReviewSheet({
      slug: opts.slug,
      glbPath: path.resolve(root, opts.file),
      outPath,
      modelCfg,
    });
    return;
  }

  if (opts.slug) {
    const modelCfg = manifest.models[opts.slug];
    if (!modelCfg) {
      throw new Error(
        `Slug '${opts.slug}' no existe en scripts/3d-input-manifest.json.`,
      );
    }
    const glbPath = resolveGlbForSlug(opts.slug);
    if (!glbPath) {
      throw new Error(
        `No existe .glb en public/models/ ni en exports/3d-raw/ para '${opts.slug}'.`,
      );
    }
    const outPath = opts.out
      ? path.resolve(root, opts.out)
      : path.join(defaultReviewsRoot, `${opts.slug}-review.png`);
    await renderReviewSheet({ slug: opts.slug, glbPath, outPath, modelCfg });
    return;
  }

  if (opts.all) {
    let rendered = 0;
    const sharedBrowser = await chromium.launch({
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
      ],
    });
    try {
      for (const [slug, modelCfg] of Object.entries(manifest.models)) {
        const glbPath = resolveGlbForSlug(slug);
        if (!glbPath) continue;
        const outPath = path.join(defaultReviewsRoot, `${slug}-review.png`);
        await renderReviewSheet({
          slug,
          glbPath,
          outPath,
          modelCfg,
          sharedBrowser,
        });
        rendered += 1;
      }
    } finally {
      await sharedBrowser.close();
    }
    if (rendered === 0) {
      console.log(
        "No hay archivos .glb en public/models/ ni en exports/3d-raw/ para renderizar comparativas todavía.",
      );
    }
    return;
  }

  console.error(
    "Uso: node scripts/render-3d-review.mjs --all | --slug <slug> | --file <modelo.glb> --slug <slug>",
  );
  process.exit(1);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
