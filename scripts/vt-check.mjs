import { chromium } from "playwright";
const S = process.argv[2];
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:4601/portfolio/work/", { waitUntil: "networkidle" });
const cdp = await p.context().newCDPSession(p);
await cdp.send("Animation.enable");
await p.hover('a[href$="/work/jeff/"] >> nth=0');
await p.waitForTimeout(600);
await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.1 });
p.click('a[href$="/work/jeff/"] >> nth=0');
for (const t of [300, 1500, 2600]) { await p.waitForTimeout(t === 300 ? 300 : 1100); await p.screenshot({ path: `${S}/vt-${t}.png` }); }
await p.waitForTimeout(2000);
console.log(p.url());
await b.close();
