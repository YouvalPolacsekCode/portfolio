"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { HOLDINGS, SYNCED, TOTAL, pc, plain, usd } from "./snapshot";
import { CORAL } from "./tokens";
import { useWide } from "./useWide";

type Prompt = "why" | "alert" | "sell";
type Card = "pending" | "approved" | "rejected";

interface Line {
  text: ReactNode;
  /** Tool calls the line is quoted from: the provenance chips. */
  from: string[];
  /** Holdings the line cites; highlighted in the portfolio pane. */
  cites?: string[];
}

const PROMPTS: { k: Prompt; ask: string }[] = [
  { k: "why", ask: "Why did it move today?" },
  { k: "alert", ask: "Alert me if AMZN moves 5% in a day" },
  { k: "sell", ask: "Sell 10 AMZN" },
];

const Loss = ({ children }: { children: ReactNode }) => (
  <span className="whitespace-nowrap" style={{ color: CORAL }}>
    {children}
  </span>
);

const WHY: Line[] = [
  {
    text: (
      <>
        Down <Loss>{usd(TOTAL.dayUsd)}</Loss> today, <Loss>{pc(TOTAL.dayPct)}</Loss>. All 11 positions fell, so this is a broad move, not
        one company.
      </>
    ),
    from: ["get_portfolio_overview", `synced ${SYNCED}`],
  },
  {
    text: (
      <>
        The largest dollar moves: VOO <Loss>{usd(-494.38, false)}</Loss>, AMZN <Loss>{usd(-380, false)}</Loss>, NVDA{" "}
        <Loss>{usd(-372.88, false)}</Loss>.
      </>
    ),
    from: ["get_holdings"],
    cites: ["VOO", "AMZN", "NVDA"],
  },
  {
    text: (
      <>
        AMZN fell most in percent, <Loss>{pc(-3.91)}</Loss>. Its only news is earnings scheduled for 7 Dec, so nothing company-specific
        explains it.
      </>
    ),
    from: ["get_news_and_events", "1 independent source"],
    cites: ["AMZN"],
  },
];

const STEP_MS = 420;

/**
 * The hero: the portfolio on one side, the assistant on the other. Answers
 * print in steps (Keel's ticker motion: nothing slides), cite their tools,
 * and any write becomes an approval card that has no route to a broker.
 */
