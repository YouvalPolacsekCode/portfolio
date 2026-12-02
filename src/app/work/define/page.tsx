import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { Shot } from "@/components/media/Media";
import { bySlug } from "@/lib/work";
import { Playground } from "@/components/demos/define/Playground";
import { DUSK, Dollhouse, OneImage, RiseStyles } from "./figures";

const p = bySlug("define");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({ id, children, className = "", style }: { id: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-8 md:py-24 ${className}`} style={style}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

export default function Page() {
  return (
    <World p={p} ledger={<>Live at ziggy-home.com/define, pre-launch. Commerce is off: it captures a setup, sells nothing.</>}>
      <RiseStyles />

      {/* Hero: the dollhouse on a device stage */}
      <section aria-label="The configurator" className="pt-4 pb-5 md:pt-14 md:pb-16">
        <Wrap>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <Lockup p={p} size="lg" className="lg:col-span-6" />
            <Claim p={p} className="lg:col-span-5 lg:col-start-8" />
          </div>
          <PlateMorph p={p} className="mt-5 md:mt-14">
            <Dollhouse />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      <Stage title="Try the kit engine.">
        <Playground />
        <Note>
          <Decision
            decision="A pure, explainable deficit engine that never upsells."
            alternatives="Per-device pricing, or a sales-funnel style recommended bundle."
            why="Each line keeps the rooms that justify it, so every recommendation can be defended to the visitor."
            tradeoff="Some visitors get less than they could buy. Whole packs can be added or removed by hand."
            source="src/define/engine.js, engine.test.mjs"
          />
          <p>
            Every room starts with everything off. A pack is added only when most of it would be used; below that it is
            mentioned. Prices come only from the shared catalogue, and the tests run in Node with no browser. The full 3D
            configurator is live at{" "}
            <a href="https://ziggy-home.com/define" className="link" rel="noopener">
              ziggy-home.com/define
            </a>
            .
          </p>
        </Note>
      </Stage>

      {/* 1. One image, then geometry */}
      <Chapter id="ch-image">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Claim2>
              <span id="ch-image">One AI render became every room, wall and tour.</span>
            </Claim2>
          </div>
          <p className="prose-cat hidden lg:col-span-5 lg:col-start-8 lg:block lg:pt-2">
            A top-down render was cut into twelve rooms by hand, and the 3D home is built from the same boxes.
          </p>
        </div>
        <div className="mt-5 md:mt-12">
          <OneImage />
        </div>
        <div className="lg:w-7/12">
          <Note>
            <Decision
              decision="One master render, hand-cut into pieces, instead of a render per combination."
              alternatives="Matching each home to the nearest of 59 renders (v1), or about 30 planned per-room renders."
              why="The per-room renders drifted and cost hours."
              tradeoff="The pieces are tied to one apartment layout with 12 fixed slots."
              source="commits 3484dcb, b5ffd6e"
            />
            <Decision
              decision="Move to real-time 3D, and keep each old version as a fallback."
              alternatives="Keep adding rendered variants, or one rendering path with an error state."
              why="Every feature had to animate in every room in any order. The page is a sales surface on unknown devices, so no WebGL drops to the 2D puzzle, then to renders."
              tradeoff="About 2 MB of 3D code and 9 MB of models, and three stages to keep in step."
              source="src/define/plan.js, plan.test.mjs, DefineHome.jsx; commits 5c75376, d14db2c"
            />
            <p>
              <strong>Where the art comes from.</strong> The render and furniture meshes were AI-generated. His Blender scripts
              re-grounded, capped and Draco-compressed them: the first device set went from 15.6 MB to 1.4 MB.
            </p>
            <p className="t-spec text-ink-3">scripts/furniture-models.py, scripts/compress-models.py</p>
          </Note>
        </div>
      </Chapter>

      {/* 2. The walk */}
      <Chapter id="ch-walk" className="text-[#EFE6DA]" style={{ background: DUSK }}>
        <h2 id="ch-walk" className="t-h2 max-w-[22ch]">
          Walk it door to door, and the house wakes up.
        </h2>
        <div className="mt-5 grid gap-4 md:mt-12 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div className="relative aspect-[1108/800] overflow-hidden">
              <Loop
                src="define/video/define-walk"
                poster="/media/define/video/define-walk-poster.webp"
                label="An eye-level guided walk from the kitchen through the corridor into the bedroom, with Ziggy event toasts"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </figure>
          <figure className="hidden lg:col-span-4 lg:block">
            <div className="h-full overflow-hidden">
              <Shot k="define/screens/en-desktop-22-walk-night" alt="The living room in night mode at dusk" sizes="30vw" className="h-full scale-[1.32]" position="72% 50%" />
            </div>
          </figure>
        </div>
        <details className="group mt-6 border-t border-[#EFE6DA]/25 lg:w-7/12">
          <summary className="t-label flex cursor-pointer list-none items-center gap-2 py-3 text-[#EFE6DA]/80 hover:text-[#EFE6DA] [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
              ▸
            </span>
            Challenges solved
          </summary>
          <div className="grid gap-4 pb-6 text-[0.98rem] leading-snug text-[#EFE6DA]/85">
            <p>
              <strong className="text-[#EFE6DA]">The walk went through walls.</strong> Tour and room jumps now route door to door
              and only move forward; free roam collides with walls and furniture.
            </p>
            <p>
              <strong className="text-[#EFE6DA]">Unbuilt neighbours.</strong> A doorway into a room you have not added is drawn as
              wall.
            </p>
            <p>
              <strong className="text-[#EFE6DA]">The consent banner lied.</strong> A re-audit found analytics initialised for every
              visitor before consent. Nothing loads before a yes now, and a no still delivers the setup.
            </p>
            <p>
              <strong className="text-[#EFE6DA]">Contrast failures.</strong> A gold token was text at 1.98:1. Tokens split into
              fill and ink versions; the primary button passes at 5.92:1.
            </p>
            <p className="t-spec text-[#EFE6DA]/75">commits 673893f, 0deb998; src/lib/leads.js</p>
          </div>
        </details>
      </Chapter>

      <Evidence p={p} items={p.evidence.filter((e) => /WebGL|consent/.test(e.claim))} />
    </World>
  );
}
