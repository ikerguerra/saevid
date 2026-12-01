#!/usr/bin/env node
/**
 * Orquestador Multi-View Image-to-3D para Saevid (Fase 2).
 *
 * Modos recomendados a coste 0 € (licencia MIT, sin CC BY 4.0 ni exclusión UE):
 * 1) Google Colab + Google AI Pro (L4/A100, 200 compute units/mes):
 *      Abre `scripts/colab/saevid_trellis_multiview.ipynb` en Colab
 *      y descarga los crudos en `exports/3d-raw/<slug>.glb`.
 *
 * 2) Hugging Face Space gratuito (`trellis-community/TRELLIS` ZeroGPU):
 *      node scripts/generate-3d-multiview.mjs --provider=trellis-space --only=delta
 *      HF_TOKEN=... node scripts/generate-3d-multiview.mjs --provider=trellis-space
 *
 * 3) Comprobación manual sin red ni API key:
 *      node scripts/generate-3d-multiview.mjs
 *
 * Conectores secundarios opcionales (APIs comerciales de pago):
 *      MESHY_API_KEY=... node scripts/generate-3d-multiview.mjs --provider=meshy --only=delta
 *      TRIPO_API_KEY=... node scripts/generate-3d-multiview.mjs --provider=tripo --only=delta
 *
 * Política Cero Invención:
 *   - Solo procesa modelos clasificados como full-3d o restricted-3d en
 *     scripts/3d-input-manifest.json (nunca gallery-only).
 *   - Envía simultáneamente todas las vistas reales limpiadas de cada sillín.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "scripts/3d-input-manifest.json");
const inputsRoot = path.join(root, "exports/3d-inputs");
const rawRoot = path.join(root, "exports/3d-raw");

function parseArgs(argv) {
  const opts = {
    provider: "manual",
    onlySlugs: null,
    space: "trellis-community/TRELLIS",
    algo: "multidiffusion",
    seed: 42,
    force: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--provider=")) {
      opts.provider = arg.split("=")[1].toLowerCase();
    } else if (arg === "--provider") {
      opts.provider = (argv[++i] || "manual").toLowerCase();
    } else if (arg.startsWith("--only=")) {
      opts.onlySlugs = new Set(
        arg
          .split("=")[1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
    } else if (arg.startsWith("--space=")) {
      opts.space = arg.split("=")[1];
    } else if (arg.startsWith("--algo=")) {
      opts.algo = arg.split("=")[1];
    } else if (arg.startsWith("--seed=")) {
      opts.seed = Number(arg.split("=")[1]);
    } else if (arg === "--force") {
      opts.force = true;
    }
  }
  return opts;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function toDataUri(filePath) {
  const buf = fs.readFileSync(filePath);
  return `data:image/png;base64,${buf.toString("base64")}`;
}

function extractFileUrl(outputItem) {
  if (!outputItem) return null;
  if (typeof outputItem === "string") return outputItem;
  if (typeof outputItem === "object") {
    return outputItem.url || outputItem.path || null;
  }
  return null;
}

async function runTrellisSpace(slug, modelCfg, imagePaths, opts) {
  const { Client, handle_file } = await import("@gradio/client");
  const token = process.env.HF_TOKEN || undefined;

  console.log(
    `[trellis-space] Conectando a '${opts.space}' para '${slug}' (${imagePaths.length} vistas, modo=${opts.algo})...`,
  );

  let client;
  try {
    client = await Client.connect(opts.space, token ? { token } : undefined);
  } catch (err) {
    throw new Error(
      `No se pudo conectar al Space '${opts.space}': ${err.message}. Como alternativa 0 € usa scripts/colab/saevid_trellis_multiview.ipynb con Google AI Pro.`,
    );
  }

  try {
    const api = await client.view_api();
    const endpoints = api?.named_endpoints || {};

    if (endpoints["/start_session"]) {
      await client.predict("/start_session");
    }
    if (endpoints["/lambda_1"]) {
      // Activa la pestaña Multi-Image (is_multiimage = True en la sesión Gradio)
      await client.predict("/lambda_1");
    }

    const galleryInputs = imagePaths.map((imgPath) => ({
      image: handle_file(
        new Blob([fs.readFileSync(imgPath)], { type: "image/png" }),
      ),
      caption: null,
    }));

    let preGallery = galleryInputs;
    if (endpoints["/preprocess_images"]) {
      const preRes = await client.predict("/preprocess_images", {
        images: galleryInputs,
      });
      if (Array.isArray(preRes?.data?.[0]) && preRes.data[0].length > 0) {
        preGallery = preRes.data[0];
      }
    }

    const primaryImage = preGallery[0]?.image ?? galleryInputs[0].image;
    let glbUrl = null;

    if (endpoints["/generate_and_extract_glb"]) {
      const gen = await client.predict("/generate_and_extract_glb", {
        image: primaryImage,
        multiimages: preGallery,
        seed: opts.seed,
        ss_guidance_strength: 7.5,
        ss_sampling_steps: 16,
        slat_guidance_strength: 3.0,
        slat_sampling_steps: 16,
        multiimage_algo: opts.algo,
        mesh_simplify: 0.95,
        texture_size: 1024,
      });
      glbUrl = extractFileUrl(gen?.data?.[2]) || extractFileUrl(gen?.data?.[1]);
    } else if (endpoints["/image_to_3d"] && endpoints["/extract_glb"]) {
      await client.predict("/image_to_3d", {
        image: primaryImage,
        multiimages: preGallery,
        seed: opts.seed,
        ss_guidance_strength: 7.5,
        ss_sampling_steps: 16,
        slat_guidance_strength: 3.0,
        slat_sampling_steps: 16,
        multiimage_algo: opts.algo,
      });
      const ext = await client.predict("/extract_glb", {
        mesh_simplify: 0.95,
        texture_size: 1024,
      });
      glbUrl = extractFileUrl(ext?.data?.[1]) || extractFileUrl(ext?.data?.[0]);
    } else {
      throw new Error(
        `El Space '${opts.space}' no expone endpoints TRELLIS compatibles (${Object.keys(endpoints).join(", ")}).`,
      );
    }

    if (!glbUrl || !/^https?:\/\//.test(glbUrl)) {
      throw new Error(
        `El Space no devolvió una URL descargable de .glb (recibido: ${JSON.stringify(glbUrl)}).`,
      );
    }

    const res = await fetch(
      glbUrl,
      token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
    );
    if (!res.ok) {
      throw new Error(`Error descargando GLB desde Space: HTTP ${res.status}`);
    }

    const outPath = path.join(rawRoot, `${slug}.glb`);
    fs.mkdirSync(rawRoot, { recursive: true });
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(outPath, buf);
    console.log(
      `[trellis-space] Guardado ${path.relative(root, outPath)} (${(buf.length / (1024 * 1024)).toFixed(2)} MB) [${modelCfg.status}]`,
    );
  } catch (err) {
    const msg = err?.message || String(err);
    if (/quota|ZeroGPU|exceeded|sign up|queue/i.test(msg)) {
      throw new Error(
        `Cuota gratuita ZeroGPU de Hugging Face agotada o saturada para '${slug}': ${msg}\n` +
          `  Soluciones a 0 €:\n` +
          `   1) Exporta un HF_TOKEN gratuito en huggingface.co/settings/tokens y reintenta.\n` +
          `   2) Ejecuta scripts/colab/saevid_trellis_multiview.ipynb en Google Colab con tus 200 unidades/mes de Google AI Pro.`,
      );
    }
    throw err;
  } finally {
    if (typeof client?.close === "function") {
      client.close();
    }
  }
}

async function runMeshyMultiImage(slug, modelCfg, imagePaths) {
  const apiKey = process.env.MESHY_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Falta MESHY_API_KEY en el entorno para usar --provider=meshy (API comercial de pago).",
    );
  }

  console.log(
    `[meshy] Enviando ${imagePaths.length} vistas reales de '${slug}'...`,
  );
  const createRes = await fetch(
    "https://api.meshy.ai/openapi/v1/multi-image-to-3d",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image_urls: imagePaths.map(toDataUri),
        ai_model: "meshy-5",
        topology: "triangle",
        should_remesh: false,
        should_texture: true,
        enable_pbr: true,
        symmetry_mode: "on",
      }),
    },
  );

  if (!createRes.ok) {
    throw new Error(
      `Meshy HTTP ${createRes.status}: ${await createRes.text()}`,
    );
  }
  const { result: taskId } = await createRes.json();
  console.log(
    `[meshy] Task ${taskId} iniciada para '${slug}' (${modelCfg.status})...`,
  );

  for (let i = 0; i < 120; i++) {
    await sleep(5000);
    const pollRes = await fetch(
      `https://api.meshy.ai/openapi/v1/multi-image-to-3d/${taskId}`,
      {
        headers: { Authorization: `Bearer ${apiKey}` },
      },
    );
    if (!pollRes.ok) continue;
    const task = await pollRes.json();
    if (task.status === "SUCCEEDED" && task.model_urls?.glb) {
      const glbRes = await fetch(task.model_urls.glb);
      if (!glbRes.ok)
        throw new Error(`Error descargando GLB: HTTP ${glbRes.status}`);
      const outPath = path.join(rawRoot, `${slug}.glb`);
      fs.mkdirSync(rawRoot, { recursive: true });
      fs.writeFileSync(outPath, Buffer.from(await glbRes.arrayBuffer()));
      console.log(`[meshy] Guardado ${path.relative(root, outPath)}`);
      return;
    }
    if (task.status === "FAILED" || task.status === "EXPIRED") {
      throw new Error(
        `Meshy task ${taskId} falló: ${JSON.stringify(task.task_error || task.status)}`,
      );
    }
  }
  throw new Error(`Timeout esperando Meshy task ${taskId}`);
}

async function runTripoMultiView(slug, modelCfg, imagePaths) {
  const apiKey = process.env.TRIPO_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Falta TRIPO_API_KEY en el entorno para usar --provider=tripo (API comercial de pago).",
    );
  }

  console.log(
    `[tripo] Subiendo ${imagePaths.length} vistas reales de '${slug}'...`,
  );
  const uploadedTokens = [];
  for (const imgPath of imagePaths) {
    const form = new FormData();
    form.append(
      "file",
      new Blob([fs.readFileSync(imgPath)], { type: "image/png" }),
      path.basename(imgPath),
    );
    const upRes = await fetch("https://api.tripo3d.ai/v2/openapi/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form,
    });
    if (!upRes.ok)
      throw new Error(
        `Tripo upload HTTP ${upRes.status}: ${await upRes.text()}`,
      );
    const upData = await upRes.json();
    uploadedTokens.push({ type: "png", file_token: upData.data.image_token });
  }

  const filesForTripo = uploadedTokens.slice(0, 4);
  const taskRes = await fetch("https://api.tripo3d.ai/v2/openapi/task", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "multiview_to_model",
      files: filesForTripo,
      pbr: true,
      texture: true,
    }),
  });
  if (!taskRes.ok)
    throw new Error(
      `Tripo task HTTP ${taskRes.status}: ${await taskRes.text()}`,
    );
  const { data } = await taskRes.json();
  const taskId = data.task_id;
  console.log(
    `[tripo] Task ${taskId} iniciada para '${slug}' (${modelCfg.status})...`,
  );

  for (let i = 0; i < 120; i++) {
    await sleep(5000);
    const pollRes = await fetch(
      `https://api.tripo3d.ai/v2/openapi/task/${taskId}`,
      {
        headers: { Authorization: `Bearer ${apiKey}` },
      },
    );
    if (!pollRes.ok) continue;
    const poll = await pollRes.json();
    const st = poll.data?.status;
    if (st === "success" && poll.data?.output?.pbr_model) {
      const glbRes = await fetch(poll.data.output.pbr_model);
      if (!glbRes.ok)
        throw new Error(`Error descargando GLB: HTTP ${glbRes.status}`);
      const outPath = path.join(rawRoot, `${slug}.glb`);
      fs.mkdirSync(rawRoot, { recursive: true });
      fs.writeFileSync(outPath, Buffer.from(await glbRes.arrayBuffer()));
      console.log(`[tripo] Guardado ${path.relative(root, outPath)}`);
      return;
    }
    if (st === "failed" || st === "cancelled") {
      throw new Error(`Tripo task ${taskId} falló: ${st}`);
    }
  }
  throw new Error(`Timeout esperando Tripo task ${taskId}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  fs.mkdirSync(rawRoot, { recursive: true });

  console.log("=== Pipeline Multi-View Image-to-3D (Saevid) ===");
  console.log(`Proveedor seleccionado: ${opts.provider}\n`);

  for (const [slug, modelCfg] of Object.entries(manifest.models)) {
    if (opts.onlySlugs && !opts.onlySlugs.has(slug)) continue;

    const modelInputDir = path.join(inputsRoot, slug);
    const imagePaths = modelCfg.views.map((v) =>
      path.join(modelInputDir, `${v.id}.png`),
    );
    const missing = imagePaths.filter((p) => !fs.existsSync(p));
    if (missing.length > 0) {
      throw new Error(
        `Faltan entradas preprocesadas para '${slug}'. Ejecuta primero: python3 scripts/prepare-3d-inputs.py`,
      );
    }

    const rawGlbPath = path.join(rawRoot, `${slug}.glb`);
    const rawExists = fs.existsSync(rawGlbPath);

    if (opts.provider === "manual") {
      const statusFlag = rawExists
        ? "RAW GLB LISTO"
        : "PENDIENTE GENERACIÓN GRATUITA";
      console.log(
        `- [${modelCfg.status}] ${slug} (${imagePaths.length} vistas) -> ${statusFlag}`,
      );
      console.log(`    Carpeta entrada: exports/3d-inputs/${slug}/`);
      console.log(
        `    Vistas: ${modelCfg.views.map((v) => `${v.id}.png (${v.angle})`).join(", ")}`,
      );
      console.log(`    Destino crudo: exports/3d-raw/${slug}.glb\n`);
      continue;
    }

    if (rawExists && !opts.force) {
      console.log(
        `[skip] Ya existe exports/3d-raw/${slug}.glb (usa --force para regenerar).`,
      );
      continue;
    }

    if (opts.provider === "trellis-space") {
      await runTrellisSpace(slug, modelCfg, imagePaths, opts);
    } else if (opts.provider === "meshy") {
      await runMeshyMultiImage(slug, modelCfg, imagePaths);
    } else if (opts.provider === "tripo") {
      await runTripoMultiView(slug, modelCfg, imagePaths);
    } else {
      throw new Error(
        `Proveedor no soportado: ${opts.provider}. Usa manual | trellis-space | meshy | tripo`,
      );
    }
  }

  if (opts.provider === "manual") {
    console.log("Opciones recomendadas a coste 0 € (Microsoft TRELLIS · MIT):");
    console.log(
      "  A) Google Colab + Google AI Pro (L4/A100): abre scripts/colab/saevid_trellis_multiview.ipynb",
    );
    console.log(
      "  B) Hugging Face ZeroGPU (gratis): node scripts/generate-3d-multiview.mjs --provider=trellis-space --only=delta",
    );
    console.log("\nTras guardar cada .glb crudo en exports/3d-raw/<slug>.glb:");
    console.log("  1. npm run 3d:optimize");
    console.log("  2. npm run 3d:validate");
    console.log("  3. npm run 3d:review -- --slug <slug>");
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
