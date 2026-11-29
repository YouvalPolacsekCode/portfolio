"use client";

import { useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { Check, LockSimple, X, ArrowRight } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import { CLAIMS, DRAFT, scan } from "./factual";

const STEPS = ["Facts", "Factual gate", "Hebrew gate", "Five screens"] as const;

/**
 * The pipeline's quality gates on one fictional business: the facts card,
 * the factual gate (ported from the product), the Hebrew gate's
 * stricter-wins verdict, and the five-viewport render check.
 */
export function Gates() {
  const [step, setStep] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const go = (n: number) => {
    const k = (n + STEPS.length) % STEPS.length;
    setStep(k);
    tabs.current[k]?.focus();
  };

  return (
    <div className="border border-rule bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule p-4 md:px-6">
        <p className="font-[540]">
          Gates on <span lang="he" dir="rtl">פנצ׳ריית עזרא</span>, a fictional tyre shop
        </p>
        <DemoBadge>Fictional business and claims</DemoBadge>
      </div>

      <div
        role="tablist"
        aria-label="Quality gates"
        className="scroll-x flex border-b border-rule"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(step + 1);
          else if (e.key === "ArrowLeft") go(step - 1);
          else return;
          e.preventDefault();
        }}
      >
        {STEPS.map((s, n) => (
          <button
            key={s}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            role="tab"
            id={`${base}-t${n}`}
            aria-selected={step === n}
            aria-controls={`${base}-p`}
            tabIndex={step === n ? 0 : -1}
            onClick={() => setStep(n)}
            className={`relative flex shrink-0 items-center gap-2 border-e border-rule px-4 py-3 text-[0.92rem] font-[520] transition-colors ${
              step === n ? "bg-raised text-ink" : "text-ink-2 hover:bg-raised"
            }`}
          >
            <span className="t-spec text-ink-3">{n + 1}</span>
            {s}
            {step === n && <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[3px] bg-accent" />}
          </button>
        ))}
      </div>

      <div id={`${base}-p`} role="tabpanel" aria-labelledby={`${base}-t${step}`} className="p-4 md:p-6">
        {step === 0 && <Facts />}
        {step === 1 && <Factual />}
        {step === 2 && <Hebrew />}
        {step === 3 && <Screens />}
        <div className="mt-6 flex justify-end border-t border-rule pt-4">
          {step < STEPS.length - 1 ? (
            <button type="button" className="btn btn-ghost h-10" onClick={() => go(step + 1)}>
              Next gate: {STEPS[step + 1]} <ArrowRight size={15} aria-hidden />
            </button>
          ) : (
            <button type="button" className="btn btn-ghost h-10" onClick={() => go(0)}>
              Start again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Facts() {
  return (
    <div>
      <p className="max-w-[60ch] text-ink-2">
        A fact reaches a page only as a VERIFIED claim with a source. Everything below is what the copy is allowed to say.
      </p>
      <ul className="mt-5 grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {CLAIMS.map((c, n) => (
          <motion.li
            key={c.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: n * 0.06, duration: 0.25 }}
            className={`bg-paper p-4 ${n === CLAIMS.length - 1 && CLAIMS.length % 2 ? "sm:col-span-2" : ""}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="t-spec text-ink-3">
                {c.id} · {c.label}
              </span>
              <span className="t-spec inline-flex items-center gap-1 bg-accent px-1.5 text-night">
                <Check size={12} weight="bold" aria-hidden /> VERIFIED
              </span>
            </div>
            <p lang="he" dir="rtl" className="mt-2 text-[1.05rem] text-ink">
              {c.text}
            </p>
            <p className="t-spec mt-1 text-ink-3">source: {c.source}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Verdict({ issues }: { issues: ReturnType<typeof scan> }) {
  return issues.length === 0 ? (
    <span className="t-spec inline-flex items-center gap-1 text-ink">
      <Check size={13} weight="bold" aria-hidden className="text-accent" /> passes
    </span>
  ) : (
    <span className="t-spec inline-flex items-center gap-1 text-ink">
      <X size={13} weight="bold" aria-hidden /> blocked
    </span>
  );
}

function Factual() {
  const [own, setOwn] = useState("המחיר הכי זול בעיר");
  const ownIssues = scan(own);
  const blocked = DRAFT.filter((l) => scan(l.he).length > 0).length;
  return (
    <div>
      <p className="max-w-[60ch] text-ink-2">
        The copy model wrote six lines. The gate is deterministic: it blocks superlatives, guarantees, prices and any number
        of two digits or more that no claim backs. {blocked} of 6 lines are blocked.
      </p>
      <ol className="mt-5 border-t border-rule">
        {DRAFT.map((l, n) => {
          const issues = scan(l.he);
          const bad = issues.length > 0;
          return (
            <li key={l.he} className="grid gap-x-6 gap-y-1 border-b border-rule py-3 md:grid-cols-[1fr_14rem]">
              <div className="min-w-0">
                <p lang="he" dir="rtl" className={`relative inline-block text-[1.08rem] ${bad ? "text-ink-3" : "text-ink"}`}>
                  {l.he}
                  {bad && (
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 top-1/2 h-[2px] origin-right bg-ink"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.15 + n * 0.12, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                    />
                  )}
                </p>
                <p className="text-[0.88rem] text-ink-3">{l.en}</p>
              </div>
              <div className="flex flex-wrap items-start gap-1.5 md:justify-end">
                <Verdict issues={issues} />
                {bad && <span className="sr-only">: {issues.map((i) => `${i.kind} "${i.match}"`).join(", ")}</span>}
                {issues.map((i) => (
                  <span key={i.kind + i.match} aria-hidden className="t-spec border border-rule-strong px-1.5 text-ink-2">
                    {i.kind}: <span lang="he">{i.match}</span>
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 bg-plate p-4">
        <label htmlFor="ss-own" className="font-[540]">
          Write your own line
        </label>
        <p className="text-[0.88rem] text-ink-3">Hebrew works best. Try a price, a guarantee or a year.</p>
        <input
          id="ss-own"
          lang="he"
          dir="rtl"
          value={own}
          onChange={(e) => setOwn(e.target.value)}
          className="mt-3 h-11 w-full border border-rule-strong bg-paper px-3 text-[1.05rem] text-ink outline-none focus-visible:border-ink"
        />
        <div className="mt-3 flex flex-wrap gap-1.5" aria-live="polite">
          <Verdict issues={ownIssues} />
          {ownIssues.map((i) => (
            <span key={i.kind + i.match} className="t-spec border border-rule-strong px-1.5 text-ink-2">
              {i.kind}: <span lang="he">{i.match}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const CHAIN = [
  { k: "Copy deck", d: "Written first. The page may use only its words." },
  { k: "Code rules + hspell", d: "Spelling, punctuation, numbers." },
  { k: "hebrew_editor", d: "Opus 5.5. Changes as little as it can; numbers are locked." },
  { k: "Two checkers", d: "Sonnet 5.5 and Opus 5.5. The stricter verdict wins." },
];

function Hebrew() {
  const [strict, setStrict] = useState(false);
  const verdicts = [
    { m: "Sonnet 5.5", v: "PASS" },
    { m: "Opus 5.5", v: strict ? "STOP" : "PASS" },
  ];
  const stop = verdicts.some((v) => v.v === "STOP");
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <ol className="border-t border-rule">
          {CHAIN.map((c, n) => (
            <li key={c.k} className="grid grid-cols-[2rem_1fr] border-b border-rule py-3">
              <span className="t-spec text-ink-3">{n + 1}</span>
              <span>
                <span className="font-[540] text-ink">{c.k}</span>
                <span className="block text-[0.92rem] text-ink-2">{c.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[0.92rem] text-ink-2">
          In the measured run the editor changed 3.3% of lines and left 96.7% alone.
        </p>
      </div>
      <div>
        <p className="t-spec text-ink-3">Editor diff</p>
        <div lang="he" dir="rtl" className="mt-2 border border-rule">
          <p className="bg-plate px-3 py-2 text-[1.05rem] text-ink-3 line-through decoration-1">פנצ&apos;ריית עזרא, חולון</p>
          <p className="bg-accent-wash px-3 py-2 text-[1.05rem] text-ink">פנצ׳ריית עזרא, חולון</p>
        </div>
        <p className="mt-2 text-[0.88rem] text-ink-3">A typed apostrophe becomes a proper geresh (׳). Nothing else moves.</p>
        <div lang="he" dir="rtl" className="mt-3 flex flex-wrap gap-2">
          {["4.7", "112", "07:30"].map((n) => (
            <span key={n} className="t-spec inline-flex items-center gap-1 border border-rule-strong px-1.5 text-ink">
              <LockSimple size={12} aria-hidden /> {n}
            </span>
          ))}
          <span lang="en" dir="ltr" className="t-spec text-ink-3">
            locked numbers
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px border border-rule bg-rule">
          {verdicts.map((v) => (
            <div key={v.m} className="bg-paper p-3">
              <p className="t-spec text-ink-3">checker · {v.m}</p>
              <p className={`mt-1 text-[1.2rem] font-[560] ${v.v === "STOP" ? "text-ink underline decoration-accent decoration-2 underline-offset-4" : "text-ink"}`}>
                {v.v}
              </p>
            </div>
          ))}
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-2 text-[0.92rem] text-ink-2">
          <input type="checkbox" checked={strict} onChange={(e) => setStrict(e.target.checked)} className="size-4 accent-[var(--accent)]" />
          Let one checker object
        </label>
        <p aria-live="polite" className={`mt-3 border-s-[3px] px-3 py-2 ${stop ? "border-ink bg-plate" : "border-accent bg-accent-wash"}`}>
          {stop ? (
            <>
              <strong className="font-[560]">STOP.</strong> The stricter verdict wins, so a person has to edit before anything moves on.
            </>
          ) : (
            <>
              <strong className="font-[560]">PASS.</strong> Both checkers agree; the copy goes on to the build gates.
            </>
          )}
        </p>
      </div>
    </div>
  );
}

const WIDTHS = [360, 390, 768, 1280, 1440];
const CHECKS = ["Screenshot", "axe", "Lighthouse", "DOM metrics"];

function Screens() {
  const [looked, setLooked] = useState(false);
  return (
    <div>
      <p className="max-w-[62ch] text-ink-2">
        Playwright renders every page at five widths. Compiling is not QA: the gate stays open until someone has looked at the
        screenshots.
      </p>
      <ul className="mt-5 space-y-2">
        {WIDTHS.map((w, n) => (
          <li key={w} className="grid grid-cols-[3.5rem_1fr] items-center gap-3">
            <span className="t-spec text-ink">{w}</span>
            <div className="relative h-8 border border-rule bg-plate">
              <motion.div
                className="absolute inset-y-0 start-0 flex items-center justify-end gap-1 bg-accent-wash pe-2"
                initial={{ width: 0 }}
                animate={{ width: `${(w / 1440) * 100}%` }}
                transition={{ delay: n * 0.12, duration: 0.45, ease: [0.2, 0, 0, 1] }}
              >
                <Check size={13} weight="bold" aria-hidden className="text-ink" />
              </motion.div>
            </div>
          </li>
        ))}
      </ul>
      <p className="t-spec mt-3 text-ink-3">{CHECKS.join(" · ")} at every width</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" aria-pressed={looked} onClick={() => setLooked((v) => !v)} className={`btn h-10 ${looked ? "btn-primary" : "btn-ghost"}`}>
          {looked ? <Check size={15} aria-hidden /> : null} I looked at all five
        </button>
        <p aria-live="polite" className="text-ink-2">
          {looked ? "All gates passed. The founder can send the link." : "Waiting for a person to look."}
        </p>
      </div>
    </div>
  );
}
