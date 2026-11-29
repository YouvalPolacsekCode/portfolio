import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage();
p.on("requestfailed", r => console.log("FAIL", r.url())); p.on("response", r => r.status() >= 400 && console.log(r.status(), r.url()));
p.on("console", m => m.type()==="error" && console.log("ERR", m.text().slice(0,200)));
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(process.argv[2], { waitUntil: "networkidle" });
await b.close();
