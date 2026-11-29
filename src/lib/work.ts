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

export type Slug = "ziggy" | "jeff" | "revach" | "keel" | "sitesmith" | "reelix" | "define";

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
    line: "A Hebrew-first smart home in one box, paired at the bench and running in real homes.",
    summary:
      "A mini-PC hub, Zigbee radios, an IR blaster and sensors arrive already joined. The family talks to the house in Hebrew or English, rooms know when they are empty, and everything keeps working when the internet doesn't.",
    status: { label: "Running in 3 homes", live: true },
    year: "2025-2026",
    platform: "Mini-PC hub, iOS, Android, wall tablet",
    role: "Product, architecture, operations",
    stack: ["Python", "FastAPI", "Home Assistant", "Zigbee2MQTT", "Matter", "React", "Capacitor", "Docker", "Fly.io"],
    accent: "var(--ziggy)",
    cover: "ziggy/site/live-hero-desktop-en",
    coverAlt: "Ziggy app on two phones: the Hebrew home screen and an English chat turning off one room and cooling another",
    loop: "ziggy/video/app-chat-mobile-en",
    plate: { kind: "phones", keys: ["ziggy/app/home-mobile-he", "ziggy/app/chat-mobile-en"] },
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
    line: "An always-on AI assistant with real credentials, built so it cannot misuse them.",
    summary:
      "Jeff reads mail, calendar, messages, meetings and money into a memory kept in git. Anything that reaches another person is drafted and held until its owner taps Approve. The rule lives in code, not in the prompt.",
    status: { label: "1 user, daily since July", live: true },
    year: "2026",
    platform: "Server agent, PWA, home box",
    role: "Design, engineering, operations",
    stack: ["Python", "FastAPI", "Claude tool use", "React 19", "three.js", "Matrix", "Podman", "Tailscale", "Fly.io"],
    accent: "var(--jeff)",
    cover: "jeff/kinetic-desktop-drafted-and-held",
    coverAlt: "Jeff on a phone: a drafted email held for approval, and the answer typeset as drafted and held",
    loop: "jeff/kinetic-desktop-replay",
    plate: { kind: "phones", keys: ["jeff/web-mobile-approval-sheet", "jeff/kinetic-mobile-drafted-and-held"] },
    figures: [
      // pytest --collect-only -q | tail -1
      { value: "2,373", label: "backend tests" },
      // Counter(tools.tiers().values())
      { value: "84", label: "tools, 9 held for approval" },
      // len(scheduler.JOBS)
      { value: "19", label: "scheduled jobs" },
      // git rev-list --count HEAD (jeff + jeff-web)
      { value: "956", label: "commits since July" },
    ],
  },
  {
    slug: "revach",
    index: "03",
    name: "Revach",
    he: "רווח",
    kind: "Household finance PWA",
    line: "A Hebrew-first money app for two people that refuses to invent a number.",
    summary:
      "One reconciled ledger for personal and joint accounts, credit-card cycles and installments. It answers the daily questions: how much is safe to spend, can we buy this, is a tight month coming. Each partner's privacy is enforced on the server.",
    status: { label: "1 household, daily", live: true },
    year: "2026",
    platform: "PWA, Hebrew and English",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "React 19", "TypeScript", "Drizzle", "PGlite", "Better Auth", "Claude tool use", "Fly.io"],
    accent: "var(--revach)",
    cover: "revach/revach-m02-home-safe-to-spend",
    coverAlt: "Revach on two phones in Hebrew: safe-to-spend and a purchase decision for the demo household",
    plate: { kind: "phones", keys: ["revach/revach-m02-home-safe-to-spend", "revach/revach-m05-purchase-dont-buy"] },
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
    index: "04",
    name: "Keel",
    kind: "AI investment terminal",
    line: "A read-only research terminal for one investor. It explains the portfolio and cannot place a trade.",
    summary:
      "Keel reads a brokerage with no public API through a signed home connector, keeps the accounting a quant would check, and pairs it with an assistant grounded in the actual positions. No code path exists that could trade.",
    status: { label: "1 investor, daily", live: true },
    year: "2026",
    platform: "PWA, Python home connector",
    role: "Product, design, engineering",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "decimal.js", "Python", "Playwright", "Claude tool use"],
    accent: "var(--keel)",
    cover: "keel/keel-d01-portfolio",
    coverAlt: "Keel portfolio screen with synthetic demo holdings",
    plate: { kind: "screen", key: "keel/keel-d01-portfolio" },
    figures: [
      // pnpm test
      { value: "350", label: "unit tests" },
      // grep -c "pgTable(\|pgView("
      { value: "52", label: "tables, 2 views" },
      // src/server/ai/tools.ts
      { value: "27", label: "AI tools" },
      { value: "0", label: "ways to trade" },
    ],
  },
  {
    slug: "sitesmith",
    index: "05",
    name: "SiteSmith",
    kind: "AI website studio",
    line: "Bespoke websites for local businesses, built before the sale and checked before anyone sees them.",
    summary:
      "SiteSmith finds Israeli trades that need a site, then produces a distinctive Hebrew demo cheap enough to show before anyone pays. Gates block invented facts and weak Hebrew, and every page is checked at five screen sizes.",
    status: { label: "Going to market", live: true },
    year: "2026",
    platform: "Operator desk, site runtime, worker",
    role: "Product, design system, engineering, sales",
    stack: ["TypeScript", "Next.js 16", "pnpm monorepo", "PostgreSQL", "zod", "Claude", "Playwright", "axe", "Lighthouse"],
    accent: "var(--sitesmith)",
    cover: "sitesmith/piano-score/desktop-fold",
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
  },
  {
    slug: "reelix",
    index: "06",
    name: "Reelix",
    kind: "AI video editor, desktop",
    line: "Drop in footage, say what you want in Hebrew or English, get a finished, editable video.",
    summary:
      "A desktop editor for people who have never edited. The AI cuts, captions and mixes on the same timeline the user can open by hand, and it is blocked from overwriting anything the user changed.",
    status: { label: "Release candidate", live: false },
    year: "2026",
    platform: "macOS, Windows, Android PWA",
    role: "Product, design, engineering",
    stack: ["Electron", "React 19", "TypeScript", "FFmpeg", "whisper.cpp", "Claude Code", "MCP"],
    accent: "var(--reelix)",
    cover: "reelix/ui/03-editor",
    coverAlt: "Reelix timeline editor with an AI-built cut",
    loop: "reelix/before-after",
    plate: { kind: "screen", key: "reelix/ui/03-editor" },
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
    index: "07",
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
