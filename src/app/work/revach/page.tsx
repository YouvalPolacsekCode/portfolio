import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen } from "@/components/media/Media";
import Link from "next/link";
import { Wrap, Caption, Status } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { PurchaseSim } from "@/components/demos/revach/PurchaseSim";
import { PrivacyLens } from "@/components/demos/revach/PrivacyLens";
import { bySlug } from "@/lib/work";

const p = bySlug("revach");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const WRONG = [
  {
    app: "Counts the card settlement as a second expense, and the transfer to the joint account as a third.",
    fix: "Settlements and internal transfers are matched and left out of spending. They still count as cash.",
  },
  {
    app: "Treats a ₪6,000 purchase in 12 installments as twelve ₪500 expenses.",
    fix: "₪6,000 of spending once, on the day you buy. ₪500 of cash on each settlement date.",
  },
  {
    app: "Shows one balance for the household, so a healthy personal account hides a short joint one.",
    fix: "Every account is forecast on its own. The tightest one sets the answer.",
  },
  {
    app: "Assumes both partners can see everything.",
    fix: "Personal accounts are private by default, and the server enforces it.",
  },
];

const PIPELINE = [
  "Your own decisions",
  "Provider duplicates",
  "Same purchase from two feeds",
  "Card settlements",
  "Transfers",
  "Refunds",
  "Recurring payments",
  "Income",
  "Expenses",
];

