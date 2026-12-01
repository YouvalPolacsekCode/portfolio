import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { World, Lockup, Claim, Skim, Claim2, Note, Decision, Evidence, Stage, PlateMorph } from "@/components/case/kit";
import { Wrap, Caption } from "@/components/site/Bits";
import { Phone, Screen } from "@/components/media/Media";
import { Badged } from "@/components/demos/keel/Badged";
import { SplitTerminal } from "@/components/demos/keel/SplitTerminal";
import { StressTest } from "@/components/demos/keel/StressTest";
import { bySlug } from "@/lib/work";
import { Registry, Connector, Lanes } from "./figures";

const p = bySlug("keel");
/** The shared Phone draws its bezel in ink, which is near-white in this world; keep the hardware dark. */
const BEZEL = { "--ink": "#050B0A" } as CSSProperties;
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

export default function Page() {
  return (
    <World
      p={p}
      ledger={
        <>
          A personal project for my own brokerage account, behind a login. There is no public demo; every figure on this page is synthetic.
          Not investment advice.
        </>
      }
    >
      {/* Hero: split terminal. Portfolio on the left, the assistant on the right. */}
      <section aria-label="Keel">
        <Wrap className="pt-10 pb-16 md:pt-12 md:pb-24">
          <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
            <Lockup p={p} size="lg" className="lg:col-span-5" />
            <Claim p={p} className="lg:col-span-6 lg:col-start-7" />
          </div>
          <PlateMorph p={p} className="mt-10">
            <SplitTerminal />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. No trading */}
      <section aria-labelledby="ch1" className="py-16 md:py-24">
        <Wrap className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="t-label text-ink-3">01</p>
            <Claim2 className="mt-3">
              <span id="ch1">Read-only is a property of the code, not a promise in a prompt.</span>
            </Claim2>
            <p className="prose-cat mt-5">
              The assistant has 27 tools and none can trade. The five that write touch only Keel&apos;s own watchlist, alerts and thesis,
              and each one only creates a card for a person to approve.
            </p>
            <Note minutes={2}>
              <Decision
                decision="No trading tool can exist. AI writes become approval cards."
                alternatives="A careful trading tool behind a confirmation. A design note for one exists; nothing of it is built."
                why="How well the real model resists prompt injection is not measured, so the guarantee has to be structural: a tool that doesn't exist can't be talked into running."
                tradeoff="Every change the AI proposes costs a tap, and proposals expire after seven days."
                source="tests/integration/agent.test.ts · src/server/ai/actions.ts · docs/testing.md"
              />
              <p className="t-label mt-6 text-ink-3">Challenge solved</p>
              <p className="mt-3">
                For a scheduled sync through the broker&apos;s own AI connector, a check after the fact could not stop a tool call that had
                already run. It became a pinned allowlist that blocks before execution, fails closed and tests itself before each run.
              </p>
            </Note>
          </div>
          <Registry className="min-w-0 lg:col-span-7" />
        </Wrap>
      </section>

      {/* 2. Connector */}
      <section aria-labelledby="ch2" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="t-label text-ink-3">02</p>
              <Claim2 className="mt-3">
                <span id="ch2">The broker password never leaves the house.</span>
              </Claim2>
            </div>
            <p className="prose-cat self-end lg:col-span-5 lg:col-start-8">
              A small connector on a home machine reads the account with the owner&apos;s own session and pushes signed snapshots out.
              The server never connects in.
            </p>
          </div>
          <Connector className="mt-12" />
          <div className="max-w-[64ch]">
            <Note minutes={3}>
              <Decision
                decision="Push from home, not scrape from the cloud."
                alternatives="Run the browser automation in the cloud, next to the app."
                why="That would put the broker password on rented machines and make every login come from a datacentre address. The wire contract also lets an official source replace the connector later without schema changes."
                tradeoff="Data is only as fresh as the home machine. When it is off, the app shows the last snapshot and its age."
                source="docs/architecture-decisions.md (ADR-2, ADR-3) · src/server/services/connector-auth.ts"
              />
              <p className="t-label mt-6 text-ink-3">Challenges solved</p>
              <ul className="mt-3 grid gap-3">
                <li>
                  An unrelated project pruned the shared browser cache and every sync failed for five days. The connector now keeps its own
                  browser in its own folder.
                </li>
                <li>
                  The real site differed from the upstream code it started from: account data from another host, status as codes, extra
                  columns, and a buying power that includes credit. Cells are now read by header, and cash is never taken from buying power.
                </li>
              </ul>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 3. Provenance */}
      <section aria-labelledby="ch3" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="t-label text-ink-3">03</p>
            <Claim2 className="mt-3">
              <span id="ch3">Every number says where it came from, or why it can&apos;t be computed.</span>
            </Claim2>
            <p className="prose-cat mt-5">
              The maths is plain decimal code with no I/O. Each price shows its source and age. A sale with no recorded purchase is shown as
              uncovered, and a metric without enough history comes back empty, with the reason.
            </p>
            <Note minutes={3}>
              <Decision
                decision="A pure decimal domain layer. FIFO reports uncovered sells instead of inventing lots."
                alternatives="Match unknown sells against a made-up lot, so every position always shows a number."
                why="The broker's feed doesn't include full history, so the ledger is often incomplete. Showing that is safer than a precise, wrong profit."
                tradeoff="Some positions say incomplete history instead of a figure. Charts are rebuilt only when units on record equal units held."
                source="src/domain/accounting/fifo.ts · tests/unit/fifo.test.ts · ADR-9"
              />
              <Decision
                decision="Fixed rules decide what reaches the model, and fixed guardrails grade what comes back."
                alternatives="Let the model rank the news and grade its own confidence."
                why="Cost control, reproducibility, and a model can't inflate its own evidence. Citations not in the server's evidence pack are dropped; high confidence needs six facts from three sources."
                tradeoff="Rules miss nuance. News alerts had to be tightened, and headline patterns first missed inflected words."
                source="src/domain/research/importance.ts · src/domain/recommendation/guardrails.ts · src/server/ai/usage.ts"
              />
              <p className="t-label mt-6 text-ink-3">Challenges solved</p>
              <p className="mt-3">
                The first test pass caught historical snapshots priced at today&apos;s exchange rate, which hid the currency effect, and a
                Sharpe ratio computed from a series with no variance. A security review caught guardrails that trusted the model&apos;s own
                citation labels; the kind and source now come from the server.
              </p>
            </Note>
          </div>
          <figure className="min-w-0 lg:col-span-8">
            <Badged label="Synthetic prices on real tickers">
              <Screen
                k="keel/keel-v2-d-ticker-nvda"
                alt="Keel ticker page on desktop: a synthetic NVDA chart, the position, and fundamentals with a source under each value"
                sizes="(min-width:1024px) 60vw, 100vw"
              />
            </Badged>
            <Caption>The ticker page: chart, position and fundamentals, each with its source. Demo mode.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 4. Demo and live */}
      <section aria-labelledby="ch4" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="t-label text-ink-3">04</p>
              <Claim2 className="mt-3">
                <span id="ch4">The demo runs the real pipeline and can never mix with real money.</span>
              </Claim2>
              <p className="prose-cat mt-5">
                Demo mode feeds a scripted broker through the same sync and accounting code, so the tests exercise what handles real data.
                Every row is marked, and each mode refuses the other&apos;s data.
              </p>
              <Lanes className="mt-10" />
              <Note minutes={1}>
                <Decision
                  decision="One pipeline, partitioned by mode."
                  alternatives="A separate mock interface or a fixture-only demo."
                  why="A mock would prove nothing about the real pipeline. This way the public screens and the browser tests run the code that handles money."
                  tradeoff="Demo data has to satisfy the full wire contract, and every screen has to label synthetic data."
                  source="src/domain/sync/reconcile.ts · src/server/services/accounts.ts · src/server/env.ts"
                />
              </Note>
            </div>
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-4 lg:col-start-9">
              <Badged label="Synthetic">
                <div style={BEZEL}>
                  <Phone
                    k="keel/keel-v2-m-portfolio-dark"
                    alt="Keel portfolio on a phone, dark theme, synthetic demo data"
                    sizes="(min-width:1024px) 15vw, 45vw"
                  />
                </div>
              </Badged>
              <Badged label="Synthetic" className="mt-12">
                <div style={BEZEL}>
                  <Phone
                    k="keel/keel-v2-m-ticker-nvda-dark"
                    alt="Keel ticker page on a phone, dark theme: a synthetic NVDA price, chart and position"
                    sizes="(min-width:1024px) 15vw, 45vw"
                  />
                </div>
              </Badged>
            </div>
          </div>
        </Wrap>
      </section>

      <Stage
        title="Crash the market. Watch the book."
        intro="Drag either slider. The book is shown in shekels, at today's 3.45 per dollar, so the currency moves it too. Nothing is sent to a broker."
      >
        <StressTest />
      </Stage>

      <Evidence p={p} />
    </World>
  );
}
