import sharp from "sharp";
const [f, step = "1800"] = process.argv.slice(2);
const m = await sharp(f).metadata();
const s = +step; let i = 0;
for (let y = 0; y < m.height; y += s, i++) {
  await sharp(f).extract({ left: 0, top: y, width: m.width, height: Math.min(s, m.height - y) }).toFile(f.replace(".png", `.p${i}.png`));
}
console.log(f, m.width, m.height, i);