const GALLERY: { k: string; alt: string; cap: string }[] = [
  { k: "revach/revach-m08b-insights-categories", alt: "Revach insights: spending by category donut, in Hebrew", cap: "Insights by category" },
  { k: "revach/revach-m09b-activity-list", alt: "Revach activity: classified transactions with card and account masks", cap: "Every row classified" },
  { k: "revach/revach-m07-plan-goals", alt: "Revach planner: savings goals with priority and required monthly amounts", cap: "Goals by priority" },
  { k: "revach/revach-m11-whole-picture", alt: "Revach whole picture: net worth marked incomplete because a source is missing", cap: "Net worth, marked incomplete" },
  { k: "revach/revach-m12-home-en-electric", alt: "Revach home in English with the Electric Blue skin", cap: "English, Electric Blue skin" },
  { k: "revach/revach-m13-insights-en-electric", alt: "Revach insights in English: spending, income, net cash flow and savings rate", cap: "Same ledger, in English" },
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
                k="revach/revach-m02-home-safe-to-spend"
                alt="Revach home in Hebrew: safe to spend ₪1,959 until 1 December, with a tight-month warning"
                sizes="(min-width:1024px) 22vw, 45vw"
                className="translate-y-px"
              />
              <Phone
                k="revach/revach-m05-purchase-dont-buy"
                alt="Revach purchase check in Hebrew: a ₪2,500 laptop gets the verdict Don't buy"
                sizes="(min-width:1024px) 22vw, 45vw"
                className="mb-10 translate-y-px sm:mb-16"
              />
            </div>
            <Caption>Synthetic demo household. Avi and Noa are invented; every figure is fictional.</Caption>
          </figure>
        }
      />

      {/* 1. The problem */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="wrong-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="wrong-h" className="t-h2 max-w-[20ch] lg:col-span-6">
              Four ways a budgeting app gets an Israeli household wrong.
            </h2>
            <p className="prose-cat lg:col-span-5 lg:col-start-8">
              Two adults, personal and joint accounts, several cards that settle once a month, rent and kindergarten paid by
              check, the joint account funded 50/50. Most apps flatten that into one list of expenses and one balance. The
              answers they give are confidently wrong.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {WRONG.map((w, i) => (
              <Reveal as="li" key={w.app} delay={i * 0.04} className="flex flex-col bg-paper p-5 md:p-6">
                <span className="num text-[2.2rem] leading-none font-[520] tracking-[-0.03em] text-accent-ink">{i + 1}</span>
                <p className="mt-5 mb-6 text-ink-2">{w.app}</p>
                <p className="mt-auto border-t border-rule pt-4 font-[540] text-ink">{w.fix}</p>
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
            <Phone
              k="revach/revach-m04-home-goals-budget"
              alt="Revach home, further down: goals in motion and spending against the monthly plan"
              sizes="(min-width:1024px) 22vw, 45vw"
            />
            <figure className="mt-16">
              <Phone k="revach/revach-m03-home-figures" alt="Revach home tiles: bank, card charges due, essentials due in 35 days, income, spending" sizes="(min-width:1024px) 22vw, 45vw" />
              <Caption>Card charges due and essentials for the next 35 days, before anything is called spare.</Caption>
            </figure>
          </div>
        }
      >
        <p>
          The number on the home screen is worked out per account over a <strong>45-day, day-by-day forecast</strong>: the
          lowest projected balance, minus that account&apos;s safety buffer, capped by what is left in the discretionary
          budgets.
        </p>
        <p>
          In the demo household that is <strong>₪1,959</strong>: ₪1,512 of Avi&apos;s own budget plus only ₪447 of room in
          the joint account, which dips close to its buffer after January&apos;s rent. A single household balance would have
          said ₪35,620.
        </p>
        <p>
          When a bank feed is stale, the answer is &quot;can&apos;t be calculated reliably yet&quot;, not a guess. A rent
          change that is expected but not yet known stays unknown in the plan. It is never filled in.
        </p>
      </Chapter>

      <DemoStage
        title="Can we buy it?"
        intro={
          <>
            A port of Revach&apos;s purchase rules, running on the demo household. Change the amount, who pays, card or
            transfer, and the installments. The purchase becomes cash events on real settlement dates, and the verdict
            follows the same order of checks as the product: the safety buffer first, then the budgets.
          </>
        }
      >
        <PurchaseSim />
        <p className="t-spec mt-4 max-w-[90ch] text-ink-3">
          Simplified: two checking accounts, one forecast window, no category or essential flag. The product also logs
          &quot;buy anyway&quot; with a reason, and pauses nonessential purchases during a No Money Month.
        </p>
      </DemoStage>

      {/* 3. Privacy */}
      <Chapter title="Two people, one ledger, and privacy enforced on the server." aside={<PrivacyLens />}>
        <p>
          Personal accounts are private by default. A partner can disclose at three levels: <strong>totals</strong>,
          category details or all details. Disclosure is revocable and logged.
        </p>
        <p>
          The lens is applied on the server to every response: dashboards, transaction details, CSV export, AI tool results,
          notifications and warnings. Hiding things in the interface would only be a costume.
        </p>
        <p>
          The subtle case is the household number. It includes a partner&apos;s money only if they share totals, because
          otherwise their private balance could be worked out by subtracting what you can see.
        </p>
      </Chapter>

      {/* 4. Engine */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="engine-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="engine-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Accounting that gives the same answer twice.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                Money is integer agorot everywhere. Under the API sits a pure engine, <strong>3,655 lines in 9 files</strong>,
                where the same inputs always give the same outputs. It is tested with property-based tests and a 13-scenario
                correctness matrix that passes in full.
              </p>
            </div>
          </Reveal>

          {/* Layers */}
          <figure className="mt-12">
            <ol className="grid gap-px border border-rule-strong bg-rule-strong md:grid-cols-[1fr_1fr_1fr_2.2fr]">
              {[
                ["route()", "Session to viewer, zod validation, same-origin check, uniform errors"],
                ["Services", "Load the household, call the engine, shape the response"],
                ["ACL lens", "Cuts every response to what this viewer may see"],
              ].map(([t, d]) => (
                <li key={t} className="bg-paper p-5">
                  <p className="font-mono text-[0.95rem] font-[500]">{t}</p>
                  <p className="mt-2 text-[0.9rem] leading-snug text-ink-2">{d}</p>
                </li>
              ))}
              <li className="bg-paper p-5">
                <p className="font-mono text-[0.95rem] font-[500]">Pure engine</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.9rem]">
                  {["reconcile", "forecast"].map((s) => (
                    <span key={s} className="flex items-center gap-2">
                      <span className="border border-accent bg-accent-wash px-2 py-1 font-mono text-[0.82rem]">{s}</span>
                      <span aria-hidden className="text-ink-3">
                        →
                      </span>
                    </span>
                  ))}
                  <span className="flex flex-wrap gap-1.5">
                    {["decisions", "goals", "No Money Month", "analytics"].map((s) => (
                      <span key={s} className="border border-rule-strong px-2 py-1 font-mono text-[0.82rem]">
                        {s}
                      </span>
                    ))}
                  </span>
                </div>
              </li>
            </ol>
            <Caption>Request path, in order. The engine never sees a request, only data the lens has already allowed.</Caption>
          </figure>

          {/* Reconciliation order */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="t-h3 max-w-[22ch]">Nine reconciliation steps, always in this order.</h3>
              <p className="mt-4 max-w-[44ch] text-ink-2">
                Card settlements are scored by description, day, card-side credit and whether the cycle totals match.
                Medium-confidence matches wait in a review queue and stay out of totals. Nothing is merged silently, a rejected
                pair is never suggested again, and your overrides live in their own tables so a re-sync can never undo them.
              </p>
            </div>
            <ol className="grid grid-cols-1 gap-px self-start border border-rule bg-rule sm:grid-cols-3 lg:col-span-8">
              {PIPELINE.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3 bg-paper px-4 py-3.5">
                  <span className="num font-mono text-[0.8rem] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[0.95rem]">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Two ledgers */}
          <figure className="mt-16">
            <Screen
              k="revach/revach-d02-insights"
              alt="Revach insights on desktop, in Hebrew: six months of income, spending and net cash flow from the demo household"
              sizes="(min-width:1440px) 1300px, 100vw"
            />
            <Caption>
              Spending and cash flow come from the same rows. A card settlement is not spending, but it is cash leaving the
              bank. Synthetic demo data.
            </Caption>
          </figure>
        </Wrap>
      </section>

      {/* 5. AI and the connector */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="ai-h">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <figure className="order-2 lg:order-1 lg:col-span-4">
            <Phone
              k="revach/revach-m10-ask-purchase"
              alt="Revach's Ask AI screen answering a purchase question deterministically, stating the AI is not configured"
              sizes="(min-width:1024px) 22vw, 70vw"
            />
            <Caption>Without an API key, common questions are still answered from the engine, and the screen says so.</Caption>
          </figure>
          <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2 id="ai-h" className="t-h2 max-w-[20ch]">
                An advisor that quotes the ledger and does no arithmetic.
              </h2>
              <div className="prose-cat mt-6">
                <p>
                  The assistant is a Claude tool-use agent with <strong>14 read tools and 3 propose-only tools</strong>. It is
                  told to quote the numbers the tools return and never compute money itself. A proposal only creates a change
                  that a person confirms in the app.
                </p>
                <p>
                  Bank text reaches it tagged as untrusted, as a guard against prompt injection hidden in a merchant name. Spend
                  is capped per member per month, and each member&apos;s conversations are private to them.
                </p>
              </div>
            </Reveal>
            <dl className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2">
              {[
                ["Bank connection", "Only allow-listed read calls exist. Payments and changes are impossible by construction."],
                ["Credentials", "One set per partner, encrypted with AES-256-GCM. One partner's token never fetches the other's data."],
                ["Sync", "The first sync backfills 24 months, later ones re-fetch a 10-day overlap. Upserts are idempotent."],
                ["Paid refresh", "Only on an explicit request with a cost confirmation, at most once every 6 hours."],
              ].map(([k, v]) => (
                <div key={k} className="bg-paper p-5">
                  <dt className="font-[540]">{k}</dt>
                  <dd className="mt-2 text-[0.95rem] leading-snug text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[60ch] text-ink-2">
              A read-only agent API lets my own assistant, <Link className="link" href="/work/jeff/">Jeff</Link>, ask the same
              questions. Its token is stored as a hash, bound to one member, and goes through the same lens.
            </p>
          </div>
        </Wrap>
      </section>

      {/* 6. Gallery */}
      <section className="border-t border-rule bg-night py-16 text-night-ink md:py-24" aria-labelledby="gal-h">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="gal-h" className="t-h2 max-w-[22ch]">
              Hebrew first, right to left, on a phone.
            </h2>
            <p className="max-w-[46ch] text-night-ink/70">
              Hebrew and English, two skins, tested at desktop and phone sizes without overflow. Installed as a PWA with
              passkeys and push notifications.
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
        <Wrap>
          <p className="t-spec mt-4 text-night-ink/60">All screens show the synthetic demo household.</p>
        </Wrap>
      </section>

      {/* Status */}
      <section className="border-t border-rule py-12" aria-label="Status">
        <Wrap className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <Status label="In daily use" live />
          </div>
          <p className="max-w-[70ch] text-[1.05rem] text-ink md:col-span-9">
            A personal project, built for my own household and in daily use. It runs as one Fly.io app on a single 512 MB
            machine, with a public demo login. It is not client work and not a commercial product. 68 commits over one week
            in November 2026.
          </p>
        </Wrap>
      </section>

      <Proof
        p={p}
        note="Tests run with npx vitest run against embedded Postgres. Plus 17 Playwright end-to-end tests at desktop 1440 and phone 375. Counted 2026-11-29."
      />
    </CaseRoot>
  );
}
