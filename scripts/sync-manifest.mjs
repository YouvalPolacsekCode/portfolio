// Drop manifest keys whose files are no longer in public/media, so a
// reference to pruned media fails the build instead of 404ing in production.
import fs from "node:fs";
const p = "src/lib/media.json";
const m = JSON.parse(fs.readFileSync(p, "utf8"));
let dropped = 0;
for (const [k, e] of Object.entries(m)) {
  if (!e.widths.every((w) => fs.existsSync(`public/media/${k}-${w}.webp`))) { delete m[k]; dropped++; }
}
fs.writeFileSync(p, JSON.stringify(m) + "\n");
console.log(`manifest: ${Object.keys(m).length} keys, dropped ${dropped}`);
