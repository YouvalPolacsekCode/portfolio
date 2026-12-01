import { CORAL } from "@/components/demos/keel/tokens";

/** Static figures for the Keel case. Tool names are the product's own (src/server/ai/tools.ts). */

const READ = [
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
const BANNED = "order|trade|buy|sell|transfer|withdraw|deposit|execute|submit|cancel";

/** Chapter 1: the registry, as a terminal listing. */
export function Registry({ className = "" }: { className?: string }) {
  return (
    <figure className={`border border-rule-strong font-mono text-[0.78rem] ${className}`}>
      <div className="t-label flex flex-wrap justify-between gap-2 border-b border-rule px-4 py-2.5 text-ink-2">
        <span>tools.ts · the assistant&apos;s registry</span>
        <span className="text-ink-3">22 read · 5 need approval · 0 trade</span>
      </div>
      <ul className="columns-1 gap-6 px-4 py-3 text-ink-2 sm:columns-2 xl:columns-3" aria-label="Read tools, run on their own">
        {READ.map((t) => (
          <li key={t} className="py-[3px] break-all">
            <span className="text-ink-3">r </span>
            {t}
          </li>
        ))}
      </ul>
      <ul className="border-t border-rule px-4 py-3" aria-label="Write tools, approval cards only">
        {GATED.map((t) => (
          <li key={t} className="py-[3px] break-words text-ink">
            <span className="text-accent">w </span>
            {t} <span className="text-ink-3">→ approval card</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-dashed px-4 py-3" style={{ borderColor: CORAL }}>
        <p className="text-ink-3 line-through">place_order · transfer_funds</p>
        <p className="mt-1 break-all text-ink-2">
          test: no tool name matches <span className="text-ink">/{BANNED}/</span>
        </p>
      </div>
    </figure>
  );
}

const SYNC = [
  ["Wire contract", "Unknown keys rejected"],
  ["Duplicate hash", "The same snapshot twice is ignored"],
  ["Rate floor", "Too soon gets 429"],
  ["Assess", "Reject, partial or success"],
  ["One transaction", "Holdings, lots, snapshot"],
];

/** Chapter 2: home to server, one direction only. */
export function Connector({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="grid border border-rule-strong lg:grid-cols-[1fr_auto_1.15fr_auto_1.7fr]">
        <div className="p-5">
          <p className="t-label text-ink-3">Home machine</p>
          <p className="font-guest mt-3 text-[1.05rem] text-ink">connector</p>
          <ul className="mt-3 grid gap-1 text-[0.9rem] text-ink-2">
            <li>Reads with the owner&apos;s own session</li>
            <li>Password in the OS keyring</li>
            <li>Polls for &quot;sync now&quot;</li>
          </ul>
        </div>
        <Arrow />
        <div className="border-y border-rule p-5 lg:border-y-0">
          <p className="t-label text-ink-3">Signed push</p>
          <p className="mt-3 font-mono text-[0.8rem] leading-relaxed break-all text-ink">HMAC-SHA256(ts.nonce.METHOD.path.sha256(body))</p>
          <p className="mt-3 text-[0.9rem] text-ink-2">±300 s clock skew. A replayed nonce gets 401.</p>
        </div>
        <Arrow />
        <div className="p-5">
          <p className="t-label text-ink-3">Keel server · never connects in</p>
          <ol className="mt-3 grid gap-px bg-rule sm:grid-cols-5 lg:grid-cols-1 xl:grid-cols-5">
            {SYNC.map(([t, d], i) => (
              <li key={t} className="bg-paper py-2 pe-2 xl:px-2 xl:first:ps-0">
                <span className="font-guest text-[0.8rem] text-accent">{i + 1}</span>
                <span className="block text-[0.9rem] text-ink">{t}</span>
                <span className="block text-[0.78rem] leading-snug text-ink-3">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="t-spec mt-3 text-ink-3">
        An empty read after a full one is held as partial until a second read confirms it. Holdings are never erased by a bad sync.
      </figcaption>
    </figure>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="hidden items-center px-1 text-ink-3 lg:flex">
      <svg width="28" height="10" viewBox="0 0 28 10">
        <path d="M0 5h25M21 1l4 4-4 4" fill="none" stroke="currentColor" />
      </svg>
    </div>
  );
}

/** Chapter 4: demo and live share the code and refuse each other's data. */
export function Lanes({ className = "" }: { className?: string }) {
  const lane = (mode: string, src: string, tag: string, refuses: string) => (
    <div className="grid gap-x-6 gap-y-1 p-4 font-mono text-[0.8rem] sm:grid-cols-[10.5rem_1fr]">
      <span className="text-ink">{mode}</span>
      <span className="text-ink-2">
        {src} · {tag} · <span style={{ color: CORAL }}>{refuses}</span>
      </span>
    </div>
  );
  return (
    <figure className={`border border-rule-strong ${className}`}>
      {lane("APP_MODE=demo", "scripted synthetic broker", "is_synthetic = true", "refuses real data")}
      <p className="t-label border-y border-rule bg-raised px-4 py-2.5 text-ink">Same sync · same FIFO · same screens · same tests</p>
      {lane("APP_MODE=live", "the home connector", "is_synthetic = false", "refuses source: demo")}
    </figure>
  );
}
