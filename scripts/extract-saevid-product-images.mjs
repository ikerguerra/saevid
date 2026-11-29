#!/usr/bin/env node
/**
 * Extrae imágenes de producto tal como se muestran actualmente en www.saevid.com.
 * Uso cuidadoso: peticiones secuenciales, retardo entre ellas, User-Agent identificable.
 *
 * Uso:
 *   node scripts/extract-saevid-product-images.mjs
 *   node scripts/extract-saevid-product-images.mjs --dry-run
 *   node scripts/extract-saevid-product-images.mjs --delay-ms=1500
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "exports/saevid-com-product-images");
const outImagesDir = path.join(outDir, "images");

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const delayArg = process.argv.find((a) => a.startsWith("--delay-ms="));
const DELAY_MS = Math.max(800, Number(delayArg?.split("=")[1] || 1500));
const BASE = "https://www.saevid.com";
const UA =
  "SaevidAssetBackup/1.0 (local extraction script; polite sequential requests)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "user-agent": UA,
      accept: "text/html,application/xhtml+xml,*/*;q=0.8",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function fetchBinary(url) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "image/*,*/*;q=0.8" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const ct = res.headers.get("content-type") || "";
  return { buf, contentType: ct };
}

function absUrl(u, base = BASE) {
  if (!u) return null;
  if (u.startsWith("data:")) return null;
  try {
    return new URL(u, base).toString();
  } catch {
    return null;
  }
}

