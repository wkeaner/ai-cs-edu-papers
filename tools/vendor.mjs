// Copies the meaning-search runtime and model into vendor/, so the site
// loads them from its own address instead of jsDelivr and Hugging Face
// (both are unreliable from mainland China). Runs in GitHub Actions.
// MODEL and DTYPE must match tools/embed.mjs and emb/meta.json.
import fs from "node:fs";
import path from "node:path";
const MODEL = "Xenova/bge-small-en-v1.5", DTYPE = "q8", POOLING = "cls";
const PKG = "node_modules/@huggingface/transformers";
const VER = JSON.parse(fs.readFileSync(PKG + "/package.json", "utf8")).version;
if (VER !== "3.8.1") throw new Error("expected transformers 3.8.1, got " + VER);

// 1. browser runtime: the file jsDelivr served, plus the ONNX wasm it loads
const RT = "vendor/transformers";
fs.rmSync(RT, { recursive: true, force: true });
fs.mkdirSync(RT, { recursive: true });
for (const f of ["transformers.min.js", "ort-wasm-simd-threaded.jsep.mjs", "ort-wasm-simd-threaded.jsep.wasm"])
  fs.copyFileSync(path.join(PKG, "dist", f), path.join(RT, f));

// 2. model: let the library download exactly the files it needs into vendor/models
const T = await import("@huggingface/transformers");
const MD = "vendor/models/";
fs.rmSync(MD, { recursive: true, force: true });
T.env.cacheDir = MD;
await T.pipeline("feature-extraction", MODEL, { dtype: DTYPE });

// 3. check: load from vendor/models only, and compare with the stored paper vectors
T.env.allowRemoteModels = false;
T.env.useFSCache = false;
T.env.cacheDir = "/tmp/no-cache/";
T.env.localModelPath = MD;
const ext = await T.pipeline("feature-extraction", MODEL, { dtype: DTYPE });
const P = JSON.parse(fs.readFileSync("papers.json", "utf8"));
const meta = JSON.parse(fs.readFileSync("emb/meta.json", "utf8"));
const Q = new Int8Array(fs.readFileSync("emb/vectors.bin").buffer.slice(0));
const D = meta.dim;
for (const i of [0, 1500, P.length - 1]) {
  const p = P[i];
  const text = [p.t, p.en || "", p.g && p.g.length ? "Keywords: " + p.g.join(", ") : ""].filter(Boolean).join("\n");
  const v = (await ext(text, { pooling: POOLING, normalize: true })).data;
  let dot = 0, n = 0;
  for (let d = 0; d < D; d++) { const q = Q[i * D + d] * meta.scales[i]; dot += v[d] * q; n += q * q; }
  const cos = dot / Math.sqrt(n);
  console.log("paper", i, "cosine with stored vector", cos.toFixed(4));
  if (!(cos > 0.99)) throw new Error("vendored model does not match emb/vectors.bin");
}
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk("vendor")) {
  const s = fs.statSync(f).size;
  console.log(f, s);
  if (s > 95e6) throw new Error("file too large for GitHub: " + f);
}
