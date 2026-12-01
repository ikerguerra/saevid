#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const copies = [
  {
    src: "node_modules/meshoptimizer/meshopt_decoder.cjs",
    dest: "public/vendor/meshopt/meshopt_decoder.js",
  },
  {
    src: "node_modules/three/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js",
    dest: "public/vendor/draco/draco_wasm_wrapper.js",
  },
  {
    src: "node_modules/three/examples/jsm/libs/draco/gltf/draco_decoder.wasm",
    dest: "public/vendor/draco/draco_decoder.wasm",
  },
  {
    src: "node_modules/three/examples/jsm/libs/draco/gltf/draco_decoder.js",
    dest: "public/vendor/draco/draco_decoder.js",
  },
];

for (const item of copies) {
  const srcPath = path.join(root, item.src);
  const destPath = path.join(root, item.dest);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing decoder asset: ${srcPath}`);
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  const kb = (fs.statSync(destPath).size / 1024).toFixed(1);
  console.log(`Synced ${item.dest} (${kb} KB)`);
}
