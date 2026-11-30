/**
 * The catalogue.
 *
 * Every figure here was counted from the product's own repository on
 * 2026-11-29/30. The command that produced it sits in a comment beside it
 * (full derivations: research/<product>.md). A number that can't be
 * re-derived in a minute does not belong on the site.
 *
 * Every product is self-initiated. None is presented as client work.
 */

export type Slug = "ziggy" | "jeff" | "kinetic" | "revach" | "keel" | "sitesmith" | "reelix" | "define";

export interface Figure {
  value: string;
  label: string;
}

export interface Product {
  slug: Slug;
  index: string;
  name: string;
  /** Hebrew name, shown as a second graphic voice where the product has one. */
  he?: string;
  kind: string;
  line: string;
  summary: string;
  status: { label: string; live: boolean };
  year: string;
  platform: string;
  role: string;
  stack: string[];
  /** CSS custom property for the product's accent. */
  accent: string;
  /** Media key (see src/lib/media.json) for the still used in indexes. */
  cover: string;
  coverAlt: string;
  /** Optional muted loop, path under /media without extension. */
  loop?: string;
  /** The catalogue plate: a whole screen, or a pair of phones. */
  plate: { kind: "screen"; key: string } | { kind: "phones"; keys: [string, string] };
  figures: Figure[];
  link?: { label: string; href: string };
}

