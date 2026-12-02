#!/usr/bin/env node
/**
 * Reconstruye un prototipo .glb de alta fidelidad para el Saevid Delta
 * combinando geometría paramétrica ajustada a las siluetas ortogonales reales
 * (04-profile-left.png + 05-top.png + 06-bottom-rails.png + dimensiones 240×140 mm
 * y raíles 7×8,5 mm) con proyección fotográfica directa del tramado 3K y logos
 * (DELTA frontal/trasero, saevid en labio posterior y etiqueta azul inferior).
 *
 * Nota: generado bajo autorización explícita del usuario para validar la vista 3D
 * completa cuando los métodos neuronales (TRELLIS) fracturaron raíles o tipografías.
 *
 * Uso:
 *   node scripts/build-delta-prototype.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Document, NodeIO } from "@gltf-transform/core";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const PROFILE_IMG = path.join(
  root,
  "exports/3d-inputs/delta/04-profile-left.png",
);
const TOP_IMG = path.join(root, "exports/3d-inputs/delta/05-top.png");
const BOTTOM_IMG = path.join(
  root,
  "exports/3d-inputs/delta/06-bottom-rails.png",
);
const REAR3Q_IMG = path.join(
  root,
  "exports/3d-inputs/delta/01-3q-rear-right.png",
);
const RAW_TRELLIS_GLB = path.join(root, "exports/3d-raw/delta.glb");
const OUT_GLB = path.join(root, "exports/3d-raw/delta-prototype.glb");

const LENGTH_M = 0.24; // 240 mm
const WIDTH_M = 0.14; // 140 mm

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleCurve(arr, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const f = clamped * (arr.length - 1);
  const i0 = Math.floor(f);
  const i1 = Math.min(arr.length - 1, i0 + 1);
  return lerp(arr[i0], arr[i1], f - i0);
}

function gaussianSmooth(arr, radius = 3) {
  return arr.map((_, i) => {
    let sum = 0;
    let wSum = 0;
    for (let k = -radius; k <= radius; k++) {
      const idx = Math.max(0, Math.min(arr.length - 1, i + k));
      const w = Math.exp(-(k * k) / (2 * (radius * 0.5) ** 2 + 0.1));
      sum += arr[idx] * w;
      wSum += w;
    }
    return sum / wSum;
  });
}

async function extractProfileCurves() {
  const { data, info } = await sharp(PROFILE_IMG)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  let minX = w;
  let maxX = -1;
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (data[(y * w + x) * 4 + 3] > 128) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const pxSpanX = maxX - minX; // ~859 px = 240 mm
  const mPerPx = LENGTH_M / pxSpanX;

  const refY = 500;
  const N = 121; // t=0 cola (-120mm) .. t=1 punta (+120mm)
  const rawTop = [];
  const rawSkirt = [];

  for (let i = 0; i < N; i++) {
    const tTailToNose = i / (N - 1);
    const px = Math.round(maxX - tTailToNose * pxSpanX);
    const spans = [];
    let inSpan = false;
    let s0 = 0;
    for (let y = 0; y < h; y++) {
      const a = data[(y * w + px) * 4 + 3];
      if (a > 128 && !inSpan) {
        inSpan = true;
        s0 = y;
      } else if (a <= 128 && inSpan) {
        inSpan = false;
        spans.push([s0, y - 1]);
      }
    }
    if (inSpan) spans.push([s0, h - 1]);

    if (spans.length === 0) {
      rawTop.push(rawTop.length ? rawTop[rawTop.length - 1] : 0);
      rawSkirt.push(rawSkirt.length ? rawSkirt[rawSkirt.length - 1] : -0.01);
    } else {
      const topY = (refY - spans[0][0]) * mPerPx;
      const skirtY = (refY - spans[0][1]) * mPerPx;
      rawTop.push(topY);
      rawSkirt.push(skirtY);
    }
  }

  const fixedSkirt = rawSkirt.map((val, i) => {
    const t = i / (N - 1);
    if (t > 0.2 && t < 0.33) {
      const iA = Math.round(0.2 * (N - 1));
      const iB = Math.round(0.33 * (N - 1));
      return lerp(rawSkirt[iA], rawSkirt[iB], (t - 0.2) / (0.33 - 0.2));
    }
    if (t > 0.71 && t < 0.8) {
      const iA = Math.round(0.71 * (N - 1));
      const iB = Math.round(0.8 * (N - 1));
      return lerp(rawSkirt[iA], rawSkirt[iB], (t - 0.71) / (0.8 - 0.71));
    }
    return val;
  });

  return {
    topY: gaussianSmooth(rawTop, 3),
    skirtY: gaussianSmooth(fixedSkirt, 4),
    mPerPx,
  };
}

async function extractTopWidthProfile() {
  const io = new NodeIO();
  const doc = await io.read(RAW_TRELLIS_GLB);
  const pos = doc
    .getRoot()
    .listMeshes()[0]
    .listPrimitives()[0]
    .getAttribute("POSITION")
    .getArray();

  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < pos.length; i += 3) {
    if (pos[i + 2] < minZ) minZ = pos[i + 2];
    if (pos[i + 2] > maxZ) maxZ = pos[i + 2];
  }

  const N = 61;
  const bins = Array.from({ length: N }, () => ({
    minX: Infinity,
    maxX: -Infinity,
  }));
  for (let i = 0; i < pos.length; i += 3) {
    const t = (pos[i + 2] - minZ) / (maxZ - minZ);
    const b = Math.min(N - 1, Math.max(0, Math.round(t * (N - 1))));
    if (pos[i] < bins[b].minX) bins[b].minX = pos[i];
    if (pos[i] > bins[b].maxX) bins[b].maxX = pos[i];
  }

  const rawW = bins.map((b) => (b.maxX > b.minX ? b.maxX - b.minX : 0));
  const maxW = Math.max(...rawW);
  const halfW = rawW.map((w) => (w / maxW) * (WIDTH_M * 0.5));
  return gaussianSmooth(halfW, 2);
}

async function measurePhotoOutline(imagePath) {
  const { data, info } = await sharp(imagePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  let minX = w;
  let maxX = -1;
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (data[(y * w + x) * 4 + 3] > 180) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }

  const N = 121;
  const midY = new Array(N).fill(h / 2);
  const halfH = new Array(N).fill(10);
  for (let i = 0; i < N; i++) {
    const tTailToNose = i / (N - 1);
    const px = Math.round(maxX - tTailToNose * (maxX - minX));
    let yMin = h;
    let yMax = -1;
    for (let y = 0; y < h; y++) {
      if (data[(y * w + px) * 4 + 3] > 210) {
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
    }
    if (yMax >= yMin) {
      midY[i] = (yMin + yMax) / 2;
      halfH[i] = Math.max(4, (yMax - yMin) / 2);
    }
  }
  return {
    w,
    h,
    minX,
    maxX,
    midY: gaussianSmooth(midY, 2),
    halfH: gaussianSmooth(halfH, 2),
    data,
  };
}

/**
 * Oscurece selectivamente la fibra de carbono grisácea iluminada por estudio (~76/255)
 * para que bajo iluminación PBR neutra conserve el tono antracita real del carbono 3K mate,
 * respetando al 100 % las tipografías blancas (DELTA / saevid) y la etiqueta azul saturada.
 */
