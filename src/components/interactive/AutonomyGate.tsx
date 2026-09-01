"use client";

import { useState } from "react";

/**
 * The autonomy gate, made pressable.
 *
 * Tools and tiers are the real registry from jeff/tools.py (23 A1, 17 A2,
 * 7 A3). Pressing one runs the same branch `_gate` runs in jeff_agent.py:
 * A1 and A2 call the tool, A3 returns a DRAFTED string before the callable is
 * ever reached.
 */

type Tier = "A1" | "A2" | "A3";

const TOOLS: { name: string; tier: Tier; what: string }[] = [
  { name: "vault_read", tier: "A1", what: "Read a note from the brain vault." },
  { name: "vault_search", tier: "A1", what: "Full-text search across the vault." },
  { name: "gmail_search", tier: "A1", what: "Read the inbox." },
  { name: "calendar_list", tier: "A1", what: "Read what is on the calendar." },
  { name: "notion_fetch", tier: "A1", what: "Read a Notion page." },
  { name: "vault_write", tier: "A2", what: "Write a note into the vault." },
  { name: "vault_move", tier: "A2", what: "Move or rename a note." },
  { name: "daily_log", tier: "A2", what: "Append to today's log." },
  { name: "gmail_send", tier: "A3", what: "Send an email to a real person." },
  {
    name: "calendar_create",
    tier: "A3",
    what: "Put an event on the calendar, which invites real people.",
  },
  {
    name: "github_create_issue",
    tier: "A3",
    what: "Open an issue in a public repository.",
  },
];

const TIER_COPY: Record<Tier, { label: string; rule: string }> = {
  A1: { label: "Read", rule: "Runs. Reading cannot hurt anyone." },
  A2: {
    label: "Write, to myself",
    rule: "Runs. The blast radius is my own vault, and it is in git.",
  },
  A3: {
    label: "Reaches a person",
    rule: "Does not run. Drafted, humanised, queued for a tap.",
  },
};

export function AutonomyGate() {
  const [picked, setPicked] = useState(TOOLS[8]);

  const gated = picked.tier === "A3";

  return (
    <div className="border border-rule bg-raised">
      <div className="border-b border-rule px-5 py-3">
        <p className="kicker">The gate, from the real registry</p>
        <p className="mt-1 text-[0.8125rem] text-muted">
          Pick a tool and see which branch it takes.
        </p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,280px)_1fr]">
        {/* tool list */}
        <div className="border-b border-rule p-4 lg:border-b-0 lg:border-r">
          <ul className="grid gap-1">
            {TOOLS.map((t) => (
              <li key={t.name}>
                <button
                  type="button"
                  onClick={() => setPicked(t)}
                  aria-pressed={picked.name === t.name}
                  className={`flex w-full items-center justify-between gap-3 rounded-full px-3 py-1.5 text-left font-mono text-[0.75rem] transition-colors ${
                    picked.name === t.name
                      ? "bg-ink text-paper"
                      : "text-muted hover:bg-band hover:text-ink"
                  }`}
                >
                  <span className="truncate">{t.name}</span>
                  <span
                    className={
                      picked.name === t.name ? "opacity-70" : "text-faint"
                    }
                  >
                    {t.tier}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* verdict */}
        <div className="min-w-0 p-5">
          <p className="text-[0.875rem] text-muted">{picked.what}</p>

          <div
            className={`mt-5 border-l-2 px-4 py-4 ${
              gated ? "border-accent bg-accent-wash" : "border-rule bg-band"
            }`}
          >
            <p className="kicker">
              {picked.tier} · {TIER_COPY[picked.tier].label}
            </p>
            <p className="display mt-2 text-[1.375rem]">
              {gated ? "Drafted, not executed" : "Executes"}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
              {TIER_COPY[picked.tier].rule}
            </p>
          </div>

          <div className="mt-5">
            <p className="kicker">What the tool returns to the model</p>
            <pre className="scroll-x mt-2 border border-rule bg-band p-3 text-[0.75rem] leading-relaxed">
              <code className="font-mono text-ink">
                {gated
                  ? `DRAFTED - queued for Youval's approval\n(tier ${picked.tier}); not executed.\nContinue with the rest of your work.`
                  : `<the real result of ${picked.name}>`}
              </code>
            </pre>
          </div>

          <p className="mt-4 text-[0.8125rem] leading-relaxed text-faint">
            The model is told what happened and carries on. It is never asked to
            respect the boundary, because it is never given the chance to cross
            it.
          </p>
        </div>
      </div>
    </div>
  );
}
