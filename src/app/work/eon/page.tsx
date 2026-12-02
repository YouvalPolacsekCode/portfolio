import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Skim, Evidence, PlateMorph, Note, Decision, Stage, Claim2 } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { ObserverReplay } from "@/components/demos/eon/ObserverReplay";
import { Unassigned } from "@/components/demos/eon/Unassigned";
import { bySlug } from "@/lib/work";
import { EmptyWorld, RegistryStrip, ReserveBar } from "./figures";

const p = bySlug("eon");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

/** Registry, cap concurrency, genesis: the hero and ledger already carry the spending facts. */
const proof = [p.evidence[1], p.evidence[2], p.evidence[3]];

function Chapter({ id, title, children, note, tone = "" }: { id: string; title: ReactNode; children: ReactNode; note?: ReactNode; tone?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-7 md:py-24 ${tone}`}>
      <Wrap className="grid gap-4 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-4">
          <Claim2 id={id}>{title}</Claim2>
          {note}
        </div>
        <div className="lg:col-span-7 lg:col-start-6">{children}</div>
      </Wrap>
    </section>
  );
}

export default function Page() {
  return (
    <World p={p} ledger={<>Not started yet. Its own budget: $0 spent. Test runs: $25.21. All paid calls switched off.</>}>
      {/* HERO: the empty world, framed with what is true today. */}
      <header>
        <Wrap className="pt-8 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Lockup p={p} />
              <Claim p={p} className="mt-6 md:mt-8" />
            </div>
            <dl className="t-spec hidden grid-cols-3 md:grid gap-3 border-y border-ink py-2 lg:col-span-4 lg:col-start-9 lg:block lg:border-b-0 lg:py-0" aria-label="Status today">
              {(
                [
                  ["The being", "not started"],
                  ["Test runs", "$25.21, test beings"],
                  ["Paid calls", "switched off"],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="lg:flex lg:justify-between lg:gap-4 lg:border-b lg:border-rule lg:py-2">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-ink lg:text-end">{v}</dd>
                </div>
              ))}
              <div className="hidden items-center justify-between gap-4 py-3 lg:flex">
                <dt className="text-ink-3">Its colour</dt>
                <dd className="flex items-center gap-3 text-ink">
                  unassigned <Unassigned size={30} />
                </dd>
              </div>
            </dl>
          </div>

          <PlateMorph p={p} className="mt-7 md:mt-16">
            <figure>
              <div className="relative overflow-hidden border border-rule-strong bg-plate" style={{ aspectRatio: "1440 / 900" }}>
                <Loop
                  src="eon/eon-workshop-build-loop"
                  label="A disposable test being, moved by a scripted mind, builds a cart from a starter blueprint and rides it to a brick wall"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="t-label mt-2 text-ink-3">Test being, scripted. Not the being.</figcaption>
            </figure>
          </PlateMorph>
        </Wrap>
      </header>

      <div className="mt-8 md:mt-24">
        <Skim p={p} />
      </div>

      <Stage title="Watch a scripted test day.">
        <ObserverReplay />
      </Stage>

      <Chapter
        id="ch-why"
        title="It starts with no goals at all."
        note={
          <Note title="Why start empty">
            <p>
              It is research with an uncertain outcome: no published work shows a single language-model agent, with no seeded goals or persona, developing
              its own interests over weeks. Autonomy here establishes nothing about consciousness or experience.
            </p>
            <Decision
              decision="Start empty: one body, one white world, a neutral state."
              alternatives="Seed a goal or a persona to get it going."
              why="A seeded want is exactly the illusion the project exists to avoid. Test GEN-01 asserts every life table is empty after genesis."
              tradeoff="The being may do nothing interesting. The plan counts that as a result."
              source="PRODUCT_SPEC.md · test GEN-01"
            />
            <Decision
              decision="No simulated needs, and no reward for curiosity."
              alternatives="Decaying motives in the style of The Sims; curiosity as an intrinsic reward."
              why="In two early test runs the being quoted its need numbers as its reasons."
              tradeoff="Activity has to come from the world. On the cheap model, a stimulating world was not enough."
              source="docs/ARCHITECTURE_PROPOSAL_2026-11-27.md"
            />
          </Note>
        }
      >
        <EmptyWorld />
      </Chapter>

      <Chapter
        id="ch-budget"
        tone="bg-plate"
        title="Spending stops before the limit, not after."
        note={
          <Note title="How limits hold">
            <RegistryStrip />
            <Decision
              decision="Reserve the maximum under a row lock, then settle."
              alternatives="Count the cost after the call, or rely on provider limits."
              why="Concurrent calls cannot jointly overshoot (test COST-01). A model with no known price cannot be called."
              tradeoff="Money is held until settlement returns it. A crash mid-call charges the full reservation."
              source="BUDGET.md · services/core/adl/budget.py"
            />
            <Decision
              decision="Authority lives only in a grants table, written by owner routes."
              alternatives="Let the mind decide, or approve in conversation."
              why="Model output is untrusted input, so the gateway's checks ignore text entirely. Grants are scoped to exact arguments, with an expiry and a use count."
              tradeoff="Every new outside power is an owner decision. A denied request is refused for 7 days."
              source="SECURITY.md · services/core/adl/gateway/"
            />
            <Decision
              decision="Two ledgers, and no provider-side fallbacks."
              alternatives="One budget for tests and life; let the router fall back."
              why="Experiments never draw on the being's monthly budget, and at most one experiment gate is open. A fallback would bill at its own rate."
              tradeoff="Every test needs an explicit authorisation."
              source="BUDGET.md · ARCHITECTURE.md"
            />
            <p>
              Web search, GitHub publishing, 3D generation and push delivery are verified only against stand-ins. Sandboxed code runs in real Docker
              containers.
            </p>
          </Note>
        }
      >
        <ReserveBar />
      </Chapter>

      <section aria-labelledby="ch-world" className="border-t border-rule">
        <div className="relative hidden overflow-hidden bg-plate md:block" style={{ aspectRatio: "1440 / 760" }}>
          <Loop
            src="eon/eon-nature-cinematic-loop"
            label="A cinematic camera circles a test being in a winter-day natural world with trees, a pond and reeds"
            className="absolute inset-y-0 end-0 h-full w-[117%] max-w-none object-cover"
          />
        </div>
        <Wrap className="grid gap-3 py-7 md:py-20 lg:grid-cols-12">
          <Claim2 id="ch-world" className="lg:col-span-6">
            The world keeps running on its own.
          </Claim2>
          <div className="lg:col-span-5 lg:col-start-8">
            <Note title="Engines and test runs">
              <Decision
                decision="A continuous stream, led by what happens around the being."
                alternatives="A fresh conversation rebuilt from database rows at every waking, on a timer."
                why="Timer-driven agents with nothing happening loop. Spending now only sets the gap between moments; the first engine stays behind a switch as the control."
                tradeoff="About $25 to $50 a month on the cheap model, $340 to $680 on the mid-tier one."
                source="ARCHITECTURE.md, Two engines"
              />
              <p>
                Paid runs used disposable beings only, each with a protocol committed first. Small-model lives stayed active, mid-tier lives became contented sleepers,
                and the largest model did real inquiry at about 50 times the cost. No life wrote a program in 1,565 moments.
              </p>
              <p>
                The world is deterministic: weather replays one recorded year, and a test proves it ends the same whether the being thinks or not. The observer
                can look, never steer.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      <Evidence p={p} items={proof} />
    </World>
  );
}
