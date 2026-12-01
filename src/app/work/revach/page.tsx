import type { Metadata } from "next";
import Link from "next/link";
import { World, Lockup, Claim, Skim, Claim2, Note, Decision, Evidence, Stage, PlateMorph } from "@/components/case/kit";
import { Wrap, Caption } from "@/components/site/Bits";
import { Phone } from "@/components/media/Media";
import type { CSSProperties } from "react";
import { SettleStrip } from "@/components/demos/revach/SettleStrip";
import { PurchaseSim } from "@/components/demos/revach/PurchaseSim";
import { PrivacyLens } from "@/components/demos/revach/PrivacyLens";
import { AMBER } from "@/components/demos/revach/tokens";
import { bySlug } from "@/lib/work";
import { NightWindows, Ledger, TwoLedgers, Pipeline, Manifest } from "./figures";

const p = bySlug("revach");
/** The shared Phone draws its bezel in ink, which is near-white in this world; keep the hardware dark. */
const BEZEL = { "--ink": "#060C1A" } as CSSProperties;
export const metadata: Metadata = {
  title: p.name,
  description: p.line,
  alternates: { canonical: "./" },
};

export default function Page() {
  return (
    <World
      p={p}
      ledger={
        <>
          A personal project, in daily use by my own household. The public demo signs in to a synthetic household; the real one stays behind
          passkeys.
        </>
      }
    >
      {/* Hero: the explorable. One slider, a 45-day strip, safe to spend settles. */}
      <section aria-label="Revach" className="relative overflow-hidden">
        <NightWindows />
        <Wrap className="relative pt-10 pb-16 md:pt-12 md:pb-24">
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
          <PlateMorph p={p} className="mt-10">
            <SettleStrip />
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. Safe to spend */}
      <section aria-labelledby="ch1" className="py-16 md:py-24">
        <Wrap className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="t-label text-ink-3">01</p>
            <Claim2 className="mt-3">
              <span id="ch1">Safe to spend is a forecast, not a balance.</span>
            </Claim2>
            <p className="prose-cat mt-5">
              Every account gets its own day-by-day forecast for 45 days. The answer is the lowest point above its buffer, capped by what is
              left in the budget. A healthy personal account can&apos;t hide a joint account that runs short.
            </p>
            <Ledger className="mt-10" />
            <Note minutes={2}>
              <Decision
                decision="Forecast each account on its own and let the tightest one decide."
                alternatives="One household balance, which is what general budgeting apps show."
                why="The question is whether any account dips below its buffer, and when."
                tradeoff="The number is smaller and more conservative than the money in the bank. Funding that hasn't landed yet is left out until it does."
                source="docs/methodology.md · src/engine/forecast.ts · src/engine/decisions.ts"
              />
              <Decision
                decision="Stale data makes a decision estimated, then insufficient. It never guesses."
                alternatives="Keep answering from the last balance it saw."
                why="A confident answer from a feed that stopped syncing is worse than no answer."
                tradeoff="Some days the app says it doesn't know. A rent change with an unknown amount stays unknown and is never invented."
                source="docs/financy-sync.md · AUDIT.md, matrix row 8"
              />
            </Note>
          </div>
          <figure className="mx-auto w-full max-w-[300px] lg:col-span-3 lg:col-start-10 lg:mt-24">
            <div style={BEZEL}>
              <Phone
                k="revach/revach-en-m02-home-figures"
                alt="Revach home tiles: ₪35,620 in the bank and ₪1,959 spendable, for the demo household"
                sizes="(min-width:1024px) 20vw, 70vw"
              />
            </div>
            <Caption>The same household, in the app.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 2. Two ledgers */}
      <section aria-labelledby="ch2" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="t-label text-ink-3">02</p>
              <Claim2 className="mt-3">
                <span id="ch2">A card purchase is counted once, however many feeds report it.</span>
              </Claim2>
            </div>
            <p className="prose-cat self-end lg:col-span-5 lg:col-start-8">
              The card feed sees the purchase, the bank sees the settlement, and a top-up moves money between our own accounts. Spending and
              cash flow are two readings of the same rows.
            </p>
          </div>
          <TwoLedgers className="mt-12" />
          <Pipeline className="mt-10" />
          <div className="max-w-[64ch]">
            <Note minutes={3}>
              <Decision
                decision="Two ledgers from one source. Card settlements are scored; uncertain matches wait for a person."
                alternatives="Silently merge likely pairs."
                why="A settlement pays for purchases already counted. Counting both doubles card spending. Same amount and same date alone is a coincidence until someone confirms it."
                tradeoff="Some rows need a click, and totals leave them out until then. Rejected pairs are never suggested again."
                source="docs/methodology.md · src/engine/reconcile.ts"
              />
              <Decision
                decision="Re-fetch a 10-day overlap on every sync, and keep user decisions in their own tables."
                alternatives="Fetch incrementally from the last sync time."
                why="Which date the provider filters on is undocumented. Late and modified rows must be caught, and a re-sync must never undo a correction."
                tradeoff="Extra rows on every run. A provider that re-issues ids defeats keying by id, which is exactly what happened next."
                source="src/server/services/sync.ts · docs/assumptions.md"
              />
              <p className="t-label mt-6 text-ink-3">Challenges solved</p>
              <ul className="mt-3 grid gap-3">
                <li>
                  The first review against real data found six faults, among them card spending counted twice, 162 false duplicates from
                  installments, and a payment-app keyword matching inside the Hebrew word for insurance. Each got a regression test and a
                  full re-import.
                </li>
                <li>
                  The provider re-issues a charge&apos;s id when it posts, so pending and posted copies both survived. A pending row with a
                  posted twin within three days is now retired, and its correction moves over.
                </li>
              </ul>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 3. Privacy */}
      <section aria-labelledby="ch3" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
            <p className="t-label text-ink-3">03</p>
            <Claim2 className="mt-3">
              <span id="ch3">Each partner&apos;s private money stays private, on the server.</span>
            </Claim2>
            <p className="prose-cat mt-5">
              Personal accounts are private by default. The server applies the lens to every response, export and AI answer, and the household
              figure leaves a partner out unless they share their totals.
            </p>
            <Subtraction />
            <Note minutes={2}>
              <Decision
                decision="Filter on the server, not in the interface."
                alternatives="Filter in the interface, or show one household total that includes everything."
                why="A review found the subtraction leak shown above."
                tradeoff="Without consent the household figure is smaller and less complete. Hidden ids return the same 404 as missing ones, so even existence isn't leaked."
                source="src/server/acl.ts · docs/privacy-and-auth.md · tests/integration/privacy.test.ts"
              />
              <p className="t-label mt-6 text-ink-3">Challenges solved</p>
              <p className="mt-3">
                An automated security review found five faults, all fixed: one partner could end a household No Money Month alone despite a
                both-partners rule, weaken two-person rules, or apply a pending setting under the other&apos;s name, and consent wasn&apos;t
                bound to the proposal it approved.
              </p>
            </Note>
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <PrivacyLens />
          </div>
        </Wrap>
      </section>

      {/* 4. The advisor */}
      <section aria-labelledby="ch4" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label text-ink-3">04</p>
            <Claim2 className="mt-3">
              <span id="ch4">The advisor quotes the engine. It can&apos;t do the maths or move money.</span>
            </Claim2>
            <p className="prose-cat mt-5">
              All arithmetic is plain code over whole agorot. The AI quotes read tools and can only propose a change that a person confirms.
              My assistant,{" "}
              <Link className="link" href="/work/jeff/">
                Jeff
              </Link>
              , reads through the same lens.
            </p>
            <Manifest className="mt-10" />
            <Note minutes={3}>
              <Decision
                decision="A deterministic money engine."
                alternatives="Let the model reason over raw transactions, or write budgets and goals directly."
                why="Money figures must be reproducible. A model that does arithmetic can be wrong in a way nobody sees."
                tradeoff="The advisor can only answer what the tools expose. Without an API key it still answers common questions from the engine, and says so."
                source="src/server/ai/agent.ts · src/server/ai/tools.ts · tests/integration/ai-offline.test.ts"
              />
              <Decision
                decision="The bank connector is read-only by construction."
                alternatives="Trust the API key's scope."
                why="The key itself can create payments and delete connections, so a bug or an injected prompt could."
                tradeoff="Every new endpoint needs a code change to the allow-list. The paid refresh needs an explicit request, at most once every six hours."
                source="src/server/financy/client.ts · docs/financy-sync.md"
              />
              <p className="t-label mt-6 text-ink-3">Challenges solved</p>
              <ul className="mt-3 grid gap-3">
                <li>
                  Sign-ups were silently refused after any page render, because pages and route handlers got separate copies of the sign-up
                  gate. Found by the browser tests, made process-wide, and covered by an invite test.
                </li>
                <li>
                  The first production boot ran out of memory on 512 MB with Next.js and embedded Postgres in one machine. It now runs on 1
                  GB with 512 MB of swap.
                </li>
              </ul>
            </Note>
          </div>
          <figure className="mx-auto w-full max-w-[300px] lg:col-span-3 lg:col-start-10">
            <div style={BEZEL}>
              <Phone
                k="revach/revach-en-m09-ask"
                alt="Revach Ask AI with no API key: a deterministic purchase check answers Don't buy and cites its source"
                sizes="(min-width:1024px) 20vw, 70vw"
              />
            </div>
            <Caption>No API key on the demo: the engine answers, and says so.</Caption>
          </figure>
        </Wrap>
      </section>

      <Stage
        title="Can we buy it?"
        intro="Slide the price. The verdict and the cash line follow Revach's rules, on the demo household."
      >
        <PurchaseSim />
      </Stage>

      <Evidence p={p} />
    </World>
  );
}

/** The subtraction leak, written out. Figures from the demo lens. */
function Subtraction() {
  const cell = "font-guest text-[1.35rem] leading-none text-ink";
  return (
    <figure className="mt-8 border-y border-rule py-5">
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
      </p>
      <Caption>
        If the household total always included Noa, Avi could work out her private room. So it includes her only when she shares.
      </Caption>
    </figure>
  );
}
