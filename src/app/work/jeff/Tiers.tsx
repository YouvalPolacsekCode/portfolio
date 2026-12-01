"use client";

import { useState } from "react";

/*
 * The autonomy gate as an explorable. 84 registered tools, by tier
 * (tools.tiers(): 40 A1, 35 A2, 9 A3). Only the 9 A3 tools are named, because
 * they are the ones that can reach a person.
 */

type Tier = "A1" | "A2" | "A3";

const TIERS: { k: Tier; n: number; name: string; rule: string }[] = [
  { k: "A1", n: 40, name: "Read", rule: "Runs on its own. It only reads." },
  { k: "A2", n: 35, name: "Write inside", rule: "Runs on its own. It writes only inside Jeff, such as notes in the brain." },
  { k: "A3", n: 9, name: "Reach a person", rule: "Never runs on its own. It becomes a card with the exact payload." },
];

const OUTWARD = [
  "gmail_send",
  "whatsapp_send",
  "gmail_trash",
  "calendar_create",
  "github_create_issue",
  "github_comment_issue",
  "notion_append",
  "browse_act",
  "ziggy_catalog_apply",
];

export function Tiers() {
  const [sel, setSel] = useState<Tier>("A3");
  const t = TIERS.find((x) => x.k === sel)!;
  const cells = TIERS.flatMap((x) => Array.from({ length: x.n }, () => x.k));

  return (
    <figure>
      <div role="radiogroup" aria-label="Tool tier" className="flex flex-wrap gap-2">
        {TIERS.map((x) => (
          <button
            key={x.k}
            type="button"
            role="radio"
            aria-checked={sel === x.k}
            onClick={() => setSel(x.k)}
            className={`flex items-baseline gap-2 border px-3 py-2 text-start ${
              sel === x.k ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
            }`}
          >
            <span className="t-label">{x.k}</span>
            <span className="text-[0.95rem]">{x.name}</span>
            <span className="t-spec num opacity-70">{x.n}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(21,minmax(0,1fr))]" aria-hidden>
        {cells.map((k, i) => (
          <span
            key={i}
            className={`aspect-square ${
              k === sel ? (k === "A3" ? "bg-accent" : "bg-ink") : k === "A3" ? "border border-accent" : "border border-rule-strong"
            }`}
          />
        ))}
      </div>

      <div className="mt-5 min-h-[7.5rem]" aria-live="polite">
        <p className="text-[1.05rem] leading-snug text-ink">
          <span className="num">{t.n}</span> of 84 tools. {t.rule}
        </p>
        {sel === "A3" && (
          <ul className="t-spec mt-3 flex flex-wrap gap-x-3 gap-y-1 text-accent">
            {OUTWARD.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        )}
      </div>
      <figcaption className="t-spec mt-2 text-ink-3">Fig. 4 · Every registered tool, by tier. The tier lives in the registry, not in the prompt.</figcaption>
    </figure>
  );
}