function extractImageUrls(html, pageUrl) {
  const found = new Set();
  const add = (v) => {
    const a = absUrl(v, pageUrl);
    if (a) found.add(a);
  };
  const attrRe =
    /\b(?:src|data-src|data-full-size-image-url|content)\s*=\s*["']([^"']+)["']/gi;
  for (const m of html.matchAll(attrRe)) add(m[1]);
  const srcsetRe = /\b(?:srcset|data-srcset)\s*=\s*["']([^"']+)["']/gi;
  for (const m of html.matchAll(srcsetRe)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      add(u);
    }
  }
  // CSS url(...) in inline styles
  const cssRe = /url\((["']?)([^"')]+)\1\)/gi;
  for (const m of html.matchAll(cssRe)) add(m[2]);
  return [...found];
}

function isProductImage(url) {
  try {
    const u = new URL(url);
    if (u.origin !== BASE) return false;
    const p = u.pathname.toLowerCase();
    if (!/\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/.test(p)) return false;
    // Exclude obvious UI/icon/logo/payment/transport/cms icon assets
    if (p.includes("/img/cms/iconos/")) return false;
    if (p.includes("/img/cms/logospago")) return false;
    if (p.includes("/img/cms/transportistas")) return false;
    if (p.includes("/img/logo")) return false;
    if (p.includes("/img/favicon")) return false;
    if (p.includes("/img/c/")) return false; // category thumbs
    if (p.includes("icon_") || p.includes("/icon")) return false;
    // Include product images and slider/product cms images
    if (p.startsWith("/img/p/")) return true;
    if (
      p.match(
        /^\/\d+-(home_default|large_default|thickbox_default|medium_default|cart_default|small_default)\//,
      )
    )
      return true;
    // Slider/product images in /img/ root like alien_short..., DELTA2.png, s1.2...
    if (p.startsWith("/img/") && !p.startsWith("/img/cms/")) return true;
    if (p.startsWith("/img/cms/")) {
      // keep cms images that look like product/saddle photos, exclude icons/logos
      if (/(saddle|sillin|alien|delta|scr|s1|s2|curve)/.test(p)) return true;
      return false;
    }
    return false;
  } catch {
    return false;
  }
}

function pickBestVariant(urls) {
  // For PrestaShop numbered product images, prefer largest size per image ID.
  // Important: different IDs may share filename (color/finish variants), so group by ID.
  const groups = new Map();
  const others = [];
  for (const u of urls) {
    const m = u.match(
      /^(https:\/\/www\.saevid\.com\/)(\d+)-(home_default|large_default|thickbox_default|medium_default|cart_default|small_default)\/(.+)$/,
    );
    if (m) {
      const key = `${m[2]}::${m[4]}`; // imageId + filename
      if (!groups.has(key))
        groups.set(key, { id: m[2], name: m[4], variants: {} });
      groups.get(key).variants[m[3]] = u;
    } else {
      others.push(u);
    }
  }
  const selected = [];
  const preference = [
    "thickbox_default",
    "large_default",
    "medium_default",
    "home_default",
    "cart_default",
    "small_default",
  ];
  for (const g of groups.values()) {
    let chosen = null;
    for (const p of preference) {
      if (g.variants[p]) {
        chosen = {
          chosen: g.variants[p],
          size: p,
          name: g.name,
          id: g.id,
          variants: g.variants,
        };
        break;
      }
    }
    if (chosen) selected.push(chosen);
  }
  for (const u of others)
    selected.push({
      chosen: u,
      size: "original",
      name: path.basename(new URL(u).pathname),
      variants: { original: u },
    });
  return selected;
}

function safeNameFromUrl(url) {
  const u = new URL(url);
  let base = path.basename(u.pathname);
  base = base.replace(/[^a-zA-Z0-9._-]+/g, "_");
  const m = url.match(
    /\/(\d+)-(home_default|large_default|thickbox_default|medium_default|cart_default|small_default)\//,
  );
  if (m) {
    const size = m[2];
    const id = m[1];
    const ext = path.extname(base) || ".jpg";
    const stem = path.basename(base, ext);
    return `${stem}__${id}-${size}${ext}`;
  }
  return base || "image";
}

async function main() {
  const pagesToFetch = [
    { url: `${BASE}/en/19-all`, kind: "catalog", label: "ALL category" },
    { url: `${BASE}/en/`, kind: "home", label: "Home EN" },
  ];

  console.log(
    `Fetching ${pagesToFetch.length} seed pages (delay ${DELAY_MS}ms)...`,
  );
  const pageResults = [];
  for (const p of pagesToFetch) {
    console.log(`GET ${p.url}`);
    const html = await fetchText(p.url);
    pageResults.push({ ...p, html });
    await sleep(DELAY_MS);
  }

  // Discover product detail links from catalog page
  const catalog = pageResults.find((p) => p.kind === "catalog");
  const productLinks = new Set();
  if (catalog) {
    const linkRe =
      /href=["'](https:\/\/www\.saevid\.com\/en\/[^"']*\/\d+[^"']*\.html[^"']*)["']/gi;
    for (const m of catalog.html.matchAll(linkRe)) {
      const u = m[1].split("#")[0];
      // prefer canonical product page without attribute id in path? keep as-is but dedupe by product id
      productLinks.add(u);
    }
  }
  // Reduce to one URL per product id
  const byProductId = new Map();
  for (const u of productLinks) {
    const m = u.match(/\/(\d+)(?:-\d+)?-[^/]+\.html$/);
    const id = m ? m[1] : u;
    if (!byProductId.has(id)) byProductId.set(id, u);
  }
  const detailUrls = [...byProductId.values()].slice(0, 20); // safety cap
  console.log(`Discovered ${detailUrls.length} product pages.`);

  for (const url of detailUrls) {
    console.log(`GET ${url}`);
    try {
      const html = await fetchText(url);
      pageResults.push({ url, kind: "product", label: url, html });
    } catch (e) {
      console.warn(`WARN ${url}: ${e.message}`);
    }
    await sleep(DELAY_MS);
  }

  // Collect image URLs
  const allFound = [];
  for (const p of pageResults) {
    const imgs = extractImageUrls(p.html, p.url).filter(isProductImage);
    for (const img of imgs)
      allFound.push({ url: img, foundOn: p.url, kind: p.kind });
  }

  const uniqueUrls = [...new Set(allFound.map((x) => x.url))];
  console.log(
    `Found ${allFound.length} image refs, ${uniqueUrls.length} unique product-image URLs.`,
  );

  const selected = pickBestVariant(uniqueUrls);
  console.log(
    `Selected ${selected.length} images to download (preferred largest variant per product image).`,
  );

  fs.mkdirSync(outImagesDir, { recursive: true });
  const manifest = [];

  for (const item of selected) {
    const url = item.chosen;
    const filename = safeNameFromUrl(url);
    const dest = path.join(outImagesDir, filename);
    const record = {
      selectedUrl: url,
      selectedSize: item.size,
      filename,
      copiedTo: dryRun ? null : path.relative(root, dest).replaceAll("\\", "/"),
      variants: item.variants,
      foundOn: [
        ...new Set(
          allFound
            .filter(
              (x) =>
                Object.values(item.variants).includes(x.url) || x.url === url,
            )
            .map((x) => x.foundOn),
        ),
      ],
      status: "pending",
      bytes: null,
      contentType: null,
      error: null,
    };
    if (dryRun) {
      record.status = "dry-run";
      manifest.push(record);
      console.log(`DRY ${url}`);
      continue;
    }
    try {
      console.log(`DL  ${url}`);
      const { buf, contentType } = await fetchBinary(url);
      fs.writeFileSync(dest, buf);
      record.status = "ok";
      record.bytes = buf.length;
      record.contentType = contentType;
    } catch (e) {
      record.status = "error";
      record.error = e.message;
      console.warn(`ERR ${url}: ${e.message}`);
    }
    manifest.push(record);
    await sleep(DELAY_MS);
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    source: BASE,
    delayMs: DELAY_MS,
    dryRun,
    pagesFetched: pageResults.map((p) => ({ url: p.url, kind: p.kind })),
    totalImageRefs: allFound.length,
    totalUniqueImageUrls: uniqueUrls.length,
    totalSelected: selected.length,
    downloaded: manifest.filter((m) => m.status === "ok").length,
    errors: manifest.filter((m) => m.status === "error").length,
    images: manifest,
  };

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "manifest.json"),
    JSON.stringify(summary, null, 2) + "\n",
    "utf8",
  );
  const csv = ["selectedUrl,size,filename,bytes,status,foundOn"];
  for (const m of manifest) {
    csv.push(
      [
        m.selectedUrl,
        m.selectedSize,
        m.filename,
        m.bytes ?? "",
        m.status,
        m.foundOn.join("|"),
      ]
        .map((v) => `"${String(v).replaceAll('"', '""')}"`)
        .join(","),
    );
  }
  fs.writeFileSync(
    path.join(outDir, "manifest.csv"),
    csv.join("\n") + "\n",
    "utf8",
  );

  console.log(`\nDone. Output: ${path.relative(root, outDir)}`);
  console.log(`Downloaded: ${summary.downloaded}, Errors: ${summary.errors}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
