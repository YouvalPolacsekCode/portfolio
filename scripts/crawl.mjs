// Crawl the built site: every internal page, link and asset must resolve.
//   node scripts/crawl.mjs http://localhost:4600/portfolio/
import { chromium } from "playwright";
const start = process.argv[2];
const origin = new URL(start).origin;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage();
const seen = new Set(), queue = [start], bad = [], external = new Set();
p.on("response", (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()} (on ${p.url()})`));
p.on("pageerror", (e) => bad.push(`JS ${e.message} (on ${p.url()})`));
while (queue.length) {
  const u = queue.shift();
  if (seen.has(u)) continue;
  seen.add(u);
  await p.goto(u, { waitUntil: "networkidle" });
  const links = await p.$$eval("a[href]", (as) => as.map((a) => a.href));
  for (const l of links) {
    const x = new URL(l); x.hash = "";
    if (x.origin !== origin) { if (x.protocol.startsWith("http")) external.add(x.href); continue; }
    if (!seen.has(x.href)) queue.push(x.href);
  }
  // hash targets must exist
  const missing = await p.$$eval("a[href*='#']", (as) => as.map((a) => a.getAttribute("href")).filter((h) => h.startsWith("#") && h.length > 1 && !document.querySelector(h)));
  missing.forEach((h) => bad.push(`missing anchor ${h} on ${u}`));
}
console.log("pages:", seen.size);
console.log("external:", [...external].join("\n  "));
console.log(bad.length ? "PROBLEMS:\n" + [...new Set(bad)].join("\n") : "no problems");
await b.close();
