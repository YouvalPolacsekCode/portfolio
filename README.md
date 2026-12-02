# Youval Polacsek: Works

An independent technology studio site, organised as a **Works Register**: ten
self-initiated products, each in its own visual world inside one quiet house
frame, plus The Bench (lab), Method and About. Next.js 16.4 App Router, React
19.3 (`<ViewTransition>`), Tailwind v4, Motion, static export to GitHub Pages
at `/portfolio`. Art direction: `research/ART-DIRECTION.md` (git-ignored
research folder; the summary below is the contract).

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
src/app/page.tsx              home: the 30-second layer, the Register, Method, the Bench strip
src/app/work/<slug>/          one bespoke case study per product (H-1 ziggy, H-2 define, A-1 jeff,
                              A-2 eon, M-1 kinetic, M-2 reelix, M-3 sitesmith, F-1 revach, F-2 keel, T-1 macterm)
src/app/lab, method, studio   The Bench, how I build with AI, About
src/components/case/kit.tsx   World (product world wrapper), Lockup, Claim, PlateMorph, Skim, Note,
                              Decision, Evidence, Stage; interactive.tsx: keyboard nav, spec drawer
src/components/brand/Marks.tsx  Hallmark, Code (class codes), Glyph (3x3 product marks)
src/components/home/Register.tsx  the works index with in-place plates
src/components/demos/<slug>/  each product's interactive demo
src/lib/work.ts               the register: codes, claims, skim layer, evidence with sources
src/lib/fonts.ts              one guest display face per product
src/lib/lab.ts                lab entries with git provenance
src/app/globals.css           house tokens + [data-product] worlds + view transitions
```

## Rules the site holds itself to

- **No vanity metrics.** No lines of code or commit counts; evidence is a
  statement with its source file.
- **Honesty first.** Every product is self-initiated; nothing is presented as
  client work. Every figure comes from the product's repository (see the
  research briefs). Synthetic data carries a visible `DemoBadge`. AI-generated
  imagery is captioned as such. Ziggy's hardware is off-the-shelf parts,
  pre-paired: never imply a custom enclosure or PCB.
- **No em dashes or en dashes** in visible text. Use a comma, colon, period or
  parentheses. Ranges use a hyphen.
- **The house is achromatic; colour means a product.** `[data-product]`
  re-points every token (paper, plate, ink, rule, accent) to that product's
  world, so utilities just work inside `World`. Text pairs are AA-checked.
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

## Contact settings

- `NEXT_PUBLIC_CONTACT_EMAIL`: set at build time to switch to a branded address. Until then the site uses the current Gmail address everywhere (links, form, footer).
- `NEXT_PUBLIC_LINKEDIN_URL`: the full profile URL. LinkedIn links on About, Contact, the footer and the structured data appear only when it is set.

- `NEXT_PUBLIC_WEB3FORMS_KEY`: the Web3Forms access key (free, public by design: it can only deliver to the owner's inbox). With it, the contact form posts directly; without it, the form falls back to opening the visitor's email app. Test with `node scripts/formtest.mjs` (see the header).

The deploy workflow reads all three from repository variables: `WEB3FORMS_KEY`, `LINKEDIN_URL`, `CONTACT_EMAIL` (`gh variable set NAME --body VALUE`).

## Services

`src/lib/services.ts` holds the five services, engagement models and process. Each service lists the works that prove it; each work lists its services (`services` in `src/lib/work.ts`), which drive the "Need something like this?" band on case pages.
