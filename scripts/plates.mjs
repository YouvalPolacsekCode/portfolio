// Register plates are stills of each case's own hero, so the register preview
// and the case hero are the same picture (and the view transition morphs one
// picture, not two). Re-run after changing a hero:
//   node scripts/plates.mjs && ONLY=plates node scripts/media.mjs
import { chromium } from "playwright";
import fs from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:4500/portfolio";
const SLUGS = ["ziggy", "define", "jeff", "eon", "kinetic", "reelix", "sitesmith", "revach", "keel", "macterm"];
const out = "research/assets/plates";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
for (const s of SLUGS) {
  await page.goto(`${BASE}/work/${s}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  // House chrome that floats over the hero is not part of the picture.
  await page.addStyleTag({ content: "button[class*='fixed'],nextjs-portal{display:none!important}" });
  const el = await page.$("[data-plate-hero]");
  if (!el) { console.log(s, "no [data-plate-hero]"); continue; }
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await el.screenshot({ path: `${out}/${s}.png` });
  const box = await el.boundingBox();
  console.log(s, Math.round(box.width), "x", Math.round(box.height));
}
await b.close();
