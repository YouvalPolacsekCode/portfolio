import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Badged } from "@/components/demos/keel/Badged";
import { StressTest } from "@/components/demos/keel/StressTest";
import { bySlug } from "@/lib/work";

const p = bySlug("keel");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const NEEDS = [
  ["Accounting that holds up", "FIFO lots, three return methods, and the dollar's effect in shekels."],
  ["Why did it move?", "Top movers by dollar impact, linked to the news behind them."],
  ["News without the echo", "Five copies of one press release count once."],
  ["An assistant that knows the book", "Answers from the actual positions."],
];

const TOOLS = [
  "get_portfolio_overview",
  "get_holdings",
  "get_position",
  "query_transactions",
  "get_performance",
  "get_risk_metrics",
  "get_allocation",
  "get_sync_status",
  "get_watchlist",
  "get_alerts",
  "get_investment_profile",
  "get_quotes",
  "get_price_history",
  "get_fundamentals",
  "search_instruments",
  "get_macro",
  "get_calendar",
  "get_news_and_events",
  "get_research_history",
  "run_scenario",
  "explain_metric",
  "generate_recommendation",
];
const GATED = ["add_to_watchlist", "update_watchlist_entry", "remove_from_watchlist", "create_alert_rule", "save_investment_thesis"];

const SYNC = ["Wire contract", "Duplicate hash", "Rate floor", "Assess", "One transaction"];

