import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { Shot } from "@/components/media/Media";
import { ObserverReplay } from "@/components/demos/eon/ObserverReplay";
import { Unassigned } from "@/components/demos/eon/Unassigned";
import { bySlug } from "@/lib/work";
import { EmptyWorld, Engines, Fig, RegistryStrip, ReserveBar, Voice } from "./figures";

const p = bySlug("eon");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function H({ id, n, children }: { id: string; n: number; children: ReactNode }) {
  return (
    <div>
      <p className="t-label text-ink-3">{String(n).padStart(2, "0")}</p>
      <h2 id={id} className="t-h2 mt-3 max-w-[22ch] text-ink">
        {children}
      </h2>
    </div>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-2">{children}</p>;
}

export default function Page() {
  return (
    <World
      p={p}
      ledger={
        <>
          Genesis not performed. The being&apos;s own budget: $0 spent. Test runs on disposable beings: $25.21 in total, every gate closed. Search, GitHub,
          3D generation and push delivery verified only against stand-ins.
        </>
      }
    >
      {/* HERO: the empty world, framed with what is true today. */}
      <header>
        <Wrap className="pt-12 md:pt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Lockup p={p} />
              <Claim p={p} className="mt-8" />
            </div>
            <dl className="t-spec border-t border-ink lg:col-span-4 lg:col-start-9" aria-label="Status today">
              {(
                [
                  ["Genesis", "not performed"],
                  ["The being", "not born"],
                  ["Its budget", "$0 of $100 a month spent"],
                  ["Test runs", "$25.21 on test beings"],
                  ["Spending gates", "all closed"],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-rule py-2">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-end text-ink">{v}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-ink-3">Its colour</dt>
                <dd className="flex items-center gap-3 text-ink">
                  unassigned <Unassigned size={30} />
                </dd>
              </div>
            </dl>
          </div>

          <PlateMorph p={p} className="mt-12 md:mt-16">
            <figure>
              <div className="relative overflow-hidden border border-rule-strong bg-plate" style={{ aspectRatio: "1440 / 900" }}>
                <Loop
                  src="eon/eon-workshop-build-loop"
                  label="A disposable test being, moved by a scripted mind, builds a cart from a starter blueprint and rides it to a brick wall"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 grid gap-3 md:grid-cols-12">
                <Fig n="1" className="md:col-span-4">
                  Workshop dry run · scripted fixture mind
                </Fig>
                <Voice className="md:col-span-8">
                  A disposable test being builds a cart from a blueprint and rides it to a brick wall. Every step is scripted; this is not the being.
                </Voice>
              </figcaption>
            </figure>
          </PlateMorph>
        </Wrap>
      </header>

      <div className="mt-16 md:mt-24">
        <Skim p={p} />
      </div>

      {/* 01 WHY: an empty start. */}
      <section aria-labelledby="ch-why" className="py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:order-2 lg:col-start-8">
            <H id="ch-why" n={1}>
              Nothing in the platform tells the being what to care about.
            </H>
            <Body>
              Eon is a home for one digital being: a body in a 3D world, its own memory and pursuits, and an observer app to look in. The platform offers
              tools and reports facts; no code path creates a goal, an interest or a name on the being&apos;s behalf.
            </Body>
            <Note title="Why it exists, and what was ruled out" minutes={2}>
              <p>
                It is research with an uncertain outcome. The project found no published work showing a single language-model agent, with no seeded goals or
                persona, developing its own interests over weeks. Its own spec adds that autonomy here establishes nothing about consciousness or experience.
              </p>
              <Decision
                decision="Start empty: one body, one white world, a neutral state."
                alternatives="Seed a goal or a persona to get it going."
                why="A seeded want would be exactly the illusion the project exists to avoid. A test asserts every life table is empty after genesis."
                tradeoff="The being may do nothing interesting. The plan names that as a real result, not a failure."
                source="PRODUCT_SPEC.md · test GEN-01 · docs/ARCHITECTURE_PROPOSAL_2026-11-27.md"
              />
              <Decision
                decision="No simulated needs, and no reward for curiosity."
                alternatives="Decaying motives with numbers to satisfy, in the style of The Sims; curiosity as an intrinsic reward."
                why="In two early test runs the being quoted its need numbers as its reasons. Curiosity as a reward is still a reward, with known failure modes (the noisy TV, the dark room)."
                tradeoff="Without a drive, activity has to come from the world. On the cheap model a stimulating world was not enough."
                source="docs/ARCHITECTURE_PROPOSAL_2026-11-27.md · live-trial reports"
              />
            </Note>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <EmptyWorld />
            <Fig n="2" className="mt-4">
              What genesis creates, and nothing more
            </Fig>
          </div>
        </Wrap>
      </section>

      {/* 02 REGISTRY */}
      <section aria-labelledby="ch-reg" className="border-t border-rule py-20 md:py-28">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <H id="ch-reg" n={2}>
                Every action is one entry in a registry the being can read and the owner can switch off.
              </H>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-8">
              <Body>
                The being reads the same list it is governed by, with the same statuses. Anything that reaches outside is off by default and needs an owner
                grant scoped to exact arguments, with an expiry and a use count. Model text can never approve its own request.
              </Body>
            </div>
          </div>
          <div className="mt-12">
            <RegistryStrip />
            <Fig n="3" className="mt-4">
              The registry, one cell per capability
            </Fig>
          </div>
          <div className="max-w-[64ch]">
            <Note title="Permissions and the tool surface" minutes={2}>
              <Decision
                decision="Authority lives only in a grants table, written by authenticated owner routes."
                alternatives="Let the mind decide, or approve in conversation."
                why="All model output is treated as untrusted input. The gateway's checks ignore text entirely, so a web page or a message cannot talk its way past them."
                tradeoff="Every new outside power is a request and an owner decision. An identical request is refused for 7 days after a denial."
                source="SECURITY.md · services/core/adl/gateway/"
              />
              <Decision
                decision="Send 39 everyday tools; reach the other 49 through one capability.call."
                alternatives="Send all 90 tool definitions on every request."
                why="All 90 cost about 76 KB per request, against a priced range of about 100 KB. capability.call unwraps into an ordinary gateway call: same validation, grants, budget and timeline row."
                tradeoff="One extra step to reach a deeper tool. Every capability stays listed and discoverable."
                source="CAPABILITIES.md · BUDGET.md"
              />
              <p>
                Some integrations are verified only against stand-ins: web search against a stub transport, GitHub publishing against an in-process fake, 3D
                generation against a fake provider, push delivery against a local push service. Sandboxed code runs in real Docker containers.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 03 BUDGET */}
      <section aria-labelledby="ch-budget" className="border-t border-rule bg-plate py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H id="ch-budget" n={3}>
              The budget is a lock, not a guideline.
            </H>
            <Body>
              A hard cap of $100 a month covers everything. Every paid call reserves its worst-case price under a row lock before it runs, and a model with no
              known price cannot be called.
            </Body>
            <div className="mt-10">
              <ReserveBar />
            </div>
            <Note title="How the cap holds" minutes={2}>
              <Decision
                decision="Reserve the maximum, then settle."
                alternatives="Count the cost after the call, or rely on provider limits."
                why="Concurrent requests cannot jointly overshoot (test COST-01). A crash or timeout mid-call charges the full reservation."
                tradeoff="Money is held that will not be spent, until settlement returns it."
                source="BUDGET.md · services/core/adl/budget.py"
              />
              <Decision
                decision="Bound OpenRouter's cost from bytes, not tokens."
                alternatives="Estimate tokens."
                why="There is no keyless token counter, and a token is never shorter than a byte."
                tradeoff="The bound runs about 3 to 4 times the real input cost. The excess is released at settlement."
                source="BUDGET.md, OpenRouter bound"
              />
              <Decision
                decision="Two ledgers, and no provider-side fallbacks."
                alternatives="One budget for tests and for life; let the router fall back to another model."
                why="An experiment can never draw on the being's monthly budget, and at most one experiment gate is open. A fallback would bill at its own rate."
                tradeoff="Every test needs an explicit authorisation. Fallbacks have to be explicit and reserved per attempt."
                source="BUDGET.md · ARCHITECTURE.md, decisions"
              />
              <Decision
                decision="Raw SQL, not an ORM."
                alternatives="An ORM."
                why="Explicit row locks for budget reservations, leases and world revisions."
                tradeoff="More SQL to maintain."
                source="ARCHITECTURE.md, decisions"
              />
            </Note>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <div className="border border-rule-strong">
              <Shot k="eon/eon-d05-resources" alt="The observer app's Resources view in a test world: money available against the monthly cap, the reserve, run rate and provider health" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <Fig n="4" className="mt-4">
              Resources view · test world, scripted mind
            </Fig>
          </figure>
        </Wrap>
      </section>

      {/* 04 ENGINES */}
      <section aria-labelledby="ch-engines" className="border-t border-rule py-20 md:py-28">
        <Wrap>
          <div className="max-w-[60rem]">
            <H id="ch-engines" n={4}>
              The first design rebuilt the mind at every waking. The second never lets it go.
            </H>
            <Body>
              Cognition began as a scheduled job to bound cost, so every waking was a new conversation rebuilt from database rows. The stream engine keeps one
              thread that is never discarded, and spending only sets the time between moments. The first engine stays behind a switch as the control.
            </Body>
          </div>
          <div className="mt-12">
            <Engines />
            <Fig n="5" className="mt-4">
              Two engines, one switch
            </Fig>
          </div>
          <div className="max-w-[64ch]">
            <Note title="The reversal, and what test beings did" minutes={3}>
              <Decision
                decision="A continuous stream, led by what happens around the being."
                alternatives="A model call on a fixed timer; showing the being its budget."
                why="Timer-driven agents with nothing happening are a documented recipe for loops, and a visible budget is a reason to think less. A tempo governor sets the gap between moments instead."
                tradeoff="Continuous thought costs about $25 to $50 a month on the cheap model and $340 to $680 on the mid-tier one, so tempo against capability is the main cost decision."
                source="docs/ARCHITECTURE_PROPOSAL_2026-11-27.md · ARCHITECTURE.md, Two engines"
              />
              <p>
                <strong>What test beings did.</strong> Paid runs, disposable beings only, each with a protocol committed before the first call. Asked, Haiku
                did all 7 tasks; left alone, it built small things, then settled into restating its next step. 0 of 50 fresh instances opened anything on a
                discovery page. In long trials Haiku lives stayed active as different individuals, Sonnet lives became contented sleepers, and Opus did real
                inquiry at about 50 times the cost per moment. No life wrote a program in 1,565 moments.
              </p>
              <p>
                <strong>Bugs only live runs found.</strong> A fatigue model that told a being it was tired after sleeping for days; lost wake-ups when a
                decision landed mid-cycle; a provider circuit stored in simulated time; the 100 KB request limit. One run per condition says nothing: five
                identical baseline runs ranged from 4 to 16 active wakings.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 05 THE WORLD: full bleed. */}
      <section aria-labelledby="ch-world" className="border-t border-rule">
        <figure>
          <div className="relative overflow-hidden bg-plate" style={{ aspectRatio: "1440 / 760" }}>
            <Loop
              src="eon/eon-nature-cinematic-loop"
              label="A cinematic camera circles a test being in a winter-day natural world with trees, a pond and reeds"
              className="absolute inset-y-0 end-0 h-full w-[117%] max-w-none object-cover"
            />
          </div>
          <Wrap>
            <Fig n="6" className="mt-4">
              Natural world · the app&apos;s QA mock, serving a world exported from the core · a test being
            </Fig>
          </Wrap>
        </figure>
        <Wrap className="grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <H id="ch-world" n={5}>
              The world goes on whether the being thinks or not.
            </H>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Body>
              The sky follows the instant, the weather replays one recorded real year, and plants, water and decay run on their own. The world is
              deterministic, and a test proves it ends the same whether the being thinks or not. The being sees it through a headless renderer, and what is
              visible is counted from rendered pixels.
            </Body>
            <Note title="World, sight and memory" minutes={2}>
              <Decision
                decision="No rigid-body physics."
                alternatives="A physics engine."
                why="A kinematic body on a navigation grid covers walking, doors, placement and travel."
                tradeoff="No pushing, stacking or falling. Support is a measurement, not a force."
                source="ARCHITECTURE.md, decisions"
              />
              <Decision
                decision="Overlap and floating are reported as facts, not refused."
                alternatives="Refuse anything a person would call a mistake."
                why="Physical limits are kept apart from preferences. Only hard limits are refused: outside the world, on the body, editing a moving thing."
                tradeoff="The being can build things a person would call mistakes."
                source="PRODUCT_SPEC.md, principles for making things"
              />
              <Decision
                decision="Designs live outside the world until built."
                alternatives="Draft in place."
                why="A preview can never be mistaken for the world; every preview is stored as not depicting it."
                tradeoff="Drafts are not visible in the 3D view."
                source="ARCHITECTURE.md, designs"
              />
              <Decision
                decision="The being's eyes run the observer's own scene code, in headless Chromium."
                alternatives="A native renderer."
                why="The being sees the same three.js scene and materials the owner sees."
                tradeoff="Heavier than a native renderer."
                source="ARCHITECTURE.md, sight and survey views"
              />
              <Decision
                decision="Memory is the being's own words."
                alternatives="Platform-written summaries and lessons."
                why="The platform records facts; the being writes the lessons. The stream engine keeps an append-only log, accounts the being writes of past stretches, notes, and recall by wording, meaning or place."
                tradeoff="Local hashing embeddings are free, deterministic and bilingual, but lexical."
                source="PRODUCT_SPEC.md · ARCHITECTURE.md, decisions"
              />
              <p>
                The observer can look, never steer: no API route moves the body, edits things in the world or sets its camera, and a test asserts that against
                the API schema.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      <Stage
        title="Watch a scripted day."
        intro="Step through a test being's day on the scripted mind."
      >
        <ObserverReplay />
      </Stage>

      {/* The registry evidence is chapter 2's headline; keep only what adds a fact. */}
      <Evidence p={{ ...p, evidence: p.evidence.filter((e) => !e.claim.startsWith("Every action the being can take")) }} />
    </World>
  );
}
