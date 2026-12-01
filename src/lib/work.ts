/**
 * The Works Register.
 *
 * Every product is self-initiated. Nothing here is client work, and nothing
 * claims adoption. Evidence statements cite the file or document in the
 * product's own repository that proves them (research/decisions-<slug>.md).
 * No lines of code, no commit counts: only things that would fail a test or a
 * reader's check if they were untrue.
 */

export type Slug = "ziggy" | "define" | "jeff" | "eon" | "kinetic" | "reelix" | "sitesmith" | "revach" | "keel" | "macterm";
export type Cls = "H" | "A" | "M" | "F" | "T";

export const CLASSES: Record<Cls, string> = {
  H: "Home",
  A: "Agents",
  M: "Media and type",
  F: "Finance",
  T: "Tools",
};

export interface Evidence {
  claim: string;
  source: string;
}

export interface Product {
  slug: Slug;
  code: { cls: Cls; n: number };
  name: string;
  /** Hebrew name, a second graphic voice where the product has one. */
  he?: string;
  /** What it is, in a few words (register column). */
  kind: string;
  /** One line for the register and next-up cards. */
  line: string;
  /** Hero claim: two sentences at most. */
  claim: string;
  /** The 30-second layer. */
  skim: { problem: string; move: string; proof: string };
  status: { label: string; live: boolean };
  year: string;
  platform: string;
  role: string;
  stack: string[];
  /** Media key (src/lib/media.json) for indexes and next-up cards. */
  cover?: string;
  coverAlt: string;
  /** The register plate: a whole screen, a pair of phones, or set type. */
  plate: { kind: "screen"; key: string } | { kind: "phones"; keys: [string, string] } | { kind: "type" };
  /** 3x3 glyph, row by row: . empty, s square, c circle, q1-q4 quarter (tl tr br bl), h1-h4 half (top right bottom left). */
  glyph: string;
  evidence: Evidence[];
  /** Honest estimate for the full read, minutes. */
  read: number;
  link?: { label: string; href: string };
}

