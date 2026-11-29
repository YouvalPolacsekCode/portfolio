"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { CashLine } from "./CashLine";
import { BUDGETS, VERDICTS, evaluate, fmtDate, ils, type Input, type Method, type Payer, type Verdict } from "./engine";

const PRESETS: { what: string; he: string; input: Omit<Input, "stale"> }[] = [
  { what: "Running shoes", he: "נעלי ריצה", input: { amount: 320, payer: "mine", method: "card", installments: 1 } },
  { what: "Headphones", he: "אוזניות", input: { amount: 1650, payer: "mine", method: "card", installments: 1 } },
  { what: "Laptop", he: "מחשב נייד", input: { amount: 2500, payer: "mine", method: "card", installments: 1 } },
  { what: "Washing machine, 12 payments", he: "מכונת כביסה", input: { amount: 6000, payer: "mine", method: "card", installments: 12 } },
  { what: "Shared TV, 12 payments", he: "טלוויזיה", input: { amount: 1800, payer: "shared", method: "card", installments: 12 } },
  { what: "Sofa, by bank transfer", he: "ספה", input: { amount: 9500, payer: "mine", method: "bank", installments: 1 } },
];

const ease = [0.2, 0, 0, 1] as const;

function Segmented<T extends string>({
  legend,
  he,
  value,
  onChange,
  options,
}: {
  legend: string;
  he: string;
  value: T;
  onChange: (v: T) => void;
  options: { v: T; en: string; he: string }[];
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="flex w-full items-baseline justify-between gap-3 text-[0.9rem] font-[540]">
        {legend}
        <span lang="he" dir="rtl" className="text-[0.85rem] font-normal text-ink-3">
          {he}
        </span>
      </legend>
      <div className="mt-2 grid grid-cols-2 border border-rule-strong">
        {options.map((o) => (
          <label
            key={o.v}
            className="relative flex cursor-pointer flex-col items-center px-2 py-2.5 text-center has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal [&+&]:border-s [&+&]:border-rule-strong"
          >
            <input
              type="radio"
              name={name}
              value={o.v}
              checked={value === o.v}
              onChange={() => onChange(o.v)}
              className="sr-only"
            />
            <span className="text-[0.92rem] font-[540]">{o.en}</span>
            <span lang="he" dir="rtl" className="text-[0.8rem] opacity-70">
              {o.he}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Row({ k, he, children }: { k: string; he: string; children: ReactNode }) {
  return (
    <div className="border-t border-rule pt-2.5">
      <dt className="flex items-baseline justify-between gap-2 text-[0.8rem] text-ink-3">
        <span>{k}</span>
        <span lang="he" dir="rtl">
          {he}
        </span>
      </dt>
      <dd className="num mt-1 text-[0.98rem] leading-snug text-ink">{children}</dd>
    </div>
  );
}

const verdictStyle: Record<Verdict, string> = {
  BUY: "bg-accent text-paper",
  SACRIFICE: "bg-accent-wash text-ink border border-accent",
  WAIT: "bg-paper text-ink border border-ink",
  DONT_BUY: "bg-ink text-paper",
  INSUFFICIENT_DATA: "bg-paper text-ink border border-dashed border-ink-3",
};

export function PurchaseSim() {
  const [input, setInput] = useState<Input>({ amount: 2500, payer: "mine", method: "card", installments: 1, stale: false });
  const [what, setWhat] = useState("Laptop");
  const d = useMemo(() => evaluate(input), [input]);
  const set = (patch: Partial<Input>) => {
    setInput((s) => ({ ...s, ...patch }));
    setWhat("");
  };
  const meta = VERDICTS.find((v) => v.v === d.verdict)!;
  const indicative = VERDICTS.find((v) => v.v === d.indicative)!;
  const amountId = useId();
  const instId = useId();
  const otherBudgets = BUDGETS[input.payer].filter((b) => b !== d.budget);

  return (
    <div className="grid border border-rule-strong bg-paper lg:grid-cols-12">
      {/* Controls */}
      <div className="border-b border-rule-strong p-5 md:p-7 lg:col-span-5 lg:border-e lg:border-b-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p lang="he" dir="rtl" className="text-[1.35rem] font-[560]">
              אפשר לקנות את זה?
            </p>
            <p className="text-ink-2">Can we buy it?</p>
          </div>
          <DemoBadge>Demo household</DemoBadge>
        </div>

        <div className="mt-6">
          <p className="text-[0.9rem] font-[540]" id={`${amountId}-p`}>
            Try one
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" aria-labelledby={`${amountId}-p`}>
            {PRESETS.map((p) => {
              const on = what === p.what;
              return (
                <li key={p.what} className="flex">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setInput((s) => ({ ...s, ...p.input }));
                      setWhat(p.what);
                    }}
                    className={`flex w-full flex-col items-start px-3 py-2.5 text-start transition-colors ${on ? "bg-ink text-paper" : "bg-paper hover:bg-raised"}`}
                  >
                    <span className="text-[0.85rem] leading-tight font-[540]">{p.what}</span>
                    <span className="num mt-1 text-[0.8rem] opacity-70">{ils(p.input.amount)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6">
          <label htmlFor={amountId} className="flex items-baseline justify-between gap-3 text-[0.9rem] font-[540]">
            Amount
            <span lang="he" dir="rtl" className="text-[0.85rem] font-normal text-ink-3">
              סכום (₪)
            </span>
          </label>
          <div className="mt-2 flex items-center border border-rule-strong bg-raised focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-signal">
            <span aria-hidden className="ps-3 text-[1.5rem] text-ink-3">
              ₪
            </span>
            <input
              id={amountId}
              type="number"
              inputMode="numeric"
              min={0}
              max={30000}
              step={10}
              value={input.amount}
              onChange={(e) => set({ amount: Math.min(30000, Math.max(0, Number(e.target.value) || 0)) })}
              className="num w-full bg-transparent px-2 py-2 text-[1.6rem] font-[520] tracking-[-0.02em]"
              style={{ outline: "none" }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={12000}
            step={10}
            value={Math.min(12000, input.amount)}
            onChange={(e) => set({ amount: Number(e.target.value) })}
            aria-label="Amount, slider"
            className="mt-3 w-full accent-[var(--accent)]"
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Segmented<Payer>
            legend="Paid from"
            he="משולם מ"
            value={input.payer}
            onChange={(v) => set({ payer: v })}
            options={[
              { v: "mine", en: "My money", he: "הכסף שלי" },
              { v: "shared", en: "Shared money", he: "כסף משותף" },
            ]}
          />
          <Segmented<Method>
            legend="Payment"
            he="אמצעי תשלום"
            value={input.method}
            onChange={(v) => set({ method: v })}
            options={[
              { v: "card", en: "Card", he: "אשראי" },
              { v: "bank", en: "Bank transfer", he: "העברה בנקאית" },
            ]}
          />
        </div>

        <div className={`mt-5 ${input.method === "bank" ? "opacity-50" : ""}`}>
          <label htmlFor={instId} className="flex items-baseline justify-between gap-3 text-[0.9rem] font-[540]">
            <span>
              Installments <span className="num font-normal text-ink-2">{input.method === "card" ? input.installments : 1}</span>
            </span>
            <span lang="he" dir="rtl" className="text-[0.85rem] font-normal text-ink-3">
              תשלומים
            </span>
          </label>
          <input
            id={instId}
            type="range"
            min={1}
            max={12}
            step={1}
            disabled={input.method === "bank"}
            value={input.method === "card" ? input.installments : 1}
            onChange={(e) => set({ installments: Number(e.target.value) })}
            aria-valuetext={`${input.installments} ${input.installments === 1 ? "payment" : "payments"}`}
            className="mt-2 w-full accent-[var(--accent)]"
          />
          <p className="t-spec mt-1 text-ink-3">
            {input.method === "bank" ? "Installments are a card feature." : d.n > 1 ? `${d.n} payments of ${ils(d.perPayment)}` : "One payment"}
          </p>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 border-t border-rule pt-4">
          <input
            type="checkbox"
            checked={input.stale}
            onChange={(e) => setInput((s) => ({ ...s, stale: e.target.checked }))}
            className="mt-1 size-4 accent-[var(--accent)]"
          />
          <span className="text-[0.92rem] text-ink-2">
            <span className="font-[540] text-ink">Make the bank feed stale.</span> Pretend the paying account last synced 4 days ago.
          </span>
        </label>
      </div>

      {/* Result */}
      <div className="min-w-0 p-5 md:p-7 lg:col-span-7">
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`Verdict: ${meta.en}. ${d.reasons[0]}`}
        </p>

        <ol className="grid grid-cols-5 gap-px border border-rule bg-rule" aria-label="Possible verdicts">
          {VERDICTS.map((v) => {
            const on = v.v === d.verdict;
            return (
              <li
                key={v.v}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-[52px] flex-col justify-center px-1.5 py-1.5 text-center transition-colors duration-200 ${on ? "bg-ink text-paper" : "bg-paper text-ink-3"}`}
              >
                <span lang="he" dir="rtl" className="text-[0.78rem] leading-tight">
                  {v.he}
                </span>
                <span className="mt-0.5 hidden text-[0.7rem] leading-tight sm:block">{v.en}</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-4" aria-hidden>
          <div className="relative h-[92px] min-w-[220px] flex-1 overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={d.verdict}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.26, ease }}
                className={`absolute inset-0 flex items-center justify-between gap-4 px-5 ${verdictStyle[d.verdict]}`}
              >
                <span lang="he" dir="rtl" className="text-[clamp(1.35rem,3.4vw,2.4rem)] leading-none font-[600]">
                  {meta.he}
                </span>
                <span className="text-[1.2rem] font-[600] tracking-[-0.01em]">{meta.en}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 min-h-[3.2em] text-[1.02rem] leading-snug text-ink">
          {d.reasons.map((r) => (
            <p key={r}>{r}</p>
          ))}
          {d.verdict === "INSUFFICIENT_DATA" && (
            <p className="mt-2 text-ink-2">
              If all data were connected the numbers would say: <strong className="font-[560] text-ink">{indicative.en}</strong>. This is not an
              approval.
            </p>
          )}
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          <Row k="Budget after" he="תקציב אחרי">
            {d.budget.name}: {ils(d.budget.remaining)} to <span className={d.budgetAfter < 0 ? "font-[600]" : ""}>{ils(d.budgetAfter)}</span>
          </Row>
          <Row k="Safety headroom after" he="מרווח ביטחון אחרי">
            {d.account.name}: <span className={d.hr.headroom < 0 ? "font-[600]" : ""}>{ils(d.hr.headroom)}</span>
          </Row>
          <Row k="Next cash shortfall" he="חוסר מזומנים הבא">
            {d.hr.firstShortfall ? `${fmtDate(d.hr.firstShortfall.date)}, ${ils(d.hr.firstShortfall.amount)} short` : "None"}
          </Row>
          <Row k="Savings delay" he="עיכוב בחיסכון">
            {d.goalDelayDays ? `${d.goalDelayDays} days` : "None"}
          </Row>
          {d.cutFrom.length > 0 && (
            <Row k="What to cut" he="על מה לוותר">
              {d.cutFrom.map((c) => `${ils(c.amount)} from ${c.name}`).join(", ")}
            </Row>
          )}
          {d.nextSuitableDate && (
            <Row k="Fits from" he="מתאים החל מ">
              {fmtDate(d.nextSuitableDate)}
            </Row>
          )}
        </dl>

        {/* The installments rule */}
        <div className="mt-6 grid grid-cols-2 gap-px border border-rule bg-rule">
          <div className="bg-raised p-4">
            <p className="text-[0.8rem] text-ink-3">Counts as spending</p>
            <p className="num mt-1 text-[1.5rem] leading-none font-[520] tracking-[-0.02em]">{ils(input.amount)}</p>
            <p className="mt-2 text-[0.85rem] leading-snug text-ink-2">Once, today, against {d.budget.name}.</p>
          </div>
          <div className="bg-raised p-4">
            <p className="text-[0.8rem] text-ink-3">Cash leaves the bank</p>
            <p className="num mt-1 text-[1.5rem] leading-none font-[520] tracking-[-0.02em]">
              {d.n > 1 ? `${ils(d.perPayment)} × ${d.n}` : ils(input.amount)}
            </p>
            <p className="mt-2 text-[0.85rem] leading-snug text-ink-2">
              {d.cashHits.map((h) => fmtDate(h.date)).join(", ")}
              {input.method === "card" ? ", when the card settles on the 10th" : ", by transfer"}
              {d.beyond > 0 ? `. ${d.beyond} more after the 45-day window.` : "."}
            </p>
          </div>
        </div>

        <div className="mt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[0.95rem] font-[540]">
              {d.account.name}, next 45 days{" "}
              <span lang="he" dir="rtl" className="font-normal text-ink-3">
                {d.account.he}
              </span>
            </p>
            <p className="t-spec text-ink-3">as of {fmtDate("2026-11-29")} 2026</p>
          </div>
          <div className="mt-3">
            <CashLine d={d} />
          </div>
        </div>

        {otherBudgets.some((b) => b.addedForDemo) && (
          <p className="t-spec mt-5 text-ink-3">
            Shared · outings ({ils(450)} left) is added to the seeded household so a shared purchase can reach Sacrifice.
          </p>
        )}
      </div>
    </div>
  );
}
