// Social preview: the live home hero rendered at 1200x630, nav hidden.
import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: "reduce" });
await p.goto((process.env.BASE ?? "http://localhost:4500/portfolio") + "/", { waitUntil: "networkidle" });
await p.addStyleTag({ content: "header,nextjs-portal{display:none!important} main>div:first-child{padding-top:64px!important}" });
await p.waitForTimeout(300);
await p.screenshot({ path: "public/og.png" });
await b.close();
