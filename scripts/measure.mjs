// Phone height and visible words (closed notes excluded) per page.
import { chromium } from "playwright";
const BASE = process.env.BASE ?? "http://localhost:4601/portfolio";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/work/", "/services/", "/lab/", "/method/", "/about/", "/contact/", ...["ziggy","define","jeff","eon","kinetic","reelix","sitesmith","revach","keel","macterm"].map((s) => `/work/${s}/`)];
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
for (const u of paths) {
  await p.goto(BASE + u, { waitUntil: "networkidle" });
  const r = await p.evaluate(() => {
    const main = document.querySelector("main");
    const clone = main.cloneNode(true);
    clone.querySelectorAll("details:not([open]) > :not(summary), [aria-hidden=true], script, style").forEach((n) => n.remove());
    const words = clone.innerText.split(/\s+/).filter((w) => /[A-Za-z֐-׿0-9]/.test(w)).length;
    return { h: document.documentElement.scrollHeight, words };
  });
  console.log(u.padEnd(20), String(r.h).padStart(6), "px", String(r.words).padStart(5), "words", (r.h / 844).toFixed(1), "screens");
}
await b.close();
