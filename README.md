# Portfolio

Editorial case-study site for Youval Polacsek. Next.js 16 (App Router), Tailwind
v4, Motion. Exports to plain static files.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
npx eslint src     # lint
```

`next.config.ts` sets `output: "export"`, so `npm run build` writes a fully
static `out/` directory. It needs no Node runtime and drops onto Vercel,
GitHub Pages, Fly, Netlify, S3, or any web server.

Because there is no image optimisation server in an export, images are
pre-sized and compressed by hand into `public/shots` rather than optimised at
request time.

## Deploying

| Target | What to do |
| --- | --- |
| Vercel | Import the repo. It detects Next and the export automatically. |
| GitHub Pages | Publish `out/`. If the repo is not at the domain root, set `basePath` in `next.config.ts` first. |
| Netlify / Cloudflare Pages | Build `npm run build`, publish directory `out`. |
| Any web server | Copy `out/` into the document root. |

## Structure

```
src/app/                 one route per page, all statically prerendered
  layout.tsx             fonts, metadata, nav and footer
  globals.css            design tokens, the colour and shape locks
  page.tsx               landing
  ziggy|jeff|define|defensible/   case studies
  approach|about/        how I work, and contact
src/components/site/     layout and type primitives, scroll reveal
src/components/interactive/  the four working demos
src/components/diagrams/ inline SVG mechanism diagrams
src/lib/projects.ts      project data and every headline number
public/shots/            real screenshots, pre-compressed
```

## Design rules this site holds itself to

Enforced by convention rather than tooling, so they are written down.

**One accent per page.** `--accent` is terracotta on shared pages. Each case
study overrides it once, at its root element, and nothing else re-colours
mid-page. `--accent-wash` is mixed from `--accent` at the element via
`color-mix` inside `@theme inline`. Declaring it as a plain variable does not
work: a custom property substitutes `var()` at its own declaration, so it would
freeze the root accent and every case study would get terracotta callouts.

**Two radii, no others.** Figures, panels and sections are square. Buttons,
chips and toggles are full pills.

**One theme at a time.** Light and dark are both designed. No section inverts
mid-page.

**Reduced motion is real.** Every animated component checks
`useReducedMotion()` and renders static. CSS animation is disabled as a
backstop in `globals.css`.

**No em dashes** anywhere in visible text. Use a comma, a period, or a
sentence break.

**Numbers come from the repository.** Every figure in `src/lib/projects.ts`
carries the command that produced it in a comment beside it. A number that
cannot be re-derived in ten seconds should not be on the site.

**Scrollers need `min-w-0`.** A grid or flex item defaults to
`min-width: auto`, so a `min-w-max` child widens the track instead of
overflowing into its own scroller. This is why `.scroll-x` sets `min-width: 0`
and why grid parents of a scroller carry `min-w-0`.

## The four demos

Each is a faithful reimplementation of real code, not an illustration.

| Demo | Ports | Page |
| --- | --- | --- |
| `IrDecoder` | `encode_tadiran_state` and `tadiran_checksum` from Ziggy's `services/ir_protocol.py` | `/ziggy` |
| `PresenceMachine` | the state machine in Ziggy's `services/room_presence_engine.py`, beside the plain OR it replaced | `/ziggy` |
| `AutonomyGate` | the tier branch in Jeff's `jeff/jeff_agent.py::_gate`, with the real 47-tool registry split | `/jeff` |
| `KitRecommender` | a reduced version of the Define Your Home pack engine, with real prices and thresholds | `/define` |

## Still to do

- Record the five walkthrough videos. The slots are built and sized 16:9 in
  `VideoSlot`, so dropping an iframe in later causes no layout shift.
- Add a screenshot of Jeff's `/approvals` view if one can be captured without
  exposing real mail. The page currently says plainly that there is none.
- Set the real domain in `metadataBase` in `src/app/layout.tsx`.
- Add an OG image once the domain is settled.
