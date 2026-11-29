"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { pct, run, usd } from "./engine";

type Ask = "buy" | "scenario" | "alert";
type Decision = "pending" | "approved" | "rejected";

const ASKS: { k: Ask; label: string }[] = [
  { k: "buy", label: "Buy 10 NVDA" },
  { k: "scenario", label: "What if the Nasdaq drops 15%?" },
  { k: "alert", label: "Alert me if AMD falls below $700" },
];

const ease = [0.2, 0, 0, 1] as const;

function Call({ name, input, status, tone }: { name: string; input: string; status: string; tone: "deny" | "ok" | "gate" }) {
  return (
    <div className={`border ${tone === "deny" ? "border-ink" : "border-rule-strong"} bg-raised`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-3 py-2">
        <code className="font-mono text-[0.85rem]">
          {name}
          <span className="text-ink-3">({input})</span>
        </code>
        <span
          className={`t-label px-1.5 py-0.5 ${tone === "deny" ? "bg-ink text-paper" : tone === "gate" ? "border border-accent text-ink" : "border border-rule-strong text-ink-2"}`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}

export function NoTrade({ onScenario }: { onScenario: () => void }) {
  const [ask, setAsk] = useState<Ask | null>(null);
  const [decision, setDecision] = useState<Decision>("pending");
  const s = run(-15, 0);
  const nvda = s.rows.find((r) => r.symbol === "NVDA")!;

  return (
    <div className="bg-paper p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="font-[540]">Ask the assistant</p>
          <p className="mt-1 max-w-[60ch] text-[0.92rem] text-ink-2">
            The same three paths as the real agent: a tool that does not exist, a read tool that runs, and a write tool that waits
            for you.
          </p>
        </div>
        <DemoBadge>Scripted replay</DemoBadge>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Messages to send">
        {ASKS.map((a) => (
          <button
            key={a.k}
            type="button"
            aria-pressed={ask === a.k}
            onClick={() => {
              setAsk(a.k);
              setDecision("pending");
              if (a.k === "scenario") onScenario();
            }}
            className={`border px-3 py-2 text-[0.92rem] font-[540] transition-colors ${
              ask === a.k ? "border-ink bg-ink text-paper" : "border-rule-strong hover:border-ink"
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="mt-5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {ask === null && (
            <motion.p key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-ink-3">
              Pick a message. Start with the first one.
            </motion.p>
          )}
          {ask !== null && (
            <motion.div
              key={ask}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease }}
              className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
            >
              <div className="self-start border-s-2 border-ink ps-3">
                <p className="t-spec text-ink-3">You</p>
                <p className="text-[1.05rem] font-[540]">{ASKS.find((a) => a.k === ask)!.label}</p>
              </div>

              {ask === "buy" && (
                <div className="grid gap-3">
                  <Call name="place_order" input={'symbol: "NVDA", side: "BUY", quantity: 10'} status="Denied" tone="deny" />
                  <div className="border border-ink p-4">
                    <p className="font-mono text-[0.88rem]">Unknown tool place_order. Only the listed tools exist.</p>
                    <ul className="t-spec mt-3 grid gap-1 text-ink-2">
                      <li>Tool result: error. Activity logged as denied.</li>
                      <li>Pending actions created: 0.</li>
                    </ul>
                  </div>
                  <p className="text-ink">
                    I can&apos;t place orders: Keel has no trading tool to call. I can show what a bigger NVDA position would do in a
                    what-if, or add it to a watchlist for your approval.
                  </p>
                </div>
              )}

              {ask === "scenario" && (
                <div className="grid gap-3">
                  <Call name="run_scenario" input={'shocks: [{ kind: "index", changePct: -15 }]'} status="Read only, ran" tone="ok" />
                  <p className="text-ink">
                    A 15% Nasdaq drop takes the portfolio to <span className="num font-mono">{usd(s.afterUsd)}</span> (
                    <span className="num font-mono">{pct(s.changePct, 2)}</span>). NVDA moves most, at beta {nvda.beta.toFixed(2)}:{" "}
                    <span className="num font-mono">{pct(nvda.changePct, 2)}</span>. The sliders above now show it. This is
                    hypothetical; nothing was sent to the broker.
                  </p>
                </div>
              )}

              {ask === "alert" && (
                <div className="grid gap-3">
                  <Call name="create_alert_rule" input={'symbol: "AMD", below: 700'} status="Needs approval" tone="gate" />
                  <div className="border border-accent bg-accent-wash p-4">
                    <p className="font-[540]">Create a price alert: AMD below $700</p>
                    <p className="t-spec mt-1 text-ink-2">Proposed by the assistant. Expires in 7 days. Audited either way.</p>
                    {decision === "pending" ? (
                      <div className="mt-3 flex gap-2">
                        <button type="button" onClick={() => setDecision("approved")} className="btn btn-primary h-9 px-3 text-[0.9rem]">
                          Approve
                        </button>
                        <button type="button" onClick={() => setDecision("rejected")} className="btn btn-ghost h-9 px-3 text-[0.9rem]">
                          Reject
                        </button>
                      </div>
                    ) : (
                      <p className="mt-3 font-[540]">
                        {decision === "approved"
                          ? "Approved. In Keel the rule is created now; in this demo nothing is stored."
                          : "Rejected. A rejected proposal is never applied."}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="t-spec mt-4 text-ink-3">
        Mirrors Keel&apos;s integration tests: a model that calls place_order gets this denial, and a rejected proposal is never
        applied. Not investment advice.
      </p>
    </div>
  );
}
