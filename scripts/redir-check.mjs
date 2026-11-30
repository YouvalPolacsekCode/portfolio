import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" }); const p = await b.newPage();
for (const o of ["ziggy","jeff","define","defensible","approach","about"]) { await p.goto(`https://youvalpolacsekcode.github.io/portfolio/${o}/`); await p.waitForTimeout(800); console.log(o, "->", p.url()); }
await b.close();
