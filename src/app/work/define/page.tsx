import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap, Caption } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { Shot } from "@/components/media/Media";
import { bySlug } from "@/lib/work";
import { Playground } from "@/components/demos/define/Playground";
import { DUSK, Dollhouse, Fallbacks, OneImage, PackRule, RiseStyles } from "./figures";

const p = bySlug("define");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({ id, children, className = "", style }: { id: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-16 md:py-24 ${className}`} style={style}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

function Challenge({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-rule py-4">
      <p className="font-[540] text-ink">{title}</p>
      <div className="mt-1 text-[0.95rem] leading-snug text-ink-2">{children}</div>
    </div>
  );
}

export default function Page() {
  return (
    <World p={p} ledger={<>Live at ziggy-home.com/define, a pre-launch tool for Ziggy. Commerce is off: it captures a setup, it sells nothing yet.</>}>
      <RiseStyles />

      {/* Hero: the dollhouse on a device stage */}
      <section aria-label="The configurator" className="pt-10 pb-12 md:pt-14 md:pb-16">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Lockup p={p} size="lg" className="lg:col-span-6" />
            <Claim p={p} className="lg:col-span-5 lg:col-start-8" />
          </div>
          <PlateMorph p={p} className="mt-10 md:mt-14">
            <Dollhouse />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. The honest engine */}
      <Chapter id="ch-engine">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Claim2>
              <span id="ch-engine">The kit only grows from what you said, and never sells what a room can&apos;t justify.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Every room starts with everything off. A whole pack is added only when most of it would be used; below that it is
              mentioned, and what Ziggy can&apos;t do yet is said plainly instead of sold.
            </p>
            <Note minutes={2}>
              <p>
                <strong>Why it exists.</strong> Ziggy sells a fixed Starter plus whole add-on packs. A visitor needs to get from
                &quot;my three-room rental, the lights get left on&quot; to a specific kit and price without seeing a SKU list. The
                founder&apos;s rule for the site: make the sale better, never self-serving.
              </p>
              <Decision
                decision="A pure, explainable deficit engine that never upsells."
                alternatives="Per-device pricing, or a sales-funnel style recommended bundle."
                why="Each line keeps the rooms that justify it, so every recommendation can be defended to the visitor."
                tradeoff="Some visitors get less than they could buy. Whole packs can be added or removed by hand instead."
                source="src/define/engine.js, engine.test.mjs"
              />
              <p>
                The engine never mutates its inputs and reads prices only from the shared catalogue. It touches no DOM, so its
                tests run in Node with no browser.
              </p>
            </Note>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <PackRule />
          </div>
        </div>
      </Chapter>

      <Stage title="Run the engine." intro="The recommendation engine, ported from the product.">
        <Playground />
        <p className="t-spec mt-4 text-ink-3">
          Room answers use the product&apos;s own one-tap suggestion. The full configurator, in 3D, is live at{" "}
          <a href="https://ziggy-home.com/define" className="link" rel="noopener">
            ziggy-home.com/define
          </a>
          .
        </p>
      </Stage>

      {/* 2. One image, then geometry */}
      <Chapter id="ch-image">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Claim2>
              <span id="ch-image">One master image became the plan for everything: the pieces, the walls, the tour.</span>
            </Claim2>
          </div>
          <p className="prose-cat lg:col-span-5 lg:col-start-8 lg:pt-2">
            A single top-down render was cut into twelve rooms by hand. The 3D home is built from those same boxes, and each room
            owns half of every shared wall, so any set of rooms assembles with no cracks.
          </p>
        </div>
        <div className="mt-12">
          <OneImage />
        </div>
        <div className="lg:w-7/12">
          <Note minutes={2}>
            <Decision
              decision="One master render, hand-cut into pieces, instead of a render per combination."
              alternatives="Matching each home to the nearest of 59 renders (v1), or about 30 planned per-room renders."
              why="The per-room renders drifted and cost hours."
              tradeoff="The pieces are tied to one apartment layout with 12 fixed slots."
              source="commits 3484dcb, b5ffd6e"
            />
            <Decision
              decision="Move to real-time 3D, derived from the same pieces."
              alternatives="Keep adding rendered variants."
              why="Every feature layer had to be visible and animated in every room, in any order, without re-rendering and re-cutting a master image per combination."
              tradeoff="A single 3D chunk of about 2 MB and about 9 MB of models, against a tiny 2D page."
              source="src/define/plan.js, plan.test.mjs, Scene3D.jsx; commit 5c75376"
            />
            <p>
              <strong>Where the art comes from.</strong> The master render was AI-generated, and so were the furniture meshes.
              His Blender batch scripts made them usable: re-grounded and re-oriented, textures capped, Draco compressed. For the
              first device set that took 15.6 MB to 1.4 MB.
            </p>
            <p className="t-spec text-ink-3">scripts/furniture-models.py, scripts/compress-models.py, HIGGSFIELD-ASSETS.md</p>
          </Note>
        </div>
      </Chapter>

      {/* 3. The walk */}
      <Chapter id="ch-walk" className="text-[#EFE6DA]" style={{ background: DUSK }}>
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="ch-walk" className="t-h2 max-w-[22ch] lg:col-span-6">
            Then you walk through it, door to door, and the house wakes up.
          </h2>
          <p className="max-w-[52ch] text-[1.125rem] leading-relaxed text-[#EFE6DA]/80 lg:col-span-5 lg:col-start-8 lg:pt-2">
            An eye-level tour routes from doorway to doorway and never through a wall. As you enter a room, Ziggy&apos;s events
            fire: the kitchen lights come on, the bedroom AC starts.
          </p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div className="relative aspect-[1108/800] overflow-hidden">
              <Loop
                src="define/video/define-walk"
                poster="/media/define/video/define-walk-poster.webp"
                label="An eye-level guided walk from the kitchen through the corridor into the bedroom, with Ziggy event toasts"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <Caption className="text-[#EFE6DA]/75!">The guided tour, at real speed.</Caption>
          </figure>
          <figure className="lg:col-span-4">
            <div className="aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-[calc(100%-2rem)]">
              <Shot k="define/screens/en-desktop-22-walk-night" alt="The living room in night mode at dusk" sizes="(min-width:1024px) 30vw, 100vw" className="h-full scale-[1.32]" position="72% 50%" />
            </div>
            <Caption className="text-[#EFE6DA]/75!">Night mode.</Caption>
          </figure>
        </div>
        <details className="group mt-6 border-t border-[#EFE6DA]/25 lg:w-7/12">
          <summary className="t-label flex cursor-pointer list-none items-center gap-2 py-3 text-[#EFE6DA]/80 hover:text-[#EFE6DA] [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
              ▸
            </span>
            Challenges solved <span className="text-[#EFE6DA]/75">· 1 min</span>
          </summary>
          <div className="grid gap-4 pb-6 text-[0.98rem] leading-snug text-[#EFE6DA]/85">
            <p>
              <strong className="text-[#EFE6DA]">The walk went through walls.</strong> Tour and room jumps now route door to door
              and only move forward; free roam collides with walls and furniture.
            </p>
            <p>
              <strong className="text-[#EFE6DA]">Unbuilt neighbours.</strong> A doorway into a room you have not added is drawn as
              wall, and rooms joined only through an unbuilt room are walked as bare space.
            </p>
            <p>
              <strong className="text-[#EFE6DA]">Shimmer and stutter.</strong> The camera is the only thing that moves between
              framings, and door and window frames no longer shimmer.
            </p>
          </div>
        </details>
      </Chapter>

      {/* 4. Never breaks, keeps its word */}
      <Chapter id="ch-hold">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:order-2 lg:col-start-8">
            <Claim2>
              <span id="ch-hold">The page never breaks, and its consent banner tells the truth.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Each old version stayed as a fallback, so a device without WebGL still gets a home. Nothing is tracked before you
              accept, and saying no still delivers your setup.
            </p>
            <Note minutes={2}>
              <Decision
                decision="Three levels of fallback."
                alternatives="One rendering path, with an error state."
                why="The page is a sales surface on unknown devices."
                tradeoff="Three stages to keep in step. The 2D fallback shares the 3D stage's model files and decoder."
                source="src/define/DefineHome.jsx; commit d14db2c"
              />
              <Decision
                decision="Consent first, and no lost leads."
                alternatives="The original analytics setup, or default gating."
                why="A re-audit on a cleared profile found the analytics SDK initialised for every visitor, with its own cookie, and an event already sent."
                tradeoff="Less funnel data from visitors who decline."
                source="commits 673893f, 0deb998; src/lib/leads.js"
              />
              <Challenge title="Contrast failures.">
                A gold token was used as text at 1.98:1, orange text was 2.86:1. Tokens were split into fill and ink versions; the
                primary button now passes at 5.92:1, with no AA failures left on the main pages in either language.
              </Challenge>
              <Challenge title="No way back.">The page had no navigation. It now has a labelled 44 px back link.</Challenge>
            </Note>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <Fallbacks />
          </div>
        </div>
      </Chapter>

      {/* The fallback and consent evidence is the last chapter, word for word; keep only what adds a fact. */}
      <Evidence p={{ ...p, evidence: p.evidence.filter((e) => !/WebGL|consent/.test(e.claim)) }} />
    </World>
  );
}
