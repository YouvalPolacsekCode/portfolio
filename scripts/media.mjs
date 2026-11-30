// Build responsive WebP derivatives of every curated capture.
//
//   node scripts/media.mjs [sourceDir]
//
// Source defaults to research/assets (raw captures, git-ignored). Output goes
// to public/media/<same path>-<width>.webp plus src/lib/media.json, which
// records intrinsic sizes so every <img> reserves its box (no layout shift).
// Videos (mp4/webm) and SVGs are copied as-is: they were encoded at capture.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.resolve(process.argv[2] ?? path.join(ROOT, "research/assets"));
const OUT = path.join(ROOT, "public/media");
const MANIFEST = path.join(ROOT, "src/lib/media.json");

// Raw material that never ships: design references and icon size ladders.
const SKIP = [/^refs\//, /brand\/png\//, /brand\/favicons\//, /brand\/tokens\//, /\.json$/];

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
  );

function widthsFor(w, h) {
  const ratio = h / w;
  if (ratio > 3.2) return [900]; // full-page captures: one readable width
  if (ratio > 1.5) return [390, 780]; // phone screens
  if (w <= 1700) return [Math.min(w, 800), w].filter((v, i, a) => a.indexOf(v) === i);
  return [720, 1440, 2160]; // desktop screens
}

const manifest = {};
// ONLY=revach,keel limits a run to some products, so parallel runs don't redo
// each other's work. The manifest is merged, not replaced.
const ONLY = process.env.ONLY?.split(",").map((s) => s.trim() + "/");
const files = walk(SRC)
  .map((f) => path.relative(SRC, f))
  .filter((f) => !SKIP.some((r) => r.test(f)))
  .filter((f) => !ONLY || ONLY.some((o) => f.startsWith(o)));

for (const rel of files) {
  const ext = path.extname(rel).toLowerCase();
  const key = rel.slice(0, -ext.length);
  const abs = path.join(SRC, rel);
  if ([".mp4", ".webm", ".svg"].includes(ext)) {
    const dest = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(abs, dest);
    // Every loop gets a poster from its first second, so reduced-motion
    // visitors and slow connections see a real frame, not a black box.
    if (ext === ".mp4") {
      const poster = path.join(OUT, `${key}-poster.webp`);
      if (!fs.existsSync(poster)) {
        const png = execFileSync("ffmpeg", ["-v", "error", "-ss", process.env.POSTER_AT ?? "2.5", "-i", abs, "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], { maxBuffer: 64e6 });
        await sharp(png).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 78 }).toFile(poster);
      }
    }
    continue;
  }
  if (![".png", ".jpg", ".jpeg", ".webp"].includes(ext)) continue;
  const meta = await sharp(abs).metadata();
  const widths = widthsFor(meta.width, meta.height);
  for (const w of widths) {
    const dest = path.join(OUT, `${key}-${w}.webp`);
    if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs > fs.statSync(abs).mtimeMs) continue;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    // WebP caps a side at 16383px: very long pages are cropped from the top.
    const outW = Math.min(w, meta.width);
    const outH = Math.round((meta.height * outW) / meta.width);
    let img = sharp(abs, { limitInputPixels: false }).resize({ width: outW });
    if (outH > 16000) img = sharp(await img.png().toBuffer(), { limitInputPixels: false }).extract({ left: 0, top: 0, width: outW, height: 16000 });
    await img
      .webp({ quality: w > 1000 ? 76 : 80, effort: 5 })
      .toFile(dest);
  }
    const h = Math.min(meta.height, Math.round((16000 * meta.width) / Math.min(widths.at(-1), meta.width)));
  manifest[key] = { w: meta.width, h, widths };
}

const prior = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
fs.writeFileSync(MANIFEST, JSON.stringify(ONLY ? { ...prior, ...manifest } : manifest, null, 0) + "\n");
console.log(`${Object.keys(manifest).length} images -> public/media`);