function toneCalibrateCarbonPixel(r, g, b) {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const maxCh = Math.max(r, g, b);
  const minCh = Math.min(r, g, b);
  const sat = maxCh > 0 ? (maxCh - minCh) / maxCh : 0;
  // Conservar tintas saturadas (etiqueta azul saevid) y rotulación blanca brillante
  if (sat > 0.22 || lum > 142) {
    return [r, g, b];
  }
  const t = smoothstep(105, 145, lum); // 0 en fibra oscura, 1 en texto blanco
  const factor = lerp(0.68, 1.0, t);
  return [
    Math.round(r * factor),
    Math.round(g * factor),
    Math.round(b * factor),
  ];
}

async function buildTextureAtlas() {
  const topRaw = await sharp(TOP_IMG)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const botRaw = await sharp(BOTTOM_IMG)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const saevidRotBuf = await sharp(REAR3Q_IMG)
    .extract({ left: 120, top: 530, width: 320, height: 240 })
    .rotate(-28.5, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const atlasW = 2048;
  const atlasH = 1024;
  const atlas = Buffer.alloc(atlasW * atlasH * 4);

  for (let i = 0; i < atlasW * atlasH; i++) {
    atlas[i * 4] = 34;
    atlas[i * 4 + 1] = 34;
    atlas[i * 4 + 2] = 36;
    atlas[i * 4 + 3] = 255;
  }

  function fillTileWithEdgeDilation(
    srcBuf,
    dstXOffset,
    { cleanRailBands = false } = {},
  ) {
    const tw = 1024;
    const th = 1024;
    const tile = Buffer.from(srcBuf.data);

    // En 06-bottom-rails.png limpiar la sombra/bucle de raíles fotografiados para que solo luzca la geometría 3D real
    if (cleanRailBands) {
      for (let x = 110; x < 920; x++) {
        if (x >= 572 && x <= 742) {
          // Respetar por completo la zona central de la etiqueta azul (y 458..576)
          // Solo suavizar bordes exteriores de los raíles si caen fuera
          for (const bandCenter of [448, 586]) {
            for (let y = bandCenter - 12; y <= bandCenter + 12; y++) {
              const idx = (y * tw + x) * 4;
              if (tile[idx + 3] < 200) continue;
              const isBlue =
                tile[idx + 2] > tile[idx] + 20 && tile[idx + 2] > 80;
              if (isBlue) continue;
              const refOut = y < 512 ? (430 * tw + x) * 4 : (606 * tw + x) * 4;
              if (tile[refOut + 3] > 200) {
                tile[idx] = Math.round(
                  lerp(tile[idx], tile[refOut] * 0.9, 0.78),
                );
                tile[idx + 1] = Math.round(
                  lerp(tile[idx + 1], tile[refOut + 1] * 0.9, 0.78),
                );
                tile[idx + 2] = Math.round(
                  lerp(tile[idx + 2], tile[refOut + 2] * 0.9, 0.78),
                );
              }
            }
          }
          continue;
        }
        // Zona delantera de horquilla en U y tramos laterales
        const bandOffsets =
          x < 290
            ? [495, 528] // Zona del bucle U en punta
            : [458, 568];
        for (const bandCenter of bandOffsets) {
          for (let y = bandCenter - 18; y <= bandCenter + 18; y++) {
            const idx = (y * tw + x) * 4;
            if (tile[idx + 3] < 200) continue;
            const refUp = (Math.max(10, bandCenter - 26) * tw + x) * 4;
            const refDn = (Math.min(th - 10, bandCenter + 26) * tw + x) * 4;
            const blend = 1 - Math.abs(y - bandCenter) / 19;
            if (tile[refUp + 3] > 200 && tile[refDn + 3] > 200) {
              const rAvg = (tile[refUp] + tile[refDn]) * 0.45;
              const gAvg = (tile[refUp + 1] + tile[refDn + 1]) * 0.45;
              const bAvg = (tile[refUp + 2] + tile[refDn + 2]) * 0.45;
              tile[idx] = Math.round(lerp(tile[idx], rAvg, blend * 0.8));
              tile[idx + 1] = Math.round(
                lerp(tile[idx + 1], gAvg, blend * 0.8),
              );
              tile[idx + 2] = Math.round(
                lerp(tile[idx + 2], bAvg, blend * 0.8),
              );
            }
          }
        }
      }
    }

    // Erosión 4 px en bordes para quitar cualquier halo gris/blanco residual de recorte
    const mask = new Uint8Array(tw * th);
    for (let k = 0; k < tw * th; k++) {
      if (tile[k * 4 + 3] > 240) mask[k] = 1;
    }
    const clean = new Uint8Array(mask);
    for (let pass = 0; pass < 4; pass++) {
      const prev = Uint8Array.from(clean);
      for (let y = 1; y < th - 1; y++) {
        for (let x = 1; x < tw - 1; x++) {
          const k = y * tw + x;
          if (!prev[k - 1] || !prev[k + 1] || !prev[k - tw] || !prev[k + tw]) {
            clean[k] = 0;
          }
        }
      }
    }

    const work = Buffer.alloc(tw * th * 4);
    for (let k = 0; k < tw * th; k++) {
      if (clean[k]) {
        const [cr, cg, cb] = toneCalibrateCarbonPixel(
          tile[k * 4],
          tile[k * 4 + 1],
          tile[k * 4 + 2],
        );
        work[k * 4] = cr;
        work[k * 4 + 1] = cg;
        work[k * 4 + 2] = cb;
        work[k * 4 + 3] = 255;
      }
    }

    let currMask = Uint8Array.from(clean);
    for (let iter = 0; iter < 24; iter++) {
      const nextMask = Uint8Array.from(currMask);
      for (let y = 1; y < th - 1; y++) {
        for (let x = 1; x < tw - 1; x++) {
          const k = y * tw + x;
          if (currMask[k]) continue;
          let rS = 0,
            gS = 0,
            bS = 0,
            n = 0;
          for (const nk of [k - 1, k + 1, k - tw, k + tw]) {
            if (currMask[nk]) {
              rS += work[nk * 4];
              gS += work[nk * 4 + 1];
              bS += work[nk * 4 + 2];
              n++;
            }
          }
          if (n > 0) {
            work[k * 4] = Math.round(rS / n);
            work[k * 4 + 1] = Math.round(gS / n);
            work[k * 4 + 2] = Math.round(bS / n);
            work[k * 4 + 3] = 255;
            nextMask[k] = 1;
          }
        }
      }
      currMask = nextMask;
    }

    for (let y = 0; y < th; y++) {
      for (let x = 0; x < tw; x++) {
        const si = (y * tw + x) * 4;
        if (work[si + 3] > 0) {
          const di = (y * atlasW + (x + dstXOffset)) * 4;
          atlas[di] = work[si];
          atlas[di + 1] = work[si + 1];
          atlas[di + 2] = work[si + 2];
          atlas[di + 3] = 255;
        }
      }
    }
  }

  fillTileWithEdgeDilation(topRaw, 0, { cleanRailBands: false });
  fillTileWithEdgeDilation(botRaw, 1024, { cleanRailBands: true });

  // Estampar sarga oscura extra detrás de x=935..1010 en el tile izquierdo para el labio trasero curvado,
  // evitando por completo solaparse con 'DELTA' (que acaba en x=934 en 05-top.png).
  for (let y = 260; y < 760; y++) {
    for (let x = 937; x < 1016; x++) {
      // Clonamos columna limpia de fibra previa a DELTA (ej. x=856..870) en espejo suave
      const srcX = 856 + ((x - 937) % 14);
      const si = (y * atlasW + srcX) * 4;
      const di = (y * atlasW + x) * 4;
      atlas[di] = Math.round(atlas[si] * 0.86);
      atlas[di + 1] = Math.round(atlas[si + 1] * 0.86);
      atlas[di + 2] = Math.round(atlas[si + 2] * 0.86);
      atlas[di + 3] = 255;
    }
  }

  // Logo 'saevid' rectificado estampado limpio en el labio trasero x = 946..982 (sin tocar DELTA!)
  const sw = saevidRotBuf.info.width;
  const sh = saevidRotBuf.info.height;
  const sd = saevidRotBuf.data;
  let lMinX = sw,
    lMaxX = -1,
    lMinY = sh,
    lMaxY = -1;
  for (let y = Math.floor(sh * 0.45); y < Math.floor(sh * 0.72); y++) {
    for (let x = Math.floor(sw * 0.15); x < Math.floor(sw * 0.85); x++) {
      const i = (y * sw + x) * 4;
      const lum = 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
      if (sd[i + 3] > 200 && lum > 155) {
        if (x < lMinX) lMinX = x;
        if (x > lMaxX) lMaxX = x;
        if (y < lMinY) lMinY = y;
        if (y > lMaxY) lMaxY = y;
      }
    }
  }

  if (lMaxX > lMinX && lMaxY > lMinY) {
    const cropW = lMaxX - lMinX + 4;
    const cropH = lMaxY - lMinY + 4;
    const targetLong = 246;
    const targetDepth = 36;
    const xStart = 946;
    const yStart = 512 - Math.round(targetLong / 2);
    for (let dy = 0; dy < targetLong; dy++) {
      for (let dx = 0; dx < targetDepth; dx++) {
        const sx = Math.min(
          sw - 1,
          Math.max(
            0,
            Math.round(lMinX - 2 + (1 - dy / (targetLong - 1)) * cropW),
          ),
        );
        const sy = Math.min(
          sh - 1,
          Math.max(0, Math.round(lMinY - 2 + (dx / (targetDepth - 1)) * cropH)),
        );
        const si = (sy * sw + sx) * 4;
        if (sd[si + 3] < 200) continue;
        const lum = 0.299 * sd[si] + 0.587 * sd[si + 1] + 0.114 * sd[si + 2];
        const di = ((yStart + dy) * atlasW + (xStart + dx)) * 4;
        if (lum > 145) {
          const blend = smoothstep(138, 195, lum);
          atlas[di] = Math.round(lerp(atlas[di], Math.min(238, sd[si]), blend));
          atlas[di + 1] = Math.round(
            lerp(atlas[di + 1], Math.min(238, sd[si + 1]), blend),
          );
          atlas[di + 2] = Math.round(
            lerp(atlas[di + 2], Math.min(238, sd[si + 2]), blend),
          );
        } else if (lum < 45) {
          atlas[di] = Math.round(lerp(atlas[di], sd[si] * 0.72, 0.65));
          atlas[di + 1] = Math.round(
            lerp(atlas[di + 1], sd[si + 1] * 0.72, 0.65),
          );
          atlas[di + 2] = Math.round(
            lerp(atlas[di + 2], sd[si + 2] * 0.72, 0.65),
          );
        }
      }
    }
  }

  // Esquina superior derecha (x 1780..2048, y 0..240): fibra carbono oscura limpia para raíles y cantos
  for (let y = 0; y < 240; y++) {
    for (let x = 1780; x < atlasW; x++) {
      const diag = (x + y) % 12 < 6 ? 1 : 0;
      const val = diag ? 32 : 40;
      const di = (y * atlasW + x) * 4;
      atlas[di] = val;
      atlas[di + 1] = val;
      atlas[di + 2] = val + 2;
      atlas[di + 3] = 255;
    }
  }

  return await sharp(atlas, {
    raw: { width: atlasW, height: atlasH, channels: 4 },
  })
    .png()
    .toBuffer();
}

function addMesh(meshData, { positions, normals, uvs, indices }) {
  const baseVert = meshData.positions.length / 3;
  for (const v of positions) meshData.positions.push(v);
  for (const n of normals) meshData.normals.push(n);
  for (const uv of uvs) meshData.uvs.push(uv);
  for (const idx of indices) meshData.indices.push(baseVert + idx);
}

function buildShellGeometry({ profile, halfWidths, topPhoto, botPhoto }) {
  const NV = 104;
  const NU_TOP = 32;
  const NU_RIM = 4;
  const NU_BOT = 32;
  const M = NU_TOP + NU_RIM + NU_BOT + NU_RIM;

  const ringPts = [];
  const ringUVs = [];

  for (let iv = 0; iv <= NV; iv++) {
    const lin = iv / NV;
    const t = 0.5 - 0.5 * Math.cos(Math.PI * lin); // t=0 cola (-120mm) .. t=1 punta (+120mm)
    const z = -LENGTH_M / 2 + t * LENGTH_M;

    let hw = sampleCurve(halfWidths, t);
    // Cierre suavizado redondeado en cola y punta para eliminar cualquier pico artificial
    if (t < 0.02) hw *= Math.sin((t / 0.02) * (Math.PI / 2)) * 0.72 + 0.28;
    if (t > 0.96)
      hw *= Math.sin(((1 - t) / 0.04) * (Math.PI / 2)) * 0.78 + 0.22;
    hw = Math.max(0.0012, hw);

    // Leve caída curva del labio posterior en t < 0.05
    const tailBevelDrop = (1 - smoothstep(0.0, 0.055, t)) * 0.0038;
    const yCenterTop = sampleCurve(profile.topY, t) - tailBevelDrop;
    const ySkirtRaw = sampleCurve(profile.skirtY, t);
    const dropFromTop = Math.max(
      0.0042,
      Math.min(0.022, sampleCurve(profile.topY, t) - ySkirtRaw),
    );

    const noseBoss = smoothstep(0.76, 0.9, t) * (1 - smoothstep(0.95, 1.0, t));
    const wallCenter = 0.0028 + noseBoss * 0.0018;

    // Coordenada longitudinal UV superior:
    //   t in [0.045..1.0] -> photo [935 .. 103] (salta halo/sombra residual x=82..100 de 05-top)
    //   t in [0.0..0.045] -> labio trasero [990 .. 935] (donde reside 'saevid' limpio sin solapar DELTA)
    const topPxX =
      t >= 0.045
        ? lerp(
            935,
            Math.max(103, topPhoto.minX + 21),
            (t - 0.045) / (1 - 0.045),
          )
        : lerp(990, 935, t / 0.045);

    const topMidY = sampleCurve(topPhoto.midY, t);
    const topHalfH = sampleCurve(topPhoto.halfH, t);

    const botPxX = lerp(
      botPhoto.maxX - 10,
      Math.max(116, botPhoto.minX + 34),
      t,
    );
    const botMidY = sampleCurve(botPhoto.midY, t);
    const botHalfH = sampleCurve(botPhoto.halfH, t);

    const pts = [];
    const uvs = [];

    const rimDropProfile = (absU) => {
      const rearWeight = 1 - smoothstep(0.35, 0.72, t);
      const exponent = lerp(1.9, 2.35, rearWeight);
      return dropFromTop * absU ** exponent;
    };

    const yTopAt = (u) => {
      const absU = Math.min(1, Math.abs(u));
      return yCenterTop - rimDropProfile(absU);
    };

    const yBotAt = (u) => {
      const absU = Math.min(1, Math.abs(u));
      const thickness =
        wallCenter * Math.sqrt(Math.max(0, 1 - (absU * 0.94) ** 4));
      return yTopAt(u) - thickness;
    };

    const edgeInsetTop = lerp(0.935, 0.85, smoothstep(0.85, 1.0, t));
    const edgeInsetBot = lerp(0.915, 0.84, smoothstep(0.85, 1.0, t));

    const uvTop = (u) => {
      const py = topMidY + u * edgeInsetTop * topHalfH;
      return [(topPxX / 1024) * 0.5, py / 1024];
    };

    const uvBot = (u) => {
      const py = botMidY - u * edgeInsetBot * botHalfH;
      return [0.5 + (botPxX / 1024) * 0.5, py / 1024];
    };

    const uvRimCarbon = () => [0.92, 0.12];

    for (let iu = 0; iu < NU_TOP; iu++) {
      const u = -0.985 + (iu / NU_TOP) * 1.97;
      pts.push([u * hw, yTopAt(u), z]);
      uvs.push(uvTop(u));
    }

    const yTopL = yTopAt(0.985);
    const yBotL = yBotAt(0.985);
    const yMidL = (yTopL + yBotL) / 2;
    const radL = Math.max(0.0008, (yTopL - yBotL) / 2);
    for (let ir = 0; ir < NU_RIM; ir++) {
      const ang = (Math.PI / 2) * (1 - (2 * ir) / NU_RIM);
      const x = 0.985 * hw + Math.cos(ang) * (0.015 * hw + 0.0008);
      const y = yMidL + Math.sin(ang) * radL;
      pts.push([x, y, z]);
      uvs.push(uvRimCarbon());
    }

    for (let iu = 0; iu < NU_BOT; iu++) {
      const u = 0.985 - (iu / NU_BOT) * 1.97;
      pts.push([u * hw, yBotAt(u), z]);
      uvs.push(uvBot(u));
    }

    const yTopR = yTopAt(-0.985);
    const yBotR = yBotAt(-0.985);
    const yMidR = (yTopR + yBotR) / 2;
    const radR = Math.max(0.0008, (yTopR - yBotR) / 2);
    for (let ir = 0; ir < NU_RIM; ir++) {
      const ang = -(Math.PI / 2) + (Math.PI * ir) / NU_RIM;
      const x = -0.985 * hw - Math.cos(ang) * (0.015 * hw + 0.0008);
      const y = yMidR + Math.sin(ang) * radR;
      pts.push([x, y, z]);
      uvs.push(uvRimCarbon());
    }

    ringPts.push(pts);
    ringUVs.push(uvs);
  }

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= NV; iv++) {
    for (let j = 0; j < M; j++) {
      const p = ringPts[iv][j];
      positions.push(p[0], p[1], p[2]);
      uvs.push(ringUVs[iv][j][0], ringUVs[iv][j][1]);
    }
  }

  for (let iv = 0; iv < NV; iv++) {
    const r0 = iv * M;
    const r1 = (iv + 1) * M;
    for (let j = 0; j < M; j++) {
      const jn = (j + 1) % M;
      const a = r0 + j;
      const b = r0 + jn;
      const c = r1 + j;
      const d = r1 + jn;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  // Cierre enrasado limpio en cola y punta (sin cono saliente artificial)
  const addEndCap = (ringIdx, reverseNormal) => {
    let cx = 0,
      cy = 0,
      cz = 0;
    const base = ringIdx * M;
    for (let j = 0; j < M; j++) {
      cx += positions[(base + j) * 3];
      cy += positions[(base + j) * 3 + 1];
      cz += positions[(base + j) * 3 + 2];
    }
    cx /= M;
    cy /= M;
    cz /= M;
    const centerIdx = positions.length / 3;
    positions.push(cx, cy, cz);
    uvs.push(0.92, 0.12);
    for (let j = 0; j < M; j++) {
      const jn = (j + 1) % M;
      if (reverseNormal) {
        indices.push(centerIdx, base + j, base + jn);
      } else {
        indices.push(centerIdx, base + jn, base + j);
      }
    }
  };
  addEndCap(0, true);
  addEndCap(NV, false);

  const normals = computeSmoothNormals(positions, indices);
  return { positions, normals, uvs, indices };
}

function catmullRom(points, tGlobal) {
  const n = points.length;
  const scaled = Math.max(0, Math.min(n - 1, tGlobal * (n - 1)));
  const i1 = Math.floor(scaled);
  const t = scaled - i1;
  const p0 = points[Math.max(0, i1 - 1)];
  const p1 = points[i1];
  const p2 = points[Math.min(n - 1, i1 + 1)];
  const p3 = points[Math.min(n - 1, i1 + 2)];

  const res = [0, 0, 0];
  for (let k = 0; k < 3; k++) {
    res[k] =
      0.5 *
      (2 * p1[k] +
        (-p0[k] + p2[k]) * t +
        (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
        (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
  }
  return res;
}

function buildCarbonRails({ profile }) {
  const ySpineMid = sampleCurve(profile.topY, 0.5);
  const yClamp = ySpineMid - 104 * profile.mPerPx;
  const yTailPocket = sampleCurve(profile.topY, 0.16) - 0.011;
  const yNosePocket = sampleCurve(profile.topY, 0.89) - 0.0055;

  const ptsLeftToNose = [
    [-0.0225, yTailPocket + 0.002, -0.088],
    [-0.022, yTailPocket - 0.004, -0.076],
    [-0.0218, yClamp + 0.009, -0.056],
    [-0.0215, yClamp + 0.001, -0.036],
    [-0.0215, yClamp, 0.0],
    [-0.0215, yClamp, 0.026],
    [-0.0205, yClamp + 0.003, 0.044],
    [-0.017, yClamp + 0.013, 0.064],
    [-0.012, yNosePocket - 0.002, 0.084],
    [-0.006, yNosePocket + 0.001, 0.094],
    [0.0, yNosePocket + 0.0015, 0.097],
    [0.006, yNosePocket + 0.001, 0.094],
    [0.012, yNosePocket - 0.002, 0.084],
    [0.017, yClamp + 0.013, 0.064],
    [0.0205, yClamp + 0.003, 0.044],
    [0.0215, yClamp, 0.026],
    [0.0215, yClamp, 0.0],
    [0.0215, yClamp + 0.001, -0.036],
    [0.0218, yClamp + 0.009, -0.056],
    [0.022, yTailPocket - 0.004, -0.076],
    [0.0225, yTailPocket + 0.002, -0.088],
  ];

  const STEPS = 96;
  const RADIAL = 16;
  const rx = 0.0035; // 7.0 mm / 2
  const ry = 0.00425; // 8.5 mm / 2

  const centers = [];
  for (let i = 0; i <= STEPS; i++) {
    centers.push(catmullRom(ptsLeftToNose, i / STEPS));
  }

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= STEPS; i++) {
    const p = centers[i];
    const pPrev = centers[Math.max(0, i - 1)];
    const pNext = centers[Math.min(STEPS, i + 1)];
    const T = [pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]];
    const tLen = Math.hypot(...T) || 1;
    T[0] /= tLen;
    T[1] /= tLen;
    T[2] /= tLen;

    const up = [0, 1, 0];
    let sx = T[1] * up[2] - T[2] * up[1];
    let sy = T[2] * up[0] - T[0] * up[2];
    let sz = T[0] * up[1] - T[1] * up[0];
    const sLen = Math.hypot(sx, sy, sz) || 1;
    sx /= sLen;
    sy /= sLen;
    sz /= sLen;

    const ux = sy * T[2] - sz * T[1];
    const uy = sz * T[0] - sx * T[2];
    const uz = sx * T[1] - sy * T[0];

    for (let j = 0; j < RADIAL; j++) {
      const theta = (j / RADIAL) * Math.PI * 2;
      const cs = Math.cos(theta) * rx;
      const sn = Math.sin(theta) * ry;
      positions.push(
        p[0] + cs * sx + sn * ux,
        p[1] + cs * sy + sn * uy,
        p[2] + cs * sz + sn * uz,
      );
      uvs.push(0.92, 0.12);
    }
  }

  for (let i = 0; i < STEPS; i++) {
    const r0 = i * RADIAL;
    const r1 = (i + 1) * RADIAL;
    for (let j = 0; j < RADIAL; j++) {
      const jn = (j + 1) % RADIAL;
      const a = r0 + j;
      const b = r0 + jn;
      const c = r1 + j;
      const d = r1 + jn;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const normals = computeSmoothNormals(positions, indices);
  return { positions, normals, uvs, indices };
}

function computeSmoothNormals(positions, indices) {
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 3;
    const i1 = indices[i + 1] * 3;
    const i2 = indices[i + 2] * 3;
    const ax = positions[i1] - positions[i0];
    const ay = positions[i1 + 1] - positions[i0 + 1];
    const az = positions[i1 + 2] - positions[i0 + 2];
    const bx = positions[i2] - positions[i0];
    const by = positions[i2 + 1] - positions[i0 + 1];
    const bz = positions[i2 + 2] - positions[i0 + 2];
    const nx = ay * bz - az * by;
    const ny = az * bx - ax * bz;
    const nz = ax * by - ay * bx;
    normals[i0] += nx;
    normals[i0 + 1] += ny;
    normals[i0 + 2] += nz;
    normals[i1] += nx;
    normals[i1 + 1] += ny;
    normals[i1 + 2] += nz;
    normals[i2] += nx;
    normals[i2 + 1] += ny;
    normals[i2 + 2] += nz;
  }
  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= len;
    normals[i + 1] /= len;
    normals[i + 2] /= len;
  }
  return Array.from(normals);
}

async function main() {
  console.log(
    "[build-delta] Extrayendo curvas reales de 04-profile-left, 05-top y 06-bottom-rails...",
  );
  const [profile, halfWidths, topPhoto, botPhoto, atlasPng] = await Promise.all(
    [
      extractProfileCurves(),
      extractTopWidthProfile(),
      measurePhotoOutline(TOP_IMG),
      measurePhotoOutline(BOTTOM_IMG),
      buildTextureAtlas(),
    ],
  );

  const shell = buildShellGeometry({ profile, halfWidths, topPhoto, botPhoto });
  const rails = buildCarbonRails({ profile });

  const combined = { positions: [], normals: [], uvs: [], indices: [] };
  addMesh(combined, shell);
  addMesh(combined, rails);

  const doc = new Document();
  const buffer = doc.createBuffer();
  const posAcc = doc
    .createAccessor("POSITION")
    .setType("VEC3")
    .setArray(new Float32Array(combined.positions))
    .setBuffer(buffer);
  const normAcc = doc
    .createAccessor("NORMAL")
    .setType("VEC3")
    .setArray(new Float32Array(combined.normals))
    .setBuffer(buffer);
  const uvAcc = doc
    .createAccessor("TEXCOORD_0")
    .setType("VEC2")
    .setArray(new Float32Array(combined.uvs))
    .setBuffer(buffer);
  const idxAcc = doc
    .createAccessor("INDICES")
    .setType("SCALAR")
    .setArray(new Uint16Array(combined.indices))
    .setBuffer(buffer);

  const tex = doc
    .createTexture("SaevidDeltaAtlas")
    .setMimeType("image/png")
    .setImage(new Uint8Array(atlasPng));

  const mat = doc
    .createMaterial("SaevidDeltaCarbon3KMatte")
    .setBaseColorTexture(tex)
    .setBaseColorFactor([1, 1, 1, 1])
    .setMetallicFactor(0.03)
    .setRoughnessFactor(0.52)
    .setDoubleSided(false);

  const prim = doc
    .createPrimitive()
    .setAttribute("POSITION", posAcc)
    .setAttribute("NORMAL", normAcc)
    .setAttribute("TEXCOORD_0", uvAcc)
    .setIndices(idxAcc)
    .setMaterial(mat);

  const mesh = doc.createMesh("SaevidDelta").addPrimitive(prim);
  const node = doc.createNode("SaevidDeltaRoot").setMesh(mesh);
  const scene = doc.createScene("Scene").addChild(node);
  doc.getRoot().setDefaultScene(scene);

  const io = new NodeIO();
  fs.mkdirSync(path.dirname(OUT_GLB), { recursive: true });
  await io.write(OUT_GLB, doc);
  const mb = (fs.statSync(OUT_GLB).size / (1024 * 1024)).toFixed(2);
  console.log(
    `[build-delta] OK -> ${path.relative(root, OUT_GLB)} (${mb} MB, ${(combined.indices.length / 3).toLocaleString()} tris)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
