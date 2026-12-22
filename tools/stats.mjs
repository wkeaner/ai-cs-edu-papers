// Writes emb/info.json (the date papers.json last changed) and refreshes the
// "last updated" and coverage lines in README.md. Runs in GitHub Actions
// with the embed workflow, so both stay right when papers.json changes.
import fs from "node:fs";
import { execSync } from "node:child_process";
const P = JSON.parse(fs.readFileSync("papers.json", "utf8"));
const updated = execSync("git log -1 --format=%cs -- papers.json").toString().trim();
if (!/^\d{4}-\d{2}-\d{2}$/.test(updated)) throw new Error("no commit date for papers.json: " + updated);
const ys = P.map(p => p.y).filter(Number.isInteger);
const ymin = Math.min(...ys), ymax = Math.max(...ys);
const byV = new Map();
for (const p of P) { const v = byV.get(p.v) || { n: 0, a: Infinity, b: -Infinity }; v.n++; v.a = Math.min(v.a, p.y); v.b = Math.max(v.b, p.y); byV.set(p.v, v); }
const N = P.length, M = byV.size;
const MAIN = 2015, nMain = ys.filter(y => y >= MAIN).length, pct = Math.round(100 * nMain / ys.length);
const mostly = ymin < MAIN && nMain >= 0.9 * ys.length;
fs.mkdirSync("emb", { recursive: true });
fs.writeFileSync("emb/info.json", JSON.stringify({ updated, n: N, venues: M, ymin, ymax }));

const [Y, Mo, D] = updated.split("-").map(Number);
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const en = `${MONTHS[Mo - 1]} ${D}, ${Y}`, zh = `${Y} 年 ${Mo} 月 ${D} 日`;
const fmt = n => n.toLocaleString("en-US");
const yr = v => v.a === v.b ? `${v.a}` : `${v.a}–${v.b}`;
const rows = [...byV.entries()].sort((x, y) => x[0].localeCompare(y[0]));
const table = (h) => [`| ${h.join(" | ")} |`, "|---|---:|---|", ...rows.map(([k, v]) => `| ${k} | ${v.n} | ${yr(v)} |`)].join("\n");
const blockEn = `**Last updated:** ${en}. Covers ${fmt(N)} papers from ${M} venues, published ${ymin}–${ymax}${mostly ? `; ${pct}% are from ${MAIN} onward` : ""}.\n\n<details><summary>Papers and years by venue</summary>\n\n${table(["Venue", "Papers", "Years"])}\n\n</details>`;
const blockZh = `**最近更新：** ${zh}。收录 ${M} 个会议和期刊 ${ymin}–${ymax} 年的 ${fmt(N)} 篇论文${mostly ? `，其中 ${pct}% 发表于 ${MAIN} 年及以后` : ""}。\n\n<details><summary>各会议的论文数和年份</summary>\n\n${table(["会议", "论文数", "年份"])}\n\n</details>`;
let r = fs.readFileSync("README.md", "utf8");
const put = (tag, body) => {
  const re = new RegExp(`<!-- ${tag} -->[\\s\\S]*?<!-- /${tag} -->`);
  if (!re.test(r)) throw new Error("README marker missing: " + tag);
  r = r.replace(re, `<!-- ${tag} -->\n${body}\n<!-- /${tag} -->`);
};
put("stats-en", blockEn);
put("stats-zh", blockZh);
fs.writeFileSync("README.md", r);
console.log("updated", updated, N, "papers", M, "venues", ymin, ymax);
