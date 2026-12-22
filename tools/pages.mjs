// Builds plain HTML pages that search engines and AI crawlers can read
// without running JavaScript: topics/index.html, one page per topic, and
// sitemap.xml. Topic and paper-type names are read from index.html so they
// match the main page. Runs in GitHub Actions with the embed workflow,
// after tools/stats.mjs (it reads emb/info.json for the date).
import fs from "node:fs";
const SITE = "https://wkeaner.github.io/ai-cs-edu-papers/";
const P = JSON.parse(fs.readFileSync("papers.json", "utf8"));
const INFO = JSON.parse(fs.readFileSync("emb/info.json", "utf8"));
const html = fs.readFileSync("index.html", "utf8");
const grab = name => { const m = html.match(new RegExp(`const ${name}=(\\{.*?\\});?\\n`)); if (!m) throw new Error("not found in index.html: " + name); return JSON.parse(m[1].replace(/;$/, "")); };
const CAT = grab("CAT"), TIER = grab("TIER");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.toLowerCase().replace(/'/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const enName = c => c === "Other" ? "Other topics" : (CAT[c] || c);
const zhName = c => c === "Other" ? "其他" : c.replace(/^\d+\s*/, "");
const tk = p => Number(p.k);
const rec = (a, b) => (!!b.we - !!a.we) || Math.min(tk(a), 2) - Math.min(tk(b), 2) || tk(a) - tk(b) || b.y - a.y;
const okLink = u => /^https?:\/\//.test(u || "");
const [Y, Mo, D] = INFO.updated.split("-").map(Number);
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const updEn = `${MONTHS[Mo - 1]} ${D}, ${Y}`;
const cats = [...new Set(P.map(p => p.c))].sort((a, b) => (a === "Other") - (b === "Other") || parseInt(a) - parseInt(b));
const venuesOf = list => { const n = new Map(); for (const p of list) n.set(p.v, (n.get(p.v) || 0) + 1); return [...n.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]); };

const head = (title, desc, path) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%276%27 fill=%27%23ba0c2f%27/%3E%3C/svg%3E">
<script defer src="https://cloud.umami.is/script.js" data-website-id="8b13e19f-db47-48a0-ba43-9ce5aad97894" data-domains="wkeaner.github.io"></script>
<style>
:root{color-scheme:light dark;--ink:light-dark(#111,#f1f1f1);--mute:light-dark(#5c5c5c,#a8a8a8);--line:light-dark(#e4e4e4,#2a2a2a);--bg:light-dark(#fff,#0e0e0e);--red:#ba0c2f;--acc:light-dark(#ba0c2f,#ff6b81)}
*{box-sizing:border-box}body{margin:0;font-family:"Times New Roman",Times,serif;font-size:18px;line-height:1.55;color:var(--ink);background:var(--bg)}
a{color:var(--acc)}.wrap{max-width:960px;margin:0 auto;padding-inline:max(4vw,16px)}
header{background:#000;color:#fff;border-bottom:4px solid var(--red);padding:20px 0 28px}header a{color:#fff}
header .home{font-weight:700;text-decoration:none}h1{font-size:clamp(30px,4vw,44px);line-height:1.1;margin:22px 0 10px}
header p{margin:0;color:#d4d4d4}main{padding:28px 0 48px}
article{border-bottom:1px solid var(--line);padding:16px 0}article h2{font-size:20px;line-height:1.3;margin:0 0 4px}
.meta{color:var(--mute);font-size:15px;margin:0 0 6px}.aw{color:var(--acc)}article p{margin:0 0 6px}.tags{font-size:15px;color:var(--mute)}
ul.topics{padding-left:20px}ul.topics li{margin:6px 0}footer{border-top:1px solid var(--line);padding:24px 0 32px;color:var(--mute);font-size:15px;text-align:center}
</style>
</head>
<body>`;
const foot = `<footer><div class="wrap"><a href="${SITE}">Search all papers</a> · <a href="${SITE}topics/">All topics</a> · <a href="https://github.com/wkeaner/ai-cs-edu-papers">Data and code on GitHub</a> · List last updated ${updEn}</div></footer>
</body>
</html>
`;
const card = p => {
  const t = okLink(p.l) ? `<a href="${esc(p.l)}" data-umami-event="Open paper" data-umami-event-title="${esc(p.t)}" data-umami-event-from="topic page">${esc(p.t)}</a>` : esc(p.t);
  const tier = TIER[String(p.k)] ? TIER[String(p.k)][3] : "";
  const aw = p.we ? ` · <span class="aw">★ ${esc(p.we)}</span>` : "";
  const authors = p.a ? esc(p.a) + (p.e ? " et al." : "") + " · " : "";
  return `<article>
<h2>${t}</h2>
<p class="meta">${authors}${esc(p.v)} ${esc(p.y)} · ${esc(tier)}${aw}</p>
${p.en ? `<p>${esc(p.en)}</p>\n` : ""}${p.zh ? `<p lang="zh">${esc(p.zh)}</p>\n` : ""}${p.g && p.g.length ? `<p class="tags">${p.g.map(esc).join(" · ")}</p>\n` : ""}</article>`;
};

fs.rmSync("topics", { recursive: true, force: true });
fs.mkdirSync("topics");
const urls = ["", "topics/"];
const items = [];
for (const c of cats) {
  const list = P.filter(p => p.c === c).sort(rec);
  const name = enName(c), s = slug(name), path = `topics/${s}.html`;
  const vs = venuesOf(list).slice(0, 5).join(", ");
  const ys = list.map(p => p.y);
  const title = `${name} papers from AI and CS conferences | AI/CS + Edu Papers`;
  const desc = `${list.length} education papers in the topic ${name}, from venues such as ${vs}, ${Math.min(...ys)}–${Math.max(...ys)}, each with a short summary and a link to the paper.`;
  fs.writeFileSync(path, `${head(title, desc, path)}
<header><div class="wrap"><a class="home" href="${SITE}">AI/CS + Edu Papers</a>
<h1>${esc(name)}</h1>
<p lang="zh">${esc(zhName(c))}</p>
<p>${list.length} papers from AI and CS conferences, award papers first. To search or filter, use the <a href="${SITE}">main page</a>.</p>
</div></header>
<main><div class="wrap">
${list.map(card).join("\n")}
</div></main>
${foot}`);
  urls.push(path);
  items.push(`<li><a href="${s}.html">${esc(name)}</a> <span lang="zh">${esc(zhName(c))}</span> (${list.length})</li>`);
}
fs.writeFileSync("topics/index.html", `${head("Education papers from AI and CS conferences, by topic | AI/CS + Edu Papers", `Browse ${P.length.toLocaleString("en-US")} education papers from ACL, NeurIPS, ICML, ICLR, KDD, CHI, AAAI and more, sorted into ${cats.length} topics.`, "topics/")}
<header><div class="wrap"><a class="home" href="${SITE}">AI/CS + Edu Papers</a>
<h1>Papers by topic</h1>
<p>${P.length.toLocaleString("en-US")} education papers from ${INFO.venues} AI and CS venues. To search or filter, use the <a href="${SITE}">main page</a>.</p>
</div></header>
<main><div class="wrap">
<ul class="topics">
${items.join("\n")}
</ul>
</div></main>
${foot}`);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${INFO.updated}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log("pages", cats.length, "topics,", urls.length, "urls");
