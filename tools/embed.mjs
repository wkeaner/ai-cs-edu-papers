// Builds emb/: one vector per paper (title + English summary + tags),
// the 5 most similar papers for each, and the files the site's
// meaning-based search reads. Runs in GitHub Actions on every change
// to papers.json. The site loads the same model in the browser, so
// MODEL, DTYPE and POOLING must match index.html.
import fs from "node:fs";
const MODEL = "Xenova/bge-small-en-v1.5", DTYPE = "q8", POOLING = "cls", K = 5;
const P = JSON.parse(fs.readFileSync("papers.json", "utf8"));
const N = P.length;
const texts = P.map(p => [p.t, p.en || "", p.g && p.g.length ? "Keywords: " + p.g.join(", ") : ""].filter(Boolean).join("\n"));
let D, V;
if (process.env.EMBED_FAKE) { // local test without the model
  D = 384; V = new Float32Array(N * D);
  for (let i = 0; i < N * D; i++) V[i] = Math.sin(i * 12.9898 + (i % D)) ;
  for (let i = 0; i < N; i++) { let s = 0; for (let d = 0; d < D; d++) s += V[i*D+d] ** 2; s = Math.sqrt(s); for (let d = 0; d < D; d++) V[i*D+d] /= s; }
} else {
  const { pipeline } = await import("@huggingface/transformers");
  const ext = await pipeline("feature-extraction", MODEL, { dtype: DTYPE });
  const B = 16;
  for (let i = 0; i < N; i += B) {
    const o = await ext(texts.slice(i, i + B), { pooling: POOLING, normalize: true });
    if (!V) { D = o.dims[1]; V = new Float32Array(N * D); }
    V.set(o.data, i * D);
    if (i % 400 === 0) console.log("embedded", i, "/", N);
  }
}
// related papers: top K by cosine, skipping the paper itself and same-title copies
const nt = s => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const titles = P.map(p => nt(p.t));
const related = [];
const sc = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const a = i * D;
  for (let j = 0; j < N; j++) { let s = 0; const b = j * D; for (let d = 0; d < D; d++) s += V[a+d] * V[b+d]; sc[j] = s; }
  const top = [];
  for (let j = 0; j < N; j++) {
    if (j === i || titles[j] === titles[i]) continue;
    if (top.length < K || sc[j] > sc[top[top.length-1]]) {
      if (top.some(t => titles[t] === titles[j])) continue;
      top.push(j); top.sort((x, y) => sc[y] - sc[x]); if (top.length > K) top.pop();
    }
  }
  related.push(top);
}
// int8 vectors with one scale per paper
const Q = new Int8Array(N * D), scales = [];
for (let i = 0; i < N; i++) {
  let m = 0; for (let d = 0; d < D; d++) m = Math.max(m, Math.abs(V[i*D+d]));
  const s = m / 127 || 1; scales.push(+s.toPrecision(6));
  for (let d = 0; d < D; d++) Q[i*D+d] = Math.round(V[i*D+d] / s);
}
fs.mkdirSync("emb", { recursive: true });
fs.writeFileSync("emb/vectors.bin", Buffer.from(Q.buffer));
fs.writeFileSync("emb/related.json", JSON.stringify(related));
fs.writeFileSync("emb/meta.json", JSON.stringify({ model: MODEL, dtype: DTYPE, pooling: POOLING, query_prefix: "Represent this sentence for searching relevant passages: ", n: N, dim: D, first: P[0].t, last: P[N-1].t, scales }));
console.log("done", N, "papers,", D, "dims");