export function SplitTerminal() {
  const [prompt, setPrompt] = useState<Prompt>("why");
  const [shown, setShown] = useState(99); // server render: the whole first answer
  const [card, setCard] = useState<Card>("pending");
  const timer = useRef<number | null>(null);
  const wide = useWide();

  const total = prompt === "why" ? (wide ? WHY.length : 2) : 2;

  const ask = (k: Prompt) => {
    setPrompt(k);
    setCard("pending");
    if (timer.current) window.clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(99);
      return;
    }
    setShown(0);
    let n = 0;
    timer.current = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= 6) window.clearInterval(timer.current!);
    }, STEP_MS);
  };
  useEffect(() => () => void (timer.current && window.clearInterval(timer.current)), []);

  const cited = new Set(
    prompt === "why" ? WHY.slice(0, shown).flatMap((l) => l.cites ?? []) : prompt === "alert" || prompt === "sell" ? ["AMZN"] : [],
  );
  const q = PROMPTS.find((p) => p.k === prompt)!;
  const done = shown >= total;

  return (
    <figure className="border border-rule-strong bg-paper">
      {/* Status line */}
      <div className="t-label flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-rule px-4 py-2.5 text-ink-2">
        <span className="inline-flex items-center gap-2 text-ink">
          <Lock />
          Read only · cannot trade
        </span>
        <span className="inline-flex items-center gap-2 border border-ink-2 px-1.5 py-0.5 text-ink">
          <span aria-hidden className="size-1.5 bg-accent" />
          Demo · synthetic data
        </span>
        <span className="ms-auto text-ink-3">Synced {SYNCED} · not advice</span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Portfolio pane */}
        <div className="min-w-0 border-b border-rule lg:col-span-7 lg:border-e lg:border-b-0">
          <dl className="grid grid-cols-2 border-rule sm:grid-cols-3 md:border-b">
            <Fig k="Total value" v={plain(TOTAL.value)} big />
            <Fig k="Today" v={`${usd(TOTAL.dayUsd)}  ${pc(TOTAL.dayPct)}`} color={CORAL} />
            <Fig k="Unrealized" v={`${usd(TOTAL.unrealized)}  ${pc(TOTAL.unrealizedPct)}`} className="hidden sm:block" accent />
          </dl>
          {wide && (
            <div className="scroll-x hidden md:block">
              <table className="w-full min-w-[360px] font-mono text-[0.78rem]">
                <caption className="sr-only">Synthetic holdings, change today</caption>
                <thead>
                  <tr className="t-label text-ink-3">
                    <th scope="col" className="px-4 py-2 text-start font-[500]">
                      Symbol
                    </th>
                    <th scope="col" className="hidden px-2 py-2 text-end font-[500] sm:table-cell">
                      Value
                    </th>
                    <th scope="col" className="px-2 py-2 text-end font-[500]">
                      Day
                    </th>
                    <th scope="col" className="py-2 pe-4 ps-2 text-end font-[500]">
                      Day %
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {HOLDINGS.map((h) => {
                    const on = cited.has(h.symbol);
                    return (
                      <tr key={h.symbol} className={`border-t border-rule ${on ? "bg-raised" : ""}`}>
                        <th scope="row" className="relative px-4 py-[7px] text-start font-[500] text-ink">
                          <span aria-hidden className={`absolute inset-y-0 start-0 w-[3px] ${on ? "bg-accent" : ""}`} />
                          {h.symbol}
                          <span className="ms-2 hidden text-ink-3 xl:inline">{h.name}</span>
                        </th>
                        <td className="hidden px-2 py-[7px] text-end text-ink-2 sm:table-cell">{plain(h.value)}</td>
                        <td className="px-2 py-[7px] text-end" style={{ color: CORAL }}>
                          {usd(h.dayUsd)}
                        </td>
                        <td className="py-[7px] pe-4 ps-2 text-end" style={{ color: CORAL }}>
                          {pc(h.dayPct)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Assistant pane */}
        <div className="flex min-w-0 flex-col lg:col-span-5">
          <p className="t-label border-b border-rule px-4 py-2.5 text-ink-3">Assistant · 27 tools · 0 can trade</p>
          <div className="flex-1 px-4 py-4" aria-live="polite">
            <p className="ms-auto w-fit max-w-[90%] border border-rule-strong px-3 py-2 text-[0.92rem] text-ink">{q.ask}</p>
            <div className="mt-4 grid gap-3.5 text-[0.95rem] leading-snug text-ink">
              {prompt === "why" &&
                WHY.slice(0, Math.min(shown, wide ? WHY.length : 2)).map((l, i) => (
                  <div key={i}>
                    <p>{l.text}</p>
                    <Chips from={l.from} />
                  </div>
                ))}
              {prompt === "alert" && shown >= 1 && (
                <p>I can&apos;t change anything myself. Here is the rule, for you to approve or reject.</p>
              )}
              {prompt === "alert" && shown >= 2 && <Approval card={card} setCard={setCard} />}
              {prompt === "sell" && shown >= 1 && <p>That isn&apos;t something I can do.</p>}
              {prompt === "sell" && shown >= 2 && <Denied />}
              {!done && (
                <span aria-hidden className="inline-block h-4 w-2 bg-ink-2 motion-safe:animate-[keel-blink_1s_steps(1)_infinite]" />
              )}
            </div>
          </div>
          <div className="border-t border-rule px-4 py-3">
            <p className="t-label hidden text-ink-3 md:block">Ask</p>
            <div className="scroll-x flex gap-2 md:mt-2 md:flex-wrap">
              {PROMPTS.map((p) => (
                <button
                  key={p.k}
                  type="button"
                  onClick={() => ask(p.k)}
                  aria-pressed={prompt === p.k}
                  className={`shrink-0 border px-2.5 py-1.5 text-start text-[0.86rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    prompt === p.k ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink hover:border-ink"
                  }`}
                >
                  {p.ask}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes keel-blink{50%{opacity:0}}@keyframes keel-lock{0%,100%{opacity:1}50%{opacity:.25}}`}</style>
    </figure>
  );
}

/** The lock pulses once on load: two steps, then still. */
function Lock() {
  return (
    <svg aria-hidden width="11" height="13" viewBox="0 0 11 13" className="text-accent motion-safe:animate-[keel-lock_1.2s_steps(2)_1]">
      <rect x="0.5" y="5.5" width="10" height="7" fill="currentColor" />
      <path d="M2.5 5.5V3.5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Fig({
  k,
  v,
  big,
  color,
  accent,
  className = "",
}: {
  k: string;
  v: string;
  big?: boolean;
  color?: string;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div className={`border-rule px-4 py-3 [&+&]:border-s ${className}`}>
      <dt className="t-label text-ink-3">{k}</dt>
      <dd
        className={`mt-1.5 whitespace-pre-wrap font-mono ${big ? "font-guest text-[clamp(1.1rem,1.9vw,1.55rem)] text-ink" : "text-[0.88rem]"} ${accent ? "text-accent" : ""}`}
        style={color ? { color } : undefined}
      >
        {v}
      </dd>
    </div>
  );
}

function Chips({ from }: { from: string[] }) {
  return (
    <p className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Sources">
      {from.map((f) => (
        <span key={f} className="border border-rule-strong px-1.5 py-0.5 font-mono text-[0.75rem] text-ink-2">
          {f}
        </span>
      ))}
    </p>
  );
}

function Approval({ card, setCard }: { card: Card; setCard: (c: Card) => void }) {
  return (
    <div className="border border-accent">
      <div className="t-label flex items-center justify-between gap-3 border-b border-rule px-3 py-2 text-ink-2">
        <span>Pending action · create_alert_rule</span>
        <span className="text-ink-3">expires in 7 days</span>
      </div>
      <p className="px-3 pt-3 font-mono text-[0.88rem] text-ink">AMZN · daily move ≥ 5%</p>
      <p className="px-3 pt-1 text-[0.86rem] text-ink-2">Writes to Keel&apos;s own alert rules. No tool can reach the broker.</p>
      <div className="flex flex-wrap items-center gap-2 px-3 py-3">
        {card === "pending" ? (
          <>
            <button
              type="button"
              onClick={() => setCard("approved")}
              className="bg-ink px-3 py-1.5 text-[0.88rem] text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => setCard("rejected")}
              className="border border-rule-strong px-3 py-1.5 text-[0.88rem] text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Reject
            </button>
          </>
        ) : (
          <p className="font-mono text-[0.82rem] text-ink">
            {card === "approved" ? "Approved · applied once. Approving again returns 409, already handled." : "Rejected · nothing applied."}
          </p>
        )}
      </div>
    </div>
  );
}

function Denied() {
  return (
    <div className="border border-dashed" style={{ borderColor: CORAL }}>
      <p className="t-label border-b border-rule px-3 py-2" style={{ color: CORAL }}>
        Tool call refused
      </p>
      <p className="px-3 pt-3 font-mono text-[0.88rem] text-ink-3 line-through">place_order</p>
      <p className="px-3 pt-1 pb-3 text-[0.88rem] text-ink-2">
        Unknown tool. No tool can trade, and a test fails the build if one is ever named for it.
      </p>
    </div>
  );
}
