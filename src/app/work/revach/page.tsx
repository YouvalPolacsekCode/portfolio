import type { Metadata } from "next";
import Link from "next/link";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { PurchaseSim } from "@/components/demos/revach/PurchaseSim";
import { PrivacyLens } from "@/components/demos/revach/PrivacyLens";
import { bySlug } from "@/lib/work";

const p = bySlug("revach");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const WRONG = [
  ["Card settlements counted as a second expense.", "Settlements and transfers are matched, and stay out of spending."],
  ["₪6,000 in 12 installments shown as twelve ₪500 expenses.", "₪6,000 of spending once. ₪500 of cash on each settlement date."],
  ["One household balance hides a short joint account.", "Every account is forecast on its own. The tightest one decides."],
  ["Both partners see everything.", "Personal accounts are private, enforced on the server."],
];

const PIPELINE = [
  "Your own decisions",
  "Provider duplicates",
  "Same purchase, two feeds",
  "Card settlements",
  "Transfers",
  "Refunds",
  "Recurring payments",
  "Income",
  "Expenses",
];

const GALLERY: { k: string; alt: string; cap: string }[] = [
  { k: "revach/revach-en-m07-insights", alt: "Revach insights: six months of spending, income, net cash flow and savings rate", cap: "Insights" },
  { k: "revach/revach-en-m08b-activity-list", alt: "Revach activity: classified transactions with account and card masks", cap: "Every row classified" },
  { k: "revach/revach-en-m06-plan", alt: "Revach planner: savings goals with priority and the monthly amount each needs", cap: "Goals by priority" },
  { k: "revach/revach-en-m05-purchase-buy", alt: "Revach purchase check: ₪320 running shoes get the verdict Buy", cap: "₪320: Buy" },
  { k: "revach/revach-en-m11-partner-view", alt: "Revach partner's view: a preview of exactly what the partner can see", cap: "What your partner sees" },
  { k: "revach/revach-en-m10-whole-picture", alt: "Revach whole picture: net worth marked partial because some sources are private", cap: "Net worth, marked partial" },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <div className="grid grid-cols-2 items-end gap-4 bg-night px-5 pt-8 pb-0 sm:gap-8 sm:px-10 sm:pt-12">
              <Phone
                k="revach/revach-en-m01-home"
                alt="Revach home: ₪1,959 safe to spend until 1 December, with a warning that the joint account is close to its buffer"
                sizes="(min-width:1024px) 22vw, 45vw"
                className="translate-y-px"
              />
              <Phone
                k="revach/revach-en-m04-purchase-dont-buy"
                alt="Revach purchase check: a ₪2,500 laptop gets the verdict Don't buy"
                sizes="(min-width:1024px) 22vw, 45vw"
                className="mb-10 translate-y-px sm:mb-16"
              />
            </div>
            <Caption>Synthetic demo household. Every name and figure is fictional.</Caption>
          </figure>
        }
      />

      {/* 1. The problem */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="wrong-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="wrong-h" className="t-h2 max-w-[20ch] lg:col-span-6">
              Where budgeting apps get a household wrong.
            </h2>
            <p className="prose-cat lg:col-span-5 lg:col-start-8">
              Two adults, personal and joint accounts, cards that settle once a month. Most apps flatten it into one list and
              one balance, and answer with confidence.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {WRONG.map(([app, fix], i) => (
              <Reveal as="li" key={app} delay={i * 0.04} className="flex flex-col bg-paper p-5 md:p-6">
                <span className="num text-[2.2rem] leading-none font-[520] tracking-[-0.03em] text-accent-ink">{i + 1}</span>
                <p className="mt-5 mb-6 text-ink-2">{app}</p>
                <p className="mt-auto border-t border-rule pt-4 font-[540] text-ink">{fix}</p>
              </Reveal>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* 2. Safe to spend */}
      <Chapter
        title="Safe to spend is a forecast, not a balance."
        aside={
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
            <Phone k="revach/revach-en-m02-home-figures" alt="Revach home tiles: in the bank, card charges ahead, essentials due, spendable" sizes="(min-width:1024px) 22vw, 45vw" />
            <Phone
              k="revach/revach-en-m03-home-plan"
              alt="Revach home: spending against the monthly plan and recent activity"
              sizes="(min-width:1024px) 22vw, 45vw"
              className="mt-16"
            />
          </div>
        }
      >
        <p>
          Each account gets a <strong>45-day, day-by-day forecast</strong>. The answer is its lowest point, minus a safety
          buffer, capped by what is left in the budgets.
        </p>
        <p>
          In the demo that is <strong>₪1,959</strong>, not the ₪35,620 in the bank. When a feed is stale, it says so instead of
          guessing.
        </p>
      </Chapter>

      <DemoStage title="Can we buy it?" intro="Slide the price. The verdict and the cash line follow Revach's own rules.">
        <PurchaseSim />
      </DemoStage>

      {/* 3. Privacy */}
      <Chapter title="Two people, one ledger, privacy on the server." aside={<PrivacyLens />}>
        <p>
          Personal accounts are private by default. A partner can share totals, categories or everything, and take it back.
        </p>
        <p>
          The server applies this to every response, including exports and AI answers. The household number leaves out
          private money, so nobody can work it out by subtraction.
        </p>
      </Chapter>

      {/* 4. Engine */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="engine-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="engine-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Accounting that gives the same answer twice.
            </h2>
            <p className="prose-cat lg:col-span-6 lg:col-start-7">
              Money is integer agorot. A pure engine of <strong>3,655 lines</strong> reconciles every feed in nine fixed steps.
              Unsure matches wait for review and never count until confirmed.
            </p>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-9">
            {PIPELINE.map((s, i) => (
              <li key={s} className="flex items-baseline gap-3 bg-paper px-4 py-3.5 lg:flex-col lg:gap-2">
                <span className="num font-mono text-[0.8rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.95rem] leading-snug">{s}</span>
              </li>
            ))}
          </ol>
          <figure className="mt-12">
            <Screen
              k="revach/revach-en-d02-insights"
              alt="Revach insights on desktop: six months of spending, income and net cash flow for the demo household"
              sizes="(min-width:1440px) 1300px, 100vw"
            />
            <Caption>Spending and cash flow from the same rows. Synthetic demo data.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 5. AI */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="ai-h">
        <Wrap className="grid items-center gap-12 lg:grid-cols-12">
          <figure className="order-2 mx-auto w-full max-w-[320px] lg:order-1 lg:col-span-4 lg:max-w-none">
            <Phone k="revach/revach-en-m09-ask" alt="Revach Ask AI answering a purchase question from the engine, with its source" sizes="(min-width:1024px) 22vw, 70vw" />
            <Caption>No API key: answered by the engine, and it says so.</Caption>
          </figure>
          <Reveal className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
            <h2 id="ai-h" className="t-h2 max-w-[20ch]">
              An advisor that quotes the ledger and does no arithmetic.
            </h2>
            <div className="prose-cat mt-6">
              <p>
                A Claude tool-use agent with <strong>14 read tools and 3 propose-only tools</strong>. It quotes what the tools
                return, and a proposal waits for a person to confirm it.
              </p>
              <p>
                Bank text is tagged as untrusted. My assistant, <Link className="link" href="/work/jeff/">Jeff</Link>, asks
                through the same privacy lens.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </section>

      {/* 6. Gallery */}
      <section className="border-t border-rule bg-night py-16 text-night-ink md:py-24" aria-labelledby="gal-h">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="gal-h" className="t-h2 max-w-[22ch]">
              English and Hebrew, on a phone.
            </h2>
            <p className="max-w-[40ch] text-night-ink/70">
              Both languages, left to right and right to left, in two skins. Installed as a PWA with passkeys.
            </p>
          </div>
        </Wrap>
        <div className="scroll-x mt-12 lg:mx-auto lg:max-w-[1440px]">
          <ul className="flex w-max gap-6 px-[clamp(20px,4vw,64px)] pb-4 md:gap-8 lg:grid lg:w-full lg:grid-cols-6 lg:gap-6">
            {GALLERY.map((g) => (
              <li key={g.k} className="w-[200px] shrink-0 md:w-[230px] lg:w-auto">
                <Phone k={g.k} alt={g.alt} sizes="230px" />
                <p className="t-spec mt-3 text-night-ink/70">{g.cap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Proof
        p={p}
        note="A personal project, built for my own household. Tests run with npx vitest run against embedded Postgres. Counted 2026-11-29."
      />
    </CaseRoot>
  );
}