export const WORK: Product[] = [
  {
    slug: "ziggy",
    code: { cls: "H", n: 1 },
    name: "Ziggy",
    he: "זיגי",
    kind: "Smart-home kit",
    line: "A smart home in a box. Paired before it ships.",
    claim: "A smart home in a box, paired before it ships. Just tell it what you want.",
    skim: {
      problem: "Smart homes come in halves, and none speak Hebrew.",
      move: "Ship the matched set, paired, with one app and a chat.",
      proof: "Updates hit a test home first and roll back on failure.",
    },
    status: { label: "Live", live: true },
    year: "2025-2026",
    platform: "Mini-PC hub, iOS, Android, wall tablet",
    role: "Product, architecture, operations",
    stack: ["Python", "FastAPI", "Home Assistant", "Zigbee2MQTT", "Matter", "React", "Capacitor", "Docker", "Fly.io"],
    cover: "ziggy/app/home-mobile-en",
    coverAlt: "Ziggy app on two phones: the home screen and a chat turning off one room and cooling another",
    plate: { kind: "phones", keys: ["ziggy/app/home-mobile-en", "ziggy/app/chat-mobile-en"] },
    glyph: "q4 s q3 s c s s s s",
    evidence: [
      { claim: "A release reaches the canary home before any other, and a failed deploy rolls itself back.", source: "scripts/linux/ziggy-update.sh, scripts/ship.sh" },
      { claim: "After a power cut once showed 23 live devices as removed, Ziggy refuses to believe a snapshot where half the home vanishes at once.", source: "services/device_registry.py, tests/test_registry_mass_loss_guard.py" },
      { claim: "The cloud repairs only what is safe to repair. Every fix is audited; anything that could overwrite a home stays a human decision.", source: "relay/app/remediator.py, relay/app/fleet_health.py" },
      { claim: "The build fails if a single Hebrew string is missing.", source: "frontend i18n/__tests__/keys.test.js" },
    ],
    read: 2,
    link: { label: "ziggy-home.com", href: "https://ziggy-home.com" },
  },
  {
    slug: "define",
    code: { cls: "H", n: 2 },
    name: "Define Your Home",
    kind: "3D configurator",
    line: "Build your home in 3D. Get only the kit it needs.",
    claim: "Build your home in 3D, room by room. Get only the kit it needs.",
    skim: {
      problem: "Buying guides are sales funnels.",
      move: "The home assembles as you answer; a rule engine prices it.",
      proof: "A pack is added only if it will get used.",
    },
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Web, WebGL, English and Hebrew",
    role: "Design, 3D, engineering",
    stack: ["React", "three.js", "react-three-fiber", "Vite", "Blender scripts", "node:test"],
    cover: "define/screens/en-desktop-10-hub-full",
    coverAlt: "Define Your Home: an apartment assembled in 3D, eleven rooms with furniture",
    plate: { kind: "screen", key: "define/screens/en-desktop-10-hub-full" },
    glyph: "q4 h1 q3 s . s s s s",
    evidence: [
      { claim: "The kit recommendation is a pure, tested engine: a pack is added only when it is mostly used.", source: "src/define/engine.js, engine.test.mjs" },
      { claim: "Any combination of 12 rooms assembles with no cracks: shared walls are two halves, checked by 30 plan tests.", source: "src/define/plan.js, plan.test.mjs" },
      { claim: "No WebGL? It falls back to a 2D puzzle, then to renders. The page never breaks.", source: "src/define/DefineHome.jsx" },
      { claim: "Nothing loads before consent, and a refusal still delivers the visitor's request.", source: "commit 0deb998" },
    ],
    read: 2,
    link: { label: "ziggy-home.com/define", href: "https://ziggy-home.com/define" },
  },
  {
    slug: "jeff",
    code: { cls: "A", n: 1 },
    name: "Jeff",
    kind: "Personal AI chief of staff",
    line: "My whole life in one memory, and an AI that acts on it.",
    claim: "My whole life in one memory, and an AI that acts on it. Nothing leaves without my tap.",
    skim: {
      problem: "A useful assistant needs keys that could email anyone.",
      move: "One memory for everything, and a gate in code.",
      proof: "9 of 84 tools can reach a person. Each waits for Approve.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "Server agent, PWA, home box",
    role: "Design, engineering, operations",
    stack: ["Python", "FastAPI", "Claude tool use", "React 19", "three.js", "Matrix", "Podman", "Tailscale", "Fly.io"],
    cover: "jeff/web-mobile-today",
    coverAlt: "Jeff on two phones: the Today view, and chat with drafted actions waiting for approval",
    plate: { kind: "phones", keys: ["jeff/web-mobile-today", "jeff/web-mobile-chat-inline-approvals"] },
    glyph: "s s s . c . h3 h3 h3",
    evidence: [
      { claim: "Nothing reaches a person until the owner taps Approve, enforced in code: 9 of 84 tools can act outward.", source: "jeff/jeff_agent.py, tools.tiers()" },
      { claim: "An audit found one card in five invented a detail. Now every name, amount and date must appear in the source, or the card is refused.", source: "jeff/grounding.py" },
      { claim: "Canary strings planted in its memory block any message that would leak them.", source: "jeff/egress.py" },
      { claim: "A model swap was decided by replaying rated real cases; the first round's regressions were fixed before it shipped.", source: "jeff/model_catalog.py, commit 578c6c0" },
    ],
    read: 2,
  },
  {
    slug: "eon",
    code: { cls: "A", n: 2 },
    name: "Eon",
    kind: "Autonomous digital being",
    line: "A home for a digital being, finished before it's born.",
    claim: "A world, a memory and a budget for one digital being, finished before it is born.",
    skim: {
      problem: "A mind with tools and money needs limits that hold.",
      move: "Build the world first, and test it with a stand-in mind.",
      proof: "The being has spent nothing. Genesis hasn't happened.",
    },
    status: { label: "Not yet born", live: false },
    year: "2026",
    platform: "Services, 3D world renderer, observer app",
    role: "Design, architecture, engineering",
    stack: ["Python", "TypeScript", "PostgreSQL", "Docker", "three.js"],
    cover: "eon/eon-d01-world-workshop",
    coverAlt: "Eon's world: a test being in a workshop it builds, running on a scripted stand-in mind",
    plate: { kind: "screen", key: "eon/eon-d01-world-workshop" },
    glyph: ". . . . c . . . .",
    evidence: [
      { claim: "Paid model runs happened only on disposable test beings, approved one by one by the owner, and every spending gate is now closed. The real being has spent nothing.", source: "BUDGET.md, git history" },
      { claim: "Every action the being can take is one entry in a registry it can inspect and the owner can switch off.", source: "services/core/adl/gateway, CAPABILITIES.md" },
      { claim: "The cap stops spending before the call that would break it, and concurrent reservations cannot jointly overshoot.", source: "test COST-01, budget tests in services/core/tests" },
      { claim: "Genesis leaves every life table empty, and no script, test or tool can perform it: it is the owner's manual act.", source: "test GEN-01, SECURITY.md" },
    ],
    read: 2,
  },
  {
    slug: "kinetic",
    code: { cls: "M", n: 1 },
    name: "Kinetic",
    kind: "Answers as moving type",
    line: "Answers that move. Every reply gets its own type.",
    claim: "Answers that move. Every reply gets its own typography, from any brain.",
    skim: {
      problem: "Chat answers all look the same.",
      move: "A director picks the type; an engine performs it.",
      proof: "A validator checks every word reaches the screen.",
    },
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Web app, installable per source",
    role: "Design, motion engine, engineering",
    stack: ["React 19", "Vite", "anime.js", "TypeScript", "FastAPI", "Claude", "Cartesia voice"],
    cover: "kinetic/desktop-splitflap",
    coverAlt: "Kinetic answering on a split-flap board, the key phrase circled by hand",
    plate: { kind: "screen", key: "kinetic/desktop-splitflap" },
    glyph: "s . s . s . s . s",
    evidence: [
      { claim: "The director decides how words behave, never what they say; a validator proves every word reaches the screen.", source: "web/src/kinetic/grammar/validate.ts" },
      { claim: "One written doctrine (three sizes, one accent, one earned moment) drives both the code and the model's brief.", source: "docs/2026-09-05-kinetic-design-doctrine.md" },
      { claim: "Brain keys never reach the phone: the surface talks only to its own relay.", source: "docs/2026-09-05-kinetic-project-design.md" },
      { claim: "Hebrew pronunciation was settled by A/B listening, not guessing.", source: "commits 47c5d39, fc42cdc" },
    ],
    read: 2,
  },
  {
    slug: "reelix",
    code: { cls: "M", n: 2 },
    name: "Reelix",
    kind: "AI video editor",
    line: "Say what you want. Get a video you can still edit.",
    claim: "Say what you want and get an edited video. Your own edits stay yours.",
    skim: {
      problem: "AI editors overwrite your edits.",
      move: "One timeline for you and the AI, ownership in code.",
      proof: "It can't touch your edits without your exact words.",
    },
    status: { label: "Desktop app", live: false },
    year: "2026",
    platform: "macOS, Windows, Android PWA",
    role: "Product, design, engineering",
    stack: ["Electron", "React 19", "TypeScript", "FFmpeg", "whisper.cpp", "Claude Code", "MCP"],
    cover: "reelix/ui-en/03-editor",
    coverAlt: "Reelix timeline editor with an AI-built cut",
    plate: { kind: "screen", key: "reelix/ui-en/03-editor" },
    glyph: "h2 h2 h2 s s s . . .",
    evidence: [
      { claim: "The AI refuses to touch hand edits unless the user's exact words are quoted back and verified.", source: "src/main/tools.ts" },
      { claim: "Caught by a real-AI test: \"make it more dynamic\" re-cut the user's clips. The rule moved from the prompt into code.", source: "docs/AUDIT.md (A1b)" },
      { claim: "Hebrew caption word order is measured on rendered frames, not assumed.", source: "src/main/acceptance.ts" },
      { claim: "Every editor control is checked against rendered pixels and audio.", source: "out/acceptance/summary.json" },
    ],
    read: 2,
  },
  {
    slug: "sitesmith",
    code: { cls: "M", n: 3 },
    name: "SiteSmith",
    kind: "AI website studio",
    line: "A real website for a local business, before they pay.",
    claim: "A real website for a local business, built before they pay a shekel.",
    skim: {
      problem: "Custom sites cost too much to make on spec.",
      move: "Make the demo cheap. Make quality a gate.",
      proof: "No demo goes out before a person reads it.",
    },
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Operator desk, site runtime, worker",
    role: "Product, design system, engineering",
    stack: ["TypeScript", "Next.js 16", "pnpm monorepo", "PostgreSQL", "zod", "Claude", "Playwright", "axe", "Lighthouse"],
    cover: "sitesmith/sign-tyres/desktop-fold",
    coverAlt: "A SiteSmith sample design for a fictional tyre shop: an enamel street sign at night",
    plate: { kind: "screen", key: "sitesmith/sign-tyres/desktop-fold" },
    glyph: "s s s s h3 s s . s",
    evidence: [
      { claim: "No demo is sent until a person reads that exact version.", source: "packages/core/src/hebrew-signoff.ts, ADR-0038" },
      { claim: "Every Hebrew mistake that ever went live is now a failing test.", source: "tests/unit/hebrew-gate.test.ts" },
      { claim: "Design scores are calibrated against pages the founder rated blind.", source: "ADR-0017, creative-v3 anchors.json" },
      { claim: "A silent build session is killed after 10 minutes and counted.", source: "scripts/supervisor/run.sh" },
    ],
    read: 2,
    link: { label: "sitesmith-ai.com", href: "https://sitesmith-ai.com" },
  },
  {
    slug: "revach",
    code: { cls: "F", n: 1 },
    name: "Revach",
    he: "רווח",
    kind: "Household finance app",
    line: "A money app for two that never invents a number.",
    claim: "A money app for two that never invents a number.",
    skim: {
      problem: "Budget apps double-count and blur two people's money.",
      move: "One reconciled ledger. The AI only quotes it.",
      proof: "A partner's private total can't be worked out. A test proves it.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, English and Hebrew",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "React 19", "TypeScript", "Drizzle", "PGlite", "Better Auth", "Claude tool use", "Fly.io"],
    cover: "revach/revach-en-m01-home",
    coverAlt: "Revach on two phones: safe-to-spend and a purchase decision for the demo household",
    plate: { kind: "phones", keys: ["revach/revach-en-m01-home", "revach/revach-en-m04-purchase-dont-buy"] },
    glyph: ". . . s . . s s .",
    evidence: [
      { claim: "A partner's private total can't be backed out by subtraction.", source: "tests/integration/privacy.test.ts" },
      { claim: "The bank connector can't send a payment: only allow-listed reads exist.", source: "src/server/financy/client.ts" },
      { claim: "The AI quotes tool figures; it never does the arithmetic.", source: "src/server/ai/agent.ts" },
      { claim: "Property tests: transfers net to zero, and no agora is created or lost.", source: "tests/unit/reconcile.test.ts" },
    ],
    read: 2,
  },
  {
    slug: "keel",
    code: { cls: "F", n: 2 },
    name: "Keel",
    kind: "Investment research terminal",
    line: "Why your portfolio moved. It cannot trade.",
    claim: "Why your portfolio moved, grounded in your real positions. It cannot trade.",
    skim: {
      problem: "The broker has no API, and AI chat invents numbers.",
      move: "A home connector reads it. Code does the maths. AI explains.",
      proof: "The build fails if any AI tool could trade.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, Python home connector",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "decimal.js", "Python", "Playwright", "Claude tool use"],
    cover: "keel/keel-v2-d-portfolio-dark",
    coverAlt: "Keel portfolio screen in the dark theme with synthetic demo holdings",
    plate: { kind: "screen", key: "keel/keel-v2-d-portfolio-dark" },
    glyph: ". . . . . . h3 h3 h3",
    evidence: [
      { claim: "A test fails if any AI tool name contains trade, buy or sell.", source: "tests/integration/agent.test.ts" },
      { claim: "An empty broker read never erases holdings; a second read must confirm.", source: "src/domain/sync/reconcile.ts" },
      { claim: "High confidence needs six cited facts from three sources.", source: "src/domain/recommendation/guardrails.ts" },
      { claim: "One signing test vector is asserted in both Python and TypeScript.", source: "connector/tests/test_signing.py" },
    ],
    read: 2,
  },
  {
    slug: "macterm",
    code: { cls: "T", n: 1 },
    name: "MacTerm",
    kind: "Phone as a terminal for the Mac",
    line: "Your phone as the Mac's terminal. One session, two screens.",
    claim: "Your phone as the Mac's terminal. The same live session on both screens.",
    skim: {
      problem: "Phone terminals drop the session when the network changes.",
      move: "Keep the session on the Mac. The phone is just a window.",
      proof: "Tests reconnect mid-process against a real tmux.",
    },
    status: { label: "Running on the owner's Mac", live: true },
    year: "2026",
    platform: "macOS daemon, Android PWA",
    role: "Design, engineering",
    stack: ["Node.js", "node-pty", "tmux", "xterm.js", "Tailscale", "launchd"],
    cover: "macterm/macterm-m03-terminal-keyboard",
    coverAlt: "MacTerm on a phone: a live tmux session with the key bar, and the session list",
    plate: { kind: "phones", keys: ["macterm/macterm-m03-terminal-keyboard", "macterm/macterm-m01-home"] },
    glyph: "s s s s . . s s s",
    evidence: [
      { claim: "The daemon listens on localhost only; remote access goes through the owner's own Tailscale network.", source: "README.md, security model" },
      { claim: "Every call needs a per-device token from a single-use, 10-minute pairing code; only hashes are stored.", source: "server/, README.md" },
      { claim: "The full suite passed 21 of 21 on a scratch copy: 14 end-to-end tests against a real daemon, tmux and PTYs, including a dropped connection mid-process and a killed daemon, plus 7 keyboard tests.", source: "npm test on a scratch copy, 2026-11-30 · test/" },
      { claim: "Revoking a device closes its live terminal and its tmux client is gone within 3 s; a bad-token flood gets 429 while the valid token keeps working.", source: "test/ end-to-end suite · server/auth.js" },
    ],
    read: 2,
  },
];

export const bySlug = (s: Slug) => WORK.find((p) => p.slug === s)!;
export const indexOf = (s: Slug) => WORK.findIndex((p) => p.slug === s);
export const nextOf = (s: Slug) => WORK[(indexOf(s) + 1) % WORK.length];
export const prevOf = (s: Slug) => WORK[(indexOf(s) - 1 + WORK.length) % WORK.length];
export const codeText = (p: Product) => `${p.code.cls}-${p.code.n}`;
