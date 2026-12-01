import type { Metadata } from "next";
import { World, Lockup, Claim, Skim, Claim2, Note, Decision, Evidence, Stage, PlateMorph } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { SplitTerminal } from "@/components/demos/keel/SplitTerminal";
import { StressTest } from "@/components/demos/keel/StressTest";
import { bySlug } from "@/lib/work";
import { Connector } from "./figures";

const p = bySlug("keel");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

export default function Page() {
  return (
    <World p={p} ledger={<>My own brokerage account, behind a login. Every figure here is synthetic. Not advice.</>}>
      {/* Hero: split terminal. Portfolio on the left, the assistant on the right. */}
      <section aria-label="Keel">
        <Wrap className="pt-10 pb-10 md:pt-12 md:pb-24">
          <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
            <Lockup p={p} size="lg" className="lg:col-span-5" />
            <Claim p={p} className="lg:col-span-6 lg:col-start-7" />
          </div>
          <PlateMorph p={p} className="mt-8 md:mt-10">
            <SplitTerminal />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      <Stage title="Crash the market.">
        <StressTest />
      </Stage>

      {/* 1. Connector */}
      <section aria-labelledby="ch2" className="border-t border-rule bg-plate py-12 md:py-24">
        <Wrap>
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <Claim2 className="lg:col-span-6">
              <span id="ch2">The broker password never leaves the house.</span>
            </Claim2>
            <p className="prose-cat self-end lg:col-span-5 lg:col-start-8">A home connector pushes signed snapshots out.</p>
          </div>
          <Connector className="mt-6 md:mt-12" />
          <div className="max-w-[64ch]">
            <Note minutes={2}>
              <Decision
                decision="Push from home, not scrape from the cloud."
                alternatives="Run the browser automation in the cloud, next to the app."
                why="That puts the password on rented machines and every login on a datacentre address. The wire contract lets an official source replace the connector later."
                tradeoff="Data is only as fresh as the home machine. When it is off, the app shows the last snapshot and its age."
                source="docs/architecture-decisions.md (ADR-2, ADR-3) · src/server/services/connector-auth.ts"
              />
              <Decision
                decision="One pipeline, partitioned by mode."
                alternatives="A separate mock or a fixture-only demo."
                why="Demo mode feeds a scripted broker through the real sync and accounting code, so the tests exercise what handles money. Each mode refuses the other's data."
                tradeoff="Demo data must satisfy the full wire contract, and every screen labels synthetic data."
                source="src/domain/sync/reconcile.ts · src/server/env.ts"
              />
            </Note>
          </div>
        </Wrap>
      </section>

      <Evidence p={p} items={p.evidence.slice(0, 3)} />
    </World>
  );
}