export const WORK: Product[] = [
  {
    slug: "ziggy",
    index: "01",
    name: "Ziggy",
    he: "זיגי",
    kind: "Smart-home kit: hub, sensors and app",
    line: "A smart home in one box, paired at the bench and running in real homes.",
    summary:
      "A mini-PC hub, Zigbee radios, an IR blaster and sensors arrive already joined. The family talks to the house in Hebrew or English, rooms know when they are empty, and everything keeps working when the internet doesn't.",
    status: { label: "Live", live: true },
    year: "2025-2026",
    platform: "Mini-PC hub, iOS, Android, wall tablet",
    role: "Product, architecture, operations",
    stack: ["Python", "FastAPI", "Home Assistant", "Zigbee2MQTT", "Matter", "React", "Capacitor", "Docker", "Fly.io"],
    accent: "var(--ziggy)",
    cover: "ziggy/site/live-hero-desktop-en",
    coverAlt: "Ziggy website hero: a cut-away house that reacts to typed commands",
    loop: "ziggy/video/app-chat-mobile-en",
    plate: { kind: "phones", keys: ["ziggy/app/home-mobile-en", "ziggy/app/chat-mobile-en"] },
    figures: [
      // grep -hE '^\s*(async )?def test_' tests | wc -l  (origin/main)
      { value: "2,978", label: "backend tests" },
      // git rev-list --count origin/main
      { value: "1,096", label: "commits" },
      // grep -c in frontend/src/lib/i18n/{en,he}.js
      { value: "4,821", label: "strings, Hebrew and English" },
      // git tag | grep -c '^release-'
      { value: "72", label: "staged releases to hubs" },
    ],
    link: { label: "ziggy-home.com", href: "https://ziggy-home.com" },
  },
  {
    slug: "jeff",
    index: "02",
    name: "Jeff",
    kind: "Personal AI chief of staff",
    line: "A personal AI that runs my day with the full context of my life.",
    summary:
      "Jeff reads my mail, messages, meetings, calendar and money, keeps it all in one memory, and acts on it: briefs, drafts, bookings, browser errands, code fixes. Anything that reaches another person waits for my tap.",
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "Server agent, PWA, home box",
    role: "Design, engineering, operations",
    stack: ["Python", "FastAPI", "Claude tool use", "React 19", "three.js", "Matrix", "Podman", "Tailscale", "Fly.io"],
    accent: "var(--jeff)",
    cover: "jeff/web-mobile-today",
    coverAlt: "Jeff on two phones: Today with what needs you, and the morning brief in chat with drafted replies",
    plate: { kind: "phones", keys: ["jeff/web-mobile-today", "jeff/web-mobile-chat-inline-approvals"] },
    figures: [
      // Counter(tools.tiers().values())
      { value: "84", label: "tools it can call" },
      // ls jeff/skills | wc -l
      { value: "48", label: "bundled skills" },
      // pytest --collect-only -q | tail -1
      { value: "2,373", label: "backend tests" },
      // git rev-list --count HEAD (jeff + jeff-web)
      { value: "956", label: "commits since July" },
    ],
  },
  {
    slug: "kinetic",
    index: "03",
    name: "Kinetic",
    kind: "Answers as moving type",
    line: "A notebook that answers in moving type, for businesses, guides and anyone who explains things.",
    summary:
      "Ask a question and the answer is set, not printed: split-flap boards, hand-drawn circles, comic panels, a typewriter. Any brain plugs in with a key, from Jeff's memory to a business expert to a general oracle.",
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Web app, installable per source",
    role: "Design, motion engine, engineering",
    stack: ["React 19", "Vite", "anime.js", "TypeScript", "FastAPI", "Claude", "Cartesia voice"],
    accent: "var(--kinetic)",
    cover: "kinetic/desktop-splitflap",
    coverAlt: "Kinetic answering on a split-flap board: doors open at 08:30, the time circled by hand",
    loop: "kinetic/desktop-signatures",
    plate: { kind: "screen", key: "kinetic/desktop-splitflap" },
    figures: [
      // wc -l on web/src (ts, tsx, css)
      { value: "14,595", label: "lines in the web engine" },
      // wc -l on api/kinetic
      { value: "2,306", label: "lines in the API" },
      // vitest cases + pytest def test_
      { value: "154 + 49", label: "web and API tests" },
      // git rev-list --count HEAD, 2026-09-04 to 09-06
      { value: "33", label: "commits in 3 days" },
    ],
  },
  {
    slug: "revach",
    index: "04",
    name: "Revach",
    he: "רווח",
    kind: "Household finance app",
    line: "A money app for two people that refuses to invent a number.",
    summary:
      "One reconciled ledger for personal and joint accounts, credit-card cycles and installments. It answers the daily questions: how much is safe to spend, can we buy this, is a tight month coming. Each partner's privacy is enforced on the server.",
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, English and Hebrew",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "React 19", "TypeScript", "Drizzle", "PGlite", "Better Auth", "Claude tool use", "Fly.io"],
    accent: "var(--revach)",
    cover: "revach/revach-en-m01-home",
    coverAlt: "Revach on two phones in English: safe-to-spend and a purchase decision for the demo household",
    plate: { kind: "phones", keys: ["revach/revach-en-m01-home", "revach/revach-en-m04-purchase-dont-buy"] },
    figures: [
      // npx vitest run
      { value: "220", label: "tests, embedded Postgres" },
      // grep -c "pgTable(" src/server/db/schema.ts
      { value: "31", label: "database tables" },
      // src/server/ai/tools.ts
      { value: "17", label: "AI tools, 3 propose-only" },
      // AUDIT.md correctness matrix
      { value: "13/13", label: "accounting scenarios pass" },
    ],
  },
  {
    slug: "keel",
    index: "05",
    name: "Keel",
    kind: "AI investment terminal",
    line: "A read-only research terminal that explains a portfolio and cannot place a trade.",
    summary:
      "Keel reads a brokerage with no public API through a signed home connector, keeps the accounting a quant would check, and pairs it with an assistant grounded in the actual positions. No code path exists that could trade.",
    status: { label: "In daily use", live: true },
    year: "2026",
    platform: "PWA, Python home connector",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "decimal.js", "Python", "Playwright", "Claude tool use"],
    accent: "var(--keel)",
    cover: "keel/keel-v2-d-portfolio",
    coverAlt: "Keel portfolio terminal with synthetic demo holdings, a return chart and developments",
    plate: { kind: "screen", key: "keel/keel-v2-d-portfolio" },
    figures: [
      // pnpm test (origin/main, 2026-11-30)
      { value: "385", label: "unit tests" },
      // grep -c "pgTable(" src/server/db/schema.ts
      { value: "55", label: "tables, 2 views" },
      // src/server/ai/tools.ts
      { value: "27", label: "AI tools" },
      { value: "0", label: "ways to trade" },
    ],
  },
  {
    slug: "sitesmith",
    index: "06",
    name: "SiteSmith",
    kind: "AI website studio",
    line: "Bespoke websites for local businesses, built before the sale and checked before anyone sees them.",
    summary:
      "SiteSmith finds Israeli trades that need a site, then produces a distinctive Hebrew demo cheap enough to show before anyone pays. Gates block invented facts and weak Hebrew, and every page is checked at five screen sizes.",
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Operator desk, site runtime, worker",
    role: "Product, design system, engineering, sales",
    stack: ["TypeScript", "Next.js 16", "pnpm monorepo", "PostgreSQL", "zod", "Claude", "Playwright", "axe", "Lighthouse"],
    accent: "var(--sitesmith)",
    cover: "sitesmith/sign-tyres/desktop-fold",
    coverAlt: "A SiteSmith sample design for a fictional tyre shop: an enamel street sign at night",
    loop: "sitesmith/washing-machine-dial/scroll",
    plate: { kind: "screen", key: "sitesmith/sign-tyres/desktop-fold" },
    figures: [
      // git rev-list --count HEAD
      { value: "257", label: "commits in six weeks" },
      // ls docs/decisions | wc -l
      { value: "37", label: "written decisions" },
      { value: "14", label: "visual styles" },
      { value: "5", label: "screen sizes checked per page" },
    ],
    link: { label: "sitesmith-ai.com", href: "https://sitesmith-ai.com" },
  },
  {
    slug: "reelix",
    index: "07",
    name: "Reelix",
    kind: "AI video editor, desktop",
    line: "Drop in footage, say what you want in Hebrew or English, get a finished, editable video.",
    summary:
      "A desktop editor for people who have never edited. The AI cuts, captions and mixes on the same timeline the user can open by hand, and it is blocked from overwriting anything the user changed.",
    status: { label: "Desktop app", live: false },
    year: "2026",
    platform: "macOS, Windows, Android PWA",
    role: "Product, design, engineering",
    stack: ["Electron", "React 19", "TypeScript", "FFmpeg", "whisper.cpp", "Claude Code", "MCP"],
    accent: "var(--reelix)",
    cover: "reelix/ui-en/03-editor",
    coverAlt: "Reelix timeline editor with an AI-built cut",
    loop: "reelix/before-after",
    plate: { kind: "screen", key: "reelix/ui-en/03-editor" },
    figures: [
      // grep -oE 'name: "[a-z_]+"' src/main/tools.ts | wc -l
      { value: "34", label: "editing tools for the AI" },
      // docs/STATUS.md
      { value: "103/103", label: "acceptance checks" },
      { value: "7", label: "export formats" },
      // ffprobe: 176.6 s raw -> 25.0 s reel
      { value: "3 min to 25 s", label: "sample cut, unattended" },
    ],
  },
  {
    slug: "define",
    index: "08",
    name: "Define Your Home",
    kind: "3D configurator",
    line: "Build your home room by room in real-time 3D, walk through it, and get an honest kit.",
    summary:
      "The buying guide on Ziggy's site. The visitor answers plain questions while the home assembles in 3D, then walks through it at eye level as it wakes up. A tested rule engine prices the kit and says what Ziggy can't do.",
    status: { label: "Live", live: true },
    year: "2026",
    platform: "Web, WebGL, Hebrew and English",
    role: "Design, 3D, engineering",
    stack: ["React", "three.js", "react-three-fiber", "Vite", "Blender scripts", "node:test"],
    accent: "var(--define)",
    cover: "define/screens/en-desktop-10-hub-full",
    coverAlt: "Define Your Home: an apartment assembled in 3D, eleven rooms with furniture",
    loop: "define/video/define-assemble",
    plate: { kind: "screen", key: "define/screens/en-desktop-10-hub-full" },
    figures: [
      // node --test src/define/*.test.mjs
      { value: "67", label: "engine and plan tests" },
      // ls public/define/furniture/*.glb | wc -l
      { value: "45", label: "furniture models" },
      { value: "3", label: "render tiers, never breaks" },
      { value: "8 days", label: "three architectures" },
    ],
    link: { label: "ziggy-home.com/define", href: "https://ziggy-home.com/define" },
  },
];

export const bySlug = (s: Slug) => WORK.find((p) => p.slug === s)!;
export const nextOf = (s: Slug) => WORK[(WORK.findIndex((p) => p.slug === s) + 1) % WORK.length];
