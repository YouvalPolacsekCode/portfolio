import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Screen } from "@/components/media/Media";
import { Wrap, Caption, Status } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Badged } from "@/components/demos/keel/Badged";
import { StressTest } from "@/components/demos/keel/StressTest";
import { bySlug } from "@/lib/work";

const p = bySlug("keel");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const NEEDS = [
  ["Accounting that holds up", "FIFO lots, time-weighted and money-weighted returns, and the USD/ILS effect for someone who thinks in shekels."],
  ["Why did it move today?", "Top movers by dollar impact, each linked to the news and filings that explain it."],
  ["News without the echo", "Material stories for the holdings, with five copies of one press release counted once."],
  ["An assistant that knows the book", "Answers grounded in the actual positions, not a generic chat about stocks."],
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

const SYNC = [
  ["Wire contract", "Unknown keys are rejected"],
  ["Duplicate hash", "The same snapshot twice is a no-op"],
  ["Rate floor", "Too-frequent pushes are refused"],
  ["Assess", "Reject, partial or success"],
  ["One transaction", "Replace holdings, upsert trades, rebuild FIFO lots, snapshot"],
];

const GALLERY: { k: string; alt: string; cap: string }[] = [
  { k: "keel/keel-m01-portfolio", alt: "Keel portfolio on a phone: synthetic total value, day change and a chart against SPY", cap: "Portfolio against SPY" },
  { k: "keel/keel-m02-what-moved-it", alt: "Keel what moved it: top movers by dollar impact on synthetic holdings", cap: "What moved it" },
  { k: "keel/keel-m05-intel-events", alt: "Keel intel events: synthetic filings tagged held or watching", cap: "Events, held and watching" },
  { k: "keel/keel-m06-intel-alerts", alt: "Keel alerts: a synthetic price-move alert and the rule builder", cap: "Alerts and rules" },
  { k: "keel/keel-m11-portfolio-dark", alt: "Keel portfolio in the dark theme with synthetic data", cap: "Dark theme" },
  { k: "keel/keel-m12-ticker-dark", alt: "Keel ticker page in the dark theme with a synthetic price", cap: "Ticker, dark" },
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
              <Phone k="keel/keel-m01-portfolio" alt="Keel portfolio on a phone with synthetic demo holdings" sizes="300px" />
            </Badged>
            <Caption>Demo mode: a scripted synthetic broker run through the same sync and accounting code as live mode.</Caption>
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
            <div className="prose-cat lg:col-span-5 lg:col-start-8">
              <p>
                The investor holds US stocks and ETFs through IBI, an Israeli broker with no public API. Its US platform is a
                browser terminal, its app is mobile only, and generic trackers can&apos;t read either. Generic AI chat about
                stocks has no idea what you own.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {NEEDS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.04} className="bg-paper p-5 md:p-6">
                <p className="t-h3">{t}</p>
                <p className="mt-3 text-ink-2">{d}</p>
              </Reveal>
            ))}
          </ul>
          <p className="t-lead mt-8 max-w-[60ch]">And no path, anywhere, by which the software could place an order.</p>
        </Wrap>
      </section>

      {/* 2. No trading */}
      <Chapter
        title="Read-only is a property of the code, not a promise."
        aside={
          <figure className="border border-rule-strong bg-paper p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-[540]">The assistant&apos;s 27 tools</p>
              <p className="t-spec text-ink-3">22 run on their own · 5 wait for approval · 0 trade</p>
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
                  {t} <span className="text-ink-3">· approval</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border border-dashed border-ink-3 px-3 py-3">
              <p className="font-mono text-[0.85rem] text-ink-3 line-through decoration-ink-3">place_order</p>
              <p className="mt-1 text-[0.9rem] text-ink">
                Does not exist. A test fails the build if any tool name contains order, trade, buy, sell or transfer.
              </p>
            </div>
          </figure>
        }
      >
        <p>
          The assistant is a streaming tool-use agent with <strong>27 tools</strong>. None of them can trade, and a unit test
          checks every tool name against a list of forbidden words. Another test scripts a model that calls{" "}
          <code className="font-mono text-[0.95em]">place_order</code> and asserts it gets a denial.
        </p>
        <p>
          The five write tools only create an approval card: an atomic claim, audited, expiring after 7 days. A rejected proposal
          is never applied. Instructions planted in news text are tested too: they cannot trigger an action or leak a secret.
        </p>
        <p>
          The loop is capped at 12 tool rounds and a daily dollar budget. Recommendations pass deterministic guardrails: high
          confidence needs at least 6 cited facts from at least 3 sources.
        </p>
      </Chapter>

      {/* 3. Connector */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="conn-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="conn-h" className="t-h2 max-w-[20ch] lg:col-span-5">
              The broker&apos;s password never leaves the house.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                A Python connector of about 6,400 lines runs on a trusted machine at home. It drives the owner&apos;s own
                read-only login with Playwright, keeps credentials in the OS keyring, and pushes signed snapshots out. The server
                never connects in: &quot;sync now&quot; is a command the connector polls for.
              </p>
            </div>
          </Reveal>

          <figure className="mt-12">
            <div className="grid gap-px border border-rule-strong bg-rule-strong lg:grid-cols-[1fr_1.1fr_1.6fr]">
              <div className="bg-paper p-5">
                <p className="font-[540]">Home machine</p>
                <ul className="mt-3 space-y-1.5 text-[0.92rem] text-ink-2">
                  <li>Playwright, read-only guard and audit mode</li>
                  <li>Credentials in the OS keyring</li>
                  <li>Polls for &quot;sync now&quot;</li>
                </ul>
              </div>
              <div className="bg-paper p-5">
                <p className="font-[540]">
                  Signed push <span aria-hidden className="text-ink-3">→</span>
                </p>
                <p className="mt-3 font-mono text-[0.8rem] leading-relaxed break-all text-ink">HMAC-SHA256( ts.nonce.METHOD.path.sha256(body) )</p>
                <ul className="mt-3 space-y-1.5 text-[0.92rem] text-ink-2">
                  <li>±300 s clock skew, nonces never reused</li>
                  <li>One test vector shared by Python and TypeScript</li>
                </ul>
              </div>
              <div className="bg-paper p-5">
                <p className="font-[540]">Keel server: the sync engine</p>
                <ol className="mt-3 grid gap-px border border-rule bg-rule sm:grid-cols-5 lg:grid-cols-1 xl:grid-cols-5">
                  {SYNC.map(([t, d], i) => (
                    <li key={t} className="bg-raised p-3">
                      <p className="num font-mono text-[0.75rem] text-ink-3">{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-1 text-[0.9rem] font-[540]">{t}</p>
                      <p className="mt-1 text-[0.8rem] leading-snug text-ink-2">{d}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <Caption>
              A failed or empty read never erases holdings. Cash changes nobody can explain are stored as unclassified, and
              flagged until the investor labels them.
            </Caption>
          </figure>
        </Wrap>
      </section>

      <DemoStage
        title="Crash the market. Watch the portfolio."
        intro={
          <>
            A port of Keel&apos;s what-if engine on the demo portfolio. Drag the Nasdaq from -30% to +30% and the dollar against
            the shekel by up to 15% either way. Every position moves by its own beta, and the totals, the shekel split and the
            concentration update as you drag.
          </>
        }
      >
        <StressTest />
      </DemoStage>

      {/* 5. Provenance */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="prov-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="prov-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Every number says where it came from.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                Each price shows its source and age. Each metric carries its provenance, such as &quot;price × shares
                outstanding&quot; or &quot;computed: 273 daily returns vs benchmark&quot;. Risk metrics that need a longer
                history come back empty with a reason, not a number.
              </p>
              <p>
                News is clustered by headline within a 72-hour window, and a wire-service rule counts five outlets running one
                press release as one independent source. The AI only interprets events that pass a deterministic importance
                gate, within a budget.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
            {[
              { k: "keel/keel-m04c-ticker-fundamentals", alt: "Keel fundamentals with a provenance line under every metric, synthetic values", cap: "Provenance under every metric" },
              { k: "keel/keel-m04b-ticker-news", alt: "Keel news and filings, de-duplicated and ranked, each tagged synthetic", cap: "De-duplicated, ranked by importance" },
              { k: "keel/keel-m08-analytics", alt: "Keel analytics: time-weighted and money-weighted returns with a warning about unclassified cash", cap: "Returns, with the caveat shown" },
            ].map((g, i) => (
              <figure key={g.k} className={i === 2 ? "col-span-2 mx-auto w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto" : ""}>
                <Badged className="mx-auto max-w-[320px]">
                  <Phone k={g.k} alt={g.alt} sizes="(min-width:1024px) 22vw, 45vw" />
                </Badged>
                <Caption className="mx-auto max-w-[320px]">{g.cap}</Caption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 6. Accounting */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="acct-h">
        <Wrap>
          <Reveal>
            <h2 id="acct-h" className="t-h2 max-w-[24ch]">
              Accounting a quant would check, in a pure layer with no I/O.
            </h2>
          </Reveal>
          <dl className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Money as decimals", "decimal.js everywhere, stored as NUMERIC strings. Broker-reported values are kept apart from market-data values."],
              ["Honest FIFO", "A sale larger than the recorded purchases is marked uncovered, never matched to an invented lot."],
              ["Three return methods", "Time-weighted, money-weighted (XIRR) and Modified Dietz, against SPY."],
              ["Look-through", "ETF overlap and concentration. In the demo, QQQ and VOO overlap by 35.5% across 9 common holdings."],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper p-5">
                <dt className="font-[540]">{k}</dt>
                <dd className="mt-2 text-[0.95rem] leading-snug text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
          <figure className="mt-12">
            <Badged label="Synthetic prices on real ticker symbols">
              <Screen k="keel/keel-d04-ticker-nvda" alt="Keel ticker page on desktop: a synthetic NVDA price chart, position, thesis and fundamentals" sizes="(min-width:1440px) 1300px, 100vw" />
            </Badged>
            <Caption>
              The ticker page: chart, your position with FIFO lots, news and filings, your thesis, fundamentals. Demo mode marks
              rows as synthetic, and live mode refuses them.
            </Caption>
          </figure>
        </Wrap>
      </section>

      {/* 7. Gallery */}
      <section className="border-t border-rule bg-night py-16 text-night-ink md:py-24" aria-labelledby="gal-h">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="gal-h" className="t-h2 max-w-[22ch]">
              A terminal that fits in a pocket.
            </h2>
            <p className="max-w-[46ch] text-night-ink/70">
              Installed as a PWA with push alerts. Lock-screen text never includes amounts, and alerts respect quiet hours.
            </p>
          </div>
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

      {/* Status */}
      <section className="border-t border-rule py-12" aria-label="Status">
        <Wrap className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-3">
            <Status label="In daily use" live />
          </div>
          <div className="max-w-[70ch] space-y-3 text-[1.05rem] text-ink md:col-span-9">
            <p>
              A personal project for my own brokerage account, deployed on Fly.io behind a login, with no public demo. It is not
              client work. It reads only IBI&apos;s US platform, through login automation rather than an official API.
            </p>
            <p className="text-ink-2">
              Original code that took Takumi&apos;s public feature descriptions as a reference, and adapts three MIT-licensed files
              from ibi-portfolio-mcp with attribution. Nothing on this page is investment advice.
            </p>
          </div>
        </Wrap>
      </section>

      <Proof p={p} note="Unit tests: pnpm test, 350 passed in 21 files. Tables counted from the Drizzle schema. Counted 2026-11-29." />
    </CaseRoot>
  );
}
