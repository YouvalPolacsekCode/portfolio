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

import type { ServiceId } from "./services";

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
  /** One of the three lead works on the home page. */
  featured?: boolean;
  /** What the work demonstrates, for someone hiring. */
  shows: string;
  /** Services this work is proof of (src/lib/services.ts). */
  services: ServiceId[];
  /** Hero claim: what it does, in plain words, before any complexity. */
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
    line: "A complete smart home in one box, set up before it arrives.",
    featured: true,
    shows: "Hardware, mobile apps and cloud operations",
    services: ["product", "apps", "integrations"],
    claim: "Ziggy is a smart-home kit: a hub, devices and one app, paired before it ships. You run the house by tapping, or by telling it what you want in English or Hebrew.",
    skim: {
      problem: "Smart-home gear comes from many brands, takes hours to set up and rarely speaks Hebrew.",
      move: "One matched kit, paired at the bench, with one app and a chat that understands plain requests.",
      proof: "Updates reach a test home first and roll back on failure.",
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
    kind: "3D home configurator",
    line: "Plan your home in 3D and get a kit sized to it.",
    shows: "Interactive 3D on the web and rules-based pricing",
    services: ["apps", "mvp"],
    claim: "A web configurator for Ziggy. You build your home room by room in 3D, and it recommends only the devices those rooms will actually use.",
    skim: {
      problem: "Smart-home buying guides push bundles, not what a home needs.",
      move: "The home assembles in 3D as you answer, and a tested rule engine picks and prices the kit.",
      proof: "A pack is added only if most of it will be used.",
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
    kind: "Personal AI assistant",
    line: "An AI assistant that knows my whole life and does the busywork.",
    featured: true,
    shows: "AI agents, integrations and safety by design",
    services: ["ai", "integrations"],
    claim: "Jeff is my personal AI chief of staff. Email, messages, calendar and notes flow into one memory, and Jeff drafts the replies, plans and reminders. Nothing is sent without my tap.",
    skim: {
      problem: "A useful assistant needs access that could email anyone, so most stay timid.",
      move: "Give it everything to read, and put a hard approval gate in code on everything it sends.",
      proof: "9 of its 84 tools can reach a person. Each one waits for Approve.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "Server agent, PWA, home box",
    role: "Design, engineering, operations",
    stack: ["Python", "FastAPI", "LLM tool use (Claude)", "React 19", "three.js", "Matrix", "Podman", "Tailscale", "Fly.io"],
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
    kind: "AI autonomy experiment",
    line: "An AI being that will live on its own in a 3D world. Built and tested, not yet started.",
    shows: "Agent architecture, cost control and safety engineering",
    services: ["ai"],
    claim: "Eon is a research experiment: one AI being with its own 3D world, memory and budget, given no goals and left to decide what to do. The world and its safety limits are built and tested. The being has not been started.",
    skim: {
      problem: "An AI that runs on its own, with tools and money, needs limits it cannot talk its way past.",
      move: "Build the world, memory and budget first, and test them with scripted stand-in beings.",
      proof: "Budget caps stop a call before it overspends. The being itself has spent nothing.",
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
    kind: "AI answers in moving type",
    line: "A notebook that answers in moving typography.",
    shows: "Motion design, AI product design and front-end engineering",
    services: ["ai", "apps", "mvp"],
    claim: "Kinetic is a notebook that answers in motion. Ask a question and the reply is performed on screen, each in its own typographic style. It plugs into any AI: my assistant, a product expert, or a business's own guide.",
    skim: {
      problem: "Every AI chat answer looks the same: a grey block of text.",
      move: "An AI director picks a style for each reply, and an animation engine performs it.",
      proof: "A validator checks that every word of the answer reaches the screen.",
    },
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Web app, installable per source",
    role: "Design, motion engine, engineering",
    stack: ["React 19", "Vite", "anime.js", "TypeScript", "FastAPI", "Pluggable LLMs", "Cartesia voice"],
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
    line: "Describe the video you want. Get an edit you can still change.",
    shows: "Desktop apps, media processing and AI tooling",
    services: ["ai", "apps"],
    claim: "Reelix is a desktop video editor with an AI that cuts for you. Describe the video, get a full edit with captions, then change anything by hand. The AI never overwrites your changes.",
    skim: {
      problem: "AI video editors redo the whole cut and wipe out your manual changes.",
      move: "You and the AI share one timeline, and code tracks who owns each edit.",
      proof: "It can't touch your edits unless you quote them back word for word.",
    },
    status: { label: "Desktop app", live: false },
    year: "2026",
    platform: "macOS, Windows, Android PWA",
    role: "Product, design, engineering",
    stack: ["Electron", "React 19", "TypeScript", "FFmpeg", "whisper.cpp", "LLM agents (Claude)", "MCP"],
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
    line: "Finished websites for local businesses, built before they pay.",
    shows: "AI production pipelines, quality gates and a business model",
    services: ["product", "ai"],
    claim: "SiteSmith builds a complete custom website for a local business as a free demo, so the owner sees the real thing before paying. A person reviews every site before it is sent.",
    skim: {
      problem: "Custom sites cost too much to build on spec, so small businesses settle for templates.",
      move: "An AI pipeline drafts the site cheaply. Automated quality checks and a human review decide what ships.",
      proof: "No demo is sent until a person has read that exact version.",
    },
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Operator desk, site runtime, worker",
    role: "Product, design system, engineering",
    stack: ["TypeScript", "Next.js 16", "pnpm monorepo", "PostgreSQL", "zod", "LLM pipeline (Claude)", "Playwright", "axe", "Lighthouse"],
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
    line: "A shared money app for couples that never makes up a number.",
    shows: "Fintech, bank integrations and privacy by design",
    services: ["apps", "integrations", "ai"],
    claim: "Revach is a household finance app for two. It reconciles both partners' accounts into one ledger, answers questions like “can we afford this?”, and keeps each partner's private spending private.",
    skim: {
      problem: "Budget apps double-count shared money and blur what is yours, mine and ours.",
      move: "One reconciled ledger. The AI only quotes figures the ledger has computed.",
      proof: "A partner's private total can't be worked out from the others. A test proves it.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, English and Hebrew",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "React 19", "TypeScript", "Drizzle", "PGlite", "Better Auth", "LLM tool use (Claude)", "Fly.io"],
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
    line: "Explains why your portfolio moved. It cannot trade.",
    shows: "Data integration, financial accuracy and grounded AI",
    services: ["integrations", "ai"],
    claim: "Keel is a research terminal for a personal investment portfolio. It reads real positions from the broker, explains what moved and why, with sources, and is built so it can never place a trade.",
    skim: {
      problem: "The broker has no API, and AI chatbots invent financial numbers.",
      move: "A small connector at home reads the broker. Code does the maths. The AI only explains.",
      proof: "The build fails if any AI tool could trade.",
    },
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, Python home connector",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "decimal.js", "Python", "Playwright", "LLM tool use (Claude)"],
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
    kind: "Phone terminal for the Mac",
    line: "Your phone as a full terminal for your Mac.",
    featured: true,
    shows: "Developer tools, real-time sync and security",
    services: ["apps", "mvp"],
    claim: "MacTerm turns a phone into a terminal for your Mac. Start at the desk, carry on from the phone, and the same session survives dropped connections.",
    skim: {
      problem: "Phone terminal apps lose the session whenever the network changes.",
      move: "The session lives on the Mac. The phone is only a window onto it.",
      proof: "Tests drop the connection mid-command and the session carries on.",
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
