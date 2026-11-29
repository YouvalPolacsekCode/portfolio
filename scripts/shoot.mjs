// Visual QA: node scripts/shoot.mjs <outDir> <path> [path...]
// Captures each path at desktop, tablet and phone sizes, full page, light
// theme by default (THEME=dark for dark). BASE defaults to the dev server.
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
const [out, ...paths] = process.argv.slice(2);
const BASE = process.env.BASE ?? "http://localhost:4500/portfolio";
const SIZES = (process.env.SIZES ?? "1440x900,390x844").split(",").map((s) => s.split("x").map(Number));
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CH ?? "chrome" });
for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: process.env.THEME ?? "light", reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(400);
    const name = `${p.replace(/\//g, "_") || "home"}-${w}`;
    await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: process.env.FOLD ? false : true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, overflow > 0 ? `HORIZONTAL OVERFLOW ${overflow}px` : "ok", errs.length ? "ERRORS: " + errs.join(" | ").slice(0, 400) : "");
    errs.length = 0;
  }
  await ctx.close();
}
await browser.close();
