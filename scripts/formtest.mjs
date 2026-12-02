// Contact form behaviour against a mocked relay.
//   BASE=http://localhost:4603/portfolio node scripts/formtest.mjs   (build with a key)
//   BASE=http://localhost:4601/portfolio NOKEY=1 node scripts/formtest.mjs
import { chromium } from "playwright";
const BASE = process.env.BASE;
const b = await chromium.launch({ channel: "chrome" });
const results = [];
const ok = (name, cond) => results.push(`${cond ? "PASS" : "FAIL"} ${name}`);

async function page(width = 1280) {
  const ctx = await b.newContext({ viewport: { width, height: 900 } });
  const p = await ctx.newPage();
  const sent = [];
  let mode = "ok";
  await p.route("https://api.web3forms.com/submit", async (r) => {
    sent.push(JSON.parse(r.request().postData()));
    if (mode === "ok") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, message: "Email sent" }) });
    if (mode === "fail") return r.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ success: false, message: "fail" }) });
  });
  await p.goto(BASE + "/contact/", { waitUntil: "networkidle" });
  return { p, sent, setMode: (m) => (mode = m) };
}
const fill = async (p) => {
  await p.fill("#b-what", "A booking app for a small clinic, web and mobile, with reminders.");
  await p.fill("#b-name", "Dana Test");
  await p.fill("#b-email", "dana@example.com");
};
const submit = (p) => p.click("button[type=submit]");

if (process.env.NOKEY) {
  const { p } = await page();
  ok("no-key button label", (await p.textContent("button[type=submit]")).includes("email app"));
  await b.close();
  console.log(results.join("\n"));
  process.exit();
}

// 1. validation
{
  const { p, sent } = await page();
  await p.waitForTimeout(3200);
  await submit(p);
  ok("empty: three errors shown", (await p.locator("[id$=-err]").count()) === 3);
  ok("empty: focus moves to first invalid", (await p.evaluate(() => document.activeElement?.id)) === "b-what");
  ok("empty: aria-invalid set", (await p.getAttribute("#b-email", "aria-invalid")) === "true");
  await fill(p);
  await p.fill("#b-email", "not-an-email");
  await submit(p);
  ok("bad email rejected", (await p.locator("#b-email-err").count()) === 1 && sent.length === 0);
}
// 2. success
{
  const { p, sent } = await page();
  await p.waitForTimeout(3200);
  await fill(p);
  await p.click("text=AI agent or automation");
  await submit(p);
  await p.waitForSelector("text=Message sent.");
  const s = sent[0] ?? {};
  ok("success: one request", sent.length === 1);
  ok("success: payload", s.access_key === "test-key-0000" && s.email === "dana@example.com" && s.kind === "AI agent or automation" && s.botcheck === false);
  ok("success: confirmation focused", (await p.evaluate(() => document.activeElement?.getAttribute("role"))) === "status");
  await p.click("text=Send another message");
  await fill(p);
  await submit(p);
  ok("cooldown: second send blocked", (await p.locator("text=wait a minute").count()) === 1 && sent.length === 1);
}
// 3. server error keeps text
{
  const { p, setMode } = await page();
  setMode("fail");
  await p.waitForTimeout(3200);
  await fill(p);
  await submit(p);
  await p.waitForSelector("text=Something went wrong");
  ok("error: message shown with email fallback", (await p.locator("#brief-note a[href^=mailto]").count()) === 1);
  ok("error: input preserved", (await p.inputValue("#b-what")).startsWith("A booking app"));
  setMode("ok");
  await submit(p);
  await p.waitForSelector("text=Message sent.");
  ok("error: retry succeeds", true);
}
// 4. spam traps: honeypot and instant submit never reach the relay
{
  const { p, sent } = await page();
  await fill(p);
  await submit(p); // under 3 s
  await p.waitForSelector("text=Message sent.");
  ok("time trap: fake success, nothing sent", sent.length === 0);
  const q = await page();
  await q.p.waitForTimeout(3200);
  await fill(q.p);
  await q.p.evaluate(() => (document.querySelector("input[name=botcheck]").click()));
  await submit(q.p);
  await q.p.waitForSelector("text=Message sent.");
  ok("honeypot: fake success, nothing sent", q.sent.length === 0);
}
// 5. phone layout
{
  const { p } = await page(390);
  ok("phone: no horizontal overflow", (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0);
}
await b.close();
console.log(results.join("\n"));
