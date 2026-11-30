"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { CashLine } from "./CashLine";
import { VERDICTS, evaluate, ils, type Payer, type Verdict } from "./engine";

const ease = [0.2, 0, 0, 1] as const;
const PAYMENTS = [1, 3, 6, 12];

const verdictStyle: Record<Verdict, string> = {
  BUY: "bg-accent text-paper",
  SACRIFICE: "bg-accent-wash text-ink border border-accent",
  WAIT: "bg-paper text-ink border border-ink",
  DONT_BUY: "bg-ink text-paper",
  INSUFFICIENT_DATA: "bg-paper text-ink border border-dashed border-ink-3",
};

function Choice<T extends string | number>({
  legend,
  value,
  onChange,
  options,
}: {
  legend: string;
  value: T;
  onChange: (v: T) => void;
  options: { v: T; label: string }[];
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-[0.9rem] font-[540]">{legend}</legend>
      <div className="mt-2 flex border border-rule-strong">
        {options.map((o) => (
          <label
            key={o.v}
            className="relative flex-1 cursor-pointer px-2 py-2 text-center text-[0.92rem] has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal [&+&]:border-s [&+&]:border-rule-strong"
          >
            <input type="radio" name={name} checked={value === o.v} onChange={() => onChange(o.v)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PurchaseSim() {
  const [amount, setAmount] = useState(2500);
  const [payments, setPayments] = useState(1);
  const [payer, setPayer] = useState<Payer>("mine");
  const d = useMemo(() => evaluate({ amount, payer, method: "card", installments: payments, stale: false }), [amount, payer, payments]);
  const meta = VERDICTS.find((v) => v.v === d.verdict)!;
  const amountId = useId();

  return (
    <div className="grid border border-rule-strong bg-paper lg:grid-cols-12">
      {/* Controls */}
      <div className="border-b border-rule-strong p-5 md:p-7 lg:col-span-5 lg:border-e lg:border-b-0">
        <DemoBadge>Demo household</DemoBadge>
        <div className="mt-7">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={amountId} className="font-[540]">
              Price
            </label>
            <output htmlFor={amountId} className="num text-[2rem] leading-none font-[520] tracking-[-0.03em]">
              {ils(amount)}
            </output>
          </div>
          <input
            id={amountId}
            type="range"
            min={100}
            max={8000}
            step={50}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            aria-valuetext={ils(amount)}
            className="mt-4 w-full accent-[var(--accent)]"
          />
        </div>
        <div className="mt-7 grid gap-5">
          <Choice<number>
            legend="Card payments"
            value={payments}
            onChange={setPayments}
            options={PAYMENTS.map((n) => ({ v: n, label: String(n) }))}
          />
          <Choice<Payer>
            legend="Paid from"
            value={payer}
            onChange={setPayer}
            options={[
              { v: "mine", label: "My money" },
              { v: "shared", label: "Shared" },
            ]}
          />
        </div>
      </div>

      {/* Result */}
      <div className="min-w-0 p-5 md:p-7 lg:col-span-7">
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`${meta.en}. ${d.reasons[0]}`}
        </p>
        <div className="relative h-[84px] overflow-hidden" aria-hidden>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={d.verdict}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.26, ease }}
              className={`absolute inset-0 flex items-center justify-between gap-4 px-5 ${verdictStyle[d.verdict]}`}
            >
              <span className="text-[clamp(1.6rem,3.6vw,2.5rem)] leading-none font-[600] tracking-[-0.02em]">{meta.en}</span>
              <span lang="he" dir="rtl" className="text-[1.15rem] font-[560] opacity-80">
                {meta.he}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-4 min-h-[2.8em] text-[1.02rem] leading-snug text-ink">{d.reasons.join(" ")}</p>
        <div className="mt-5">
          <p className="text-[0.85rem] text-ink-3">{d.account.name}, next 45 days</p>
          <CashLine d={d} />
        </div>
      </div>
    </div>
  );
}
