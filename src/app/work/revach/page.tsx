import type { Metadata } from "next";
import { World, Lockup, Claim, Skim, Claim2, Note, Decision, Evidence, Stage, PlateMorph } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { SettleStrip } from "@/components/demos/revach/SettleStrip";
import { PurchaseSim } from "@/components/demos/revach/PurchaseSim";
import { AMBER } from "@/components/demos/revach/tokens";
import { bySlug } from "@/lib/work";
import { NightWindows } from "./figures";

const p = bySlug("revach");
export const metadata: Metadata = {
  title: p.name,
  description: p.line,
  alternates: { canonical: "./" },
};

export default function Page() {
  return (
    <World p={p} ledger={<>In daily use by my own household. The public demo is a synthetic one.</>}>
      {/* Hero: the explorable. One slider, a 45-day strip, safe to spend settles. */}
      <section aria-label="Revach" className="relative overflow-hidden">
        <NightWindows />
        <Wrap className="relative pt-10 pb-10 md:pt-12 md:pb-24">
          <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Lockup p={p} size="lg" />
              <p className="mt-3 flex items-baseline gap-3 text-ink-3">
                <span
                  lang="he"
                  dir="rtl"
                  className="text-[clamp(1.6rem,2.6vw,2.3rem)] leading-none"
                  style={{ fontFamily: "var(--guest-face)" }}
                >
                  רווח
                </span>
                <span className="t-label">English and Hebrew</span>
              </p>
            </div>
            <Claim p={p} className="lg:col-span-5 lg:col-start-8" />
          </div>
          <PlateMorph p={p} className="mt-8 md:mt-10">
            <SettleStrip />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      <Stage title="Can we buy it?">
        <PurchaseSim />
        <div className="max-w-[64ch]">
          <Note minutes={3}>
            <Decision
              decision="Forecast each account on its own and let the tightest one decide."
              alternatives="One household balance, as general budgeting apps show."
              why="The question is whether any account dips below its buffer, and when."
              tradeoff="A smaller, more conservative number. Funding that hasn't landed is left out until it does."
              source="docs/methodology.md · src/engine/forecast.ts"
            />
            <Decision
              decision="Stale data makes a decision estimated, then insufficient. It never guesses."
              alternatives="Keep answering from the last balance it saw."
              why="A confident answer from a feed that stopped syncing is worse than none."
              tradeoff="Some days the app says it doesn't know."
              source="docs/financy-sync.md · AUDIT.md, matrix row 8"
            />
            <Decision
              decision="Two ledgers from one source. Uncertain card settlements wait for a person."
              alternatives="Silently merge likely pairs."
              why="A settlement pays for purchases already counted; counting both doubles card spending. Same amount and date is a coincidence until confirmed."
              tradeoff="Some rows need a click, and totals leave them out until then."
              source="docs/methodology.md · src/engine/reconcile.ts"
            />
            <Decision
              decision="Re-fetch a 10-day overlap on every sync. User decisions live in their own tables."
              alternatives="Fetch incrementally from the last sync time."
              why="The provider's date filter is undocumented, and a re-sync must never undo a correction."
              tradeoff="Extra rows each run. The provider also re-issues ids on posting, so a pending row with a posted twin within three days is retired."
              source="src/server/services/sync.ts · docs/assumptions.md"
            />
          </Note>
        </div>
      </Stage>

      {/* 1. Privacy */}
      <section aria-labelledby="ch3" className="border-t border-rule py-12 md:py-24">
        <Wrap className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Claim2>
              <span id="ch3">Private money stays private, on the server.</span>
            </Claim2>
            <p className="prose-cat mt-5">The household total includes a partner only when they share. Otherwise, subtraction leaks.</p>
            <Note minutes={1}>
              <Decision
                decision="Filter on the server, not in the interface."
                alternatives="Filter in the interface, or one household total that includes everything."
                why="A review found the subtraction leak shown here."
                tradeoff="Without consent the household figure is less complete. Hidden ids return the same 404 as missing ones."
                source="src/server/acl.ts · tests/integration/privacy.test.ts"
              />
            </Note>
          </div>
          <Subtraction className="lg:col-span-5 lg:col-start-8" />
        </Wrap>
      </section>

      <Evidence p={p} items={[p.evidence[2], p.evidence[3], p.evidence[1]]} />
    </World>
  );
}

/** The subtraction leak, written out. Figures from the demo lens. */
function Subtraction({ className = "" }: { className?: string }) {
  const cell = "font-guest text-[1.35rem] leading-none text-ink md:text-[1.7rem]";
  return (
    <figure className={`border-y border-rule py-5 ${className}`}>
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <span className={cell}>₪3,148</span>
        <span className="text-ink-3">household</span>
        <span className="text-ink-3">−</span>
        <span className={cell}>₪1,512</span>
        <span className="text-ink-3">mine</span>
        <span className="text-ink-3">−</span>
        <span className={cell}>₪447</span>
        <span className="text-ink-3">joint</span>
        <span className="text-ink-3">=</span>
        <span className={cell} style={{ color: AMBER }}>
          ₪1,189
        </span>
        <span className="text-ink-3">Noa&apos;s, private</span>
      </p>
    </figure>
  );
}