const GALLERY: { k: string; alt: string; cap: string }[] = [
  { k: "keel/keel-v2-m-portfolio", alt: "Keel portfolio on a phone: synthetic total value, day change and a return chart against SPY", cap: "Portfolio" },
  { k: "keel/keel-v2-m-moved", alt: "Keel holdings and what moved it today, on synthetic prices", cap: "What moved it" },
  { k: "keel/keel-v2-m-intel", alt: "Keel intel: a daily briefing, watchlist news and macro, all synthetic", cap: "Daily briefing" },
  { k: "keel/keel-v2-m-scenario-impact", alt: "Keel what-if: estimated impact of a Nasdaq drop on each synthetic position", cap: "What-if" },
  { k: "keel/keel-v2-m-ticker-nvda-dark", alt: "Keel ticker page in the dark theme with a synthetic NVDA price", cap: "Ticker, dark" },
  { k: "keel/keel-v2-m-portfolio-dark", alt: "Keel portfolio in the dark theme with synthetic data", cap: "Portfolio, dark" },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <Badged label="Synthetic prices on real ticker symbols" className="hidden sm:block">
              <Screen k={p.cover} alt={p.coverAlt} priority sizes="(min-width:1024px) 56vw, 100vw" />
            </Badged>
            <Badged label="Synthetic prices" className="mx-auto max-w-[300px] sm:hidden">
              <Phone k="keel/keel-v2-m-portfolio" alt="Keel portfolio on a phone with synthetic demo holdings" sizes="300px" />
            </Badged>
            <Caption>Demo mode: a scripted broker run through the same sync and accounting code as live.</Caption>
          </figure>
        }
      />

      {/* 1. Problem */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="need-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="need-h" className="t-h2 max-w-[20ch] lg:col-span-6">
              A broker with no API, and chatbots that make numbers up.
            </h2>
            <p className="prose-cat lg:col-span-5 lg:col-start-8">
              IBI, an Israeli broker, has no public API, so trackers can&apos;t read it. Generic AI chat has no idea what you
              own.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {NEEDS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.04} className="bg-paper p-5 md:p-6">
                <p className="t-h3">{t}</p>
                <p className="mt-3 text-ink-2">{d}</p>
              </Reveal>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* 2. No trading */}
      <Chapter
        title="Read-only is a property of the code, not a promise."
        aside={
          <figure className="border border-rule-strong bg-paper p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-[540]">The assistant&apos;s 27 tools</p>
              <p className="t-spec text-ink-3">22 read · 5 need approval · 0 trade</p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools that run on their own">
              {TOOLS.map((t) => (
                <li key={t} className="border border-rule-strong px-2 py-1 font-mono text-[0.76rem] text-ink-2">
                  {t}
                </li>
              ))}
            </ul>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools that need approval">
              {GATED.map((t) => (
                <li key={t} className="border border-accent bg-accent-wash px-2 py-1 font-mono text-[0.76rem] text-ink">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-5 border border-dashed border-ink-3 px-3 py-3">
              <p className="font-mono text-[0.85rem] text-ink-3 line-through decoration-ink-3">place_order</p>
              <p className="mt-1 text-[0.9rem] text-ink">Does not exist. A test fails the build if one ever does.</p>
            </div>
          </figure>
        }
      >
        <p>
          The assistant has <strong>27 tools</strong> and none can trade. A test rejects any tool named for orders, trades,
          buys, sells or transfers.
        </p>
        <p>
          Write tools only create an approval card that expires after 7 days. Instructions planted in news text cannot
          trigger an action.
        </p>
      </Chapter>

      {/* 3. Connector */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="conn-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="conn-h" className="t-h2 max-w-[20ch] lg:col-span-5">
              The broker&apos;s password never leaves the house.
            </h2>
            <p className="prose-cat lg:col-span-6 lg:col-start-7">
              A Python connector on a home machine reads the account with Playwright, keeps credentials in the OS keyring and
              pushes signed snapshots out. The server never connects in.
            </p>
          </Reveal>

          <figure className="mt-12">
            <div className="grid gap-px border border-rule-strong bg-rule-strong lg:grid-cols-[1fr_1.1fr_1.6fr]">
              <div className="bg-paper p-5">
                <p className="font-[540]">Home machine</p>
                <p className="mt-3 text-[0.92rem] text-ink-2">Read-only Playwright, keyring, polls for &quot;sync now&quot;</p>
              </div>
              <div className="bg-paper p-5">
                <p className="font-[540]">
                  Signed push <span aria-hidden className="text-ink-3">→</span>
                </p>
                <p className="mt-3 font-mono text-[0.8rem] leading-relaxed break-all text-ink">HMAC-SHA256( ts.nonce.METHOD.path.sha256(body) )</p>
              </div>
              <div className="bg-paper p-5">
                <p className="font-[540]">Keel server</p>
                <ol className="mt-3 flex flex-wrap gap-1.5">
                  {SYNC.map((t, i) => (
                    <li key={t} className="border border-rule-strong bg-raised px-2 py-1 text-[0.85rem]">
                      <span className="num font-mono text-ink-3">{i + 1}</span> {t}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <Caption>A failed or empty read never erases holdings.</Caption>
          </figure>
        </Wrap>
      </section>

      <DemoStage title="Crash the market. Watch the portfolio." intro="Drag either slider. Every position, the total and the shekel split move together.">
        <StressTest />
      </DemoStage>

      {/* 4. Provenance and accounting */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="prov-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="prov-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Every number says where it came from.
            </h2>
            <p className="prose-cat lg:col-span-6 lg:col-start-7">
              Each price shows its source and age, and each metric its formula. A metric without enough history comes back
              empty, with a reason, instead of a guess.
            </p>
          </Reveal>
          <dl className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Money as decimals", "decimal.js everywhere, stored as NUMERIC."],
              ["Honest FIFO", "A sale with no matching purchase is marked uncovered."],
              ["Three return methods", "Time-weighted, money-weighted and Modified Dietz."],
              ["Look-through", "ETF overlap and concentration across funds."],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper p-5">
                <dt className="font-[540]">{k}</dt>
                <dd className="mt-2 text-[0.95rem] leading-snug text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
          <figure className="mt-12">
            <Badged label="Synthetic prices on real ticker symbols">
              <Screen
                k="keel/keel-v2-d-ticker-nvda"
                alt="Keel ticker page on desktop: a synthetic NVDA chart, the position, and fundamentals with a source under each value"
                sizes="(min-width:1440px) 1300px, 100vw"
              />
            </Badged>
            <Caption>The ticker page: chart, position, thesis, and fundamentals with their sources.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 5. Light, dark, phone */}
      <section className="border-t border-rule bg-night py-16 text-night-ink md:py-24" aria-labelledby="gal-h">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="gal-h" className="t-h2 max-w-[22ch]">
              A terminal that fits in a pocket.
            </h2>
            <p className="max-w-[40ch] text-night-ink/70">Light and dark, desktop and phone. Push alerts never show amounts.</p>
          </div>
          <figure className="mt-12">
            <Badged label="Synthetic prices">
              <Screen
                k="keel/keel-v2-d-portfolio-dark"
                alt="Keel portfolio on desktop in the dark theme: holdings table, return chart and developments, all synthetic"
                sizes="(min-width:1440px) 1300px, 100vw"
              />
            </Badged>
          </figure>
        </Wrap>
        <div className="scroll-x mt-12 lg:mx-auto lg:max-w-[1440px]">
          <ul className="flex w-max gap-6 px-[clamp(20px,4vw,64px)] pb-4 md:gap-8 lg:grid lg:w-full lg:grid-cols-6 lg:gap-6">
            {GALLERY.map((g) => (
              <li key={g.k} className="w-[200px] shrink-0 md:w-[230px] lg:w-auto">
                <Badged label="Synthetic">
                  <Phone k={g.k} alt={g.alt} sizes="230px" />
                </Badged>
                <p className="t-spec mt-3 text-night-ink/70">{g.cap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Proof
        p={p}
        note="A personal project, not client work and not investment advice. Adapts three MIT-licensed files from ibi-portfolio-mcp, with attribution. Unit tests: pnpm test on the current main, 385 passed in 25 files. Counted 2026-11-30."
      />
    </CaseRoot>
  );
}
