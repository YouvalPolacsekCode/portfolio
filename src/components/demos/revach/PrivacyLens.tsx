"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { ils } from "./engine";
import { Roll } from "./Roll";

type Lens = "avi" | "noa" | "totals";

interface Acct {
  id: string;
  name: string;
  mask: string;
  value: string;
  note?: string;
}

const JOINT: Acct = {
  id: "joint",
  name: "Joint checking",
  mask: "3302",
  value: ils(24380),
};
const SAVINGS: Acct = {
  id: "sav",
  name: "Joint savings",
  mask: "",
  value: ils(23000),
};
const SH_CARD: Acct = {
  id: "shcard",
  name: "Shared card",
  mask: "9922",
  value: `${ils(3258)} due 10 Dec`,
};
const AVI: Acct = {
  id: "avi",
  name: "Avi's checking",
  mask: "1201",
  value: ils(11240),
};
const AVI_CARD: Acct = {
  id: "avicard",
  name: "Card · Avi",
  mask: "9911",
  value: `${ils(1472)} due 10 Dec`,
};
const NOA: Acct = {
  id: "noa",
  name: "Noa's checking",
  mask: "4403",
  value: ils(8920),
};
const NOA_CARD: Acct = {
  id: "noacard",
  name: "Card · Noa",
  mask: "4417",
  value: `${ils(412)} due 10 Dec`,
};
const NOA_TOTAL: Acct = {
  id: "noa",
  name: "Noa, total only",
  mask: "",
  value: ils(8920),
  note: "No transactions, no merchants",
};

const LENSES: Record<
  Lens,
  {
    tab: string;
    viewer: string;
    accounts: Acct[];
    parts: [string, number][];
    reason: string;
  }
> = {
  avi: {
    tab: "As Avi",
    viewer: "Avi",
    accounts: [JOINT, AVI, AVI_CARD, SH_CARD, SAVINGS],
    parts: [
      ["Avi's room", 1512],
      ["Joint account room", 447],
    ],
    reason: "Noa's private money is left out.",
  },
  totals: {
    tab: "Noa shares totals",
    viewer: "Avi",
    accounts: [JOINT, AVI, NOA_TOTAL, AVI_CARD, SH_CARD, SAVINGS],
    parts: [
      ["Avi's room", 1512],
      ["Noa's room, shared as a total", 1189],
      ["Joint account room", 447],
    ],
    reason: "Noa shares totals, so her room counts.",
  },
  noa: {
    tab: "As Noa",
    viewer: "Noa",
    accounts: [JOINT, NOA, NOA_CARD, SH_CARD, SAVINGS],
    parts: [
      ["Noa's room", 1189],
      ["Joint account room", 447],
    ],
    reason: "Avi's private money is left out.",
  },
};

const ORDER: Lens[] = ["avi", "totals", "noa"];
const ease = [0.2, 0, 0, 1] as const;

export function PrivacyLens() {
  const [lens, setLens] = useState<Lens>("avi");
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const L = LENSES[lens];
  const total = L.parts.reduce((s, [, v]) => s + v, 0);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!n && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    // Arrows here move between tabs, not between works (the case's own arrow keys listen on window).
    e.stopPropagation();
    const j = e.key === "Home" ? 0 : e.key === "End" ? ORDER.length - 1 : (i + n + ORDER.length) % ORDER.length;
    setLens(ORDER[j]);
    tabs.current[j]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="border border-rule-strong bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3">
          <p className="text-[0.95rem] font-[540]">The privacy lens</p>
          <DemoBadge>Demo household</DemoBadge>
        </div>
        <div role="tablist" aria-label="View the household as" className="grid grid-cols-3 border-b border-rule">
          {ORDER.map((k, i) => {
            const on = k === lens;
            return (
              <button
                key={k}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${base}-t-${k}`}
                aria-selected={on}
                aria-controls={`${base}-p`}
                tabIndex={on ? 0 : -1}
                onClick={() => setLens(k)}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex flex-col items-center px-2 py-2.5 text-center transition-colors [&+&]:border-s [&+&]:border-rule ${on ? "bg-ink text-paper" : "hover:bg-raised"}`}
              >
                <span className="text-[0.88rem] leading-tight font-[540]">{LENSES[k].tab}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-t-${lens}`} className="p-4 md:p-5">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-[0.82rem] text-ink-3">Safe to spend, as {L.viewer} sees it</p>
            <p className="font-guest mt-2 text-[3rem] leading-none text-accent">
              <Roll text={ils(total)} />
            </p>
            <p className="t-spec mt-2 text-ink-2">{L.parts.map(([k, v]) => `${k} ${ils(v)}`).join(" + ")}</p>
            <p className="mt-3 text-[0.95rem] leading-snug text-ink">{L.reason}</p>
          </div>

          <ul className="mt-5 border-t border-rule" aria-label={`Accounts ${L.viewer} can see`}>
            <AnimatePresence initial={false}>
              {L.accounts.map((a) => (
                <motion.li
                  key={a.id + a.mask}
                  layout="position"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease }}
                  className="overflow-hidden"
                >
                  <div className="flex items-baseline justify-between gap-3 border-b border-rule py-2">
                    <span className="min-w-0">
                      <span className="text-[0.95rem]">{a.name}</span> <span className="t-spec text-ink-3">{a.mask}</span>
                      {a.note && <span className="block text-[0.8rem] text-ink-3">{a.note}</span>}
                    </span>
                    <span className="num shrink-0 text-[0.95rem]">{a.value}</span>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </MotionConfig>
  );
}
