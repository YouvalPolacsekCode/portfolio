# Youval Polacsek: product studio site

The portfolio, rebuilt as a product catalogue ("Field Catalogue"): seven
self-initiated products, each with a case study and a live demo that runs on
fictional data in the browser. Next.js 16 App Router, Tailwind v4, Motion,
static export to GitHub Pages at `/portfolio`.

## Run

```bash
npm ci
npm run dev                   # http://localhost:3000/portfolio
npm run build                 # static export into ./out
npx eslint src --max-warnings=0
node scripts/media.mjs        # rebuild public/media + src/lib/media.json from research/assets
node scripts/shoot.mjs <dir> / /work/jeff/   # full-page QA screenshots (BASE, SIZES, THEME, FOLD env)
```

`research/` holds the design research and one brief per product
(`research/<slug>.md`), with the command behind every number. Raw captures in
`research/assets` are git-ignored; only processed derivatives in
`public/media` ship.

## Structure

```
src/app/page.tsx              home: hero, the Rack (catalogue index), demos, capabilities, Ziggy, method
src/app/work/<slug>/page.tsx  one bespoke case study per product
src/app/studio, contact       about the studio; project brief (composes an email, nothing stored)
src/components/case/Case.tsx  CaseRoot, CaseHeader, Chapter, DemoStage, Proof (shared case-study parts)
src/components/demos/<slug>/  each product's interactive demo (client components)
src/components/media/         Shot (responsive still), Screen (desktop frame), Phone (phone frame), Loop (video)
src/components/site/Bits.tsx  Wrap, Band, Status, SpecGrid, Figures, Caption, DemoBadge
src/lib/work.ts               the catalogue: every product's copy, figures, accent, cover
src/lib/media.json            generated: intrinsic sizes for every media key
```

Media keys are paths under `public/media` without the width suffix, for
example `<Shot k="jeff/web-desktop-today" />`. Videos: `<Loop src="jeff/kinetic-desktop-replay" />`
(expects `.webm`, `.mp4` and a generated `-poster.webp`).

## Rules the site holds itself to

- **Honesty first.** Every product is self-initiated; nothing is presented as
  client work. Every figure comes from the product's repository (see the
  research briefs). Synthetic data carries a visible `DemoBadge`. AI-generated
  imagery is captioned as such. Ziggy's hardware is off-the-shelf parts,
  pre-paired: never imply a custom enclosure or PCB.
- **No em dashes or en dashes** in visible text. Use a comma, colon, period or
  parentheses. Ranges use a hyphen.
- **One accent per page.** Shared pages use `--signal`. A case study sets
  `--accent` once in `CaseRoot`; use `bg-accent`, `text-accent-ink`,
  `bg-accent-wash` inside it and no other colours.
- **Night plates** (`bg-night text-night-ink`) stay dark in both themes. Use
  them for at most one deliberate dark plate per page, never `bg-ink`
  (which inverts in dark mode).
- **Radius 0, no shadows.** Structure comes from 1px `border-rule` lines.
- **Type:** `t-display-xl`, `t-display`, `t-h2`, `t-h3`, `t-lead`, `t-label`
  (mono caps, use sparingly: at most one small label per three sections),
  `t-spec`, `prose-cat` for long copy. Hebrew text gets `lang="he" dir="rtl"`.
- **Motion is motivated and once-only.** `Reveal` for entrances. Demos animate
  state changes. Everything respects reduced motion (`MotionConfig` is set in
  the layout; never branch markup on `useReducedMotion` during render).
- **No continuous React state from scroll or pointer.** Use motion values.
- **Scrollers need `min-w-0`** (`.scroll-x` sets it).
- **Mobile is designed,** not left to wrap: every multi-column layout declares
  its single-column form.
- **Accessibility:** real buttons and labels, visible focus, keyboard paths for
  every demo, `aria-live` for demo results, contrast AA in both themes.
