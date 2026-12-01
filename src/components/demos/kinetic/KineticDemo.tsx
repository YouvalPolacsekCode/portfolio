"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowsClockwise } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import { ANSWERS, SIGS, plain, runs, type Answer, type Sig } from "./answers";
import { SIG } from "./signatures";

/*
 * "Ask it something." Pick a question; the answer's lead is set in a
 * signature on a board, the body written after it, the key phrase circled
 * in highlighter. "Direct it again" re-sets the same words in the next hand.
 * Colours are the world tokens: board black ground, newsprint ink, highlighter.
 */

const BOARD = { "--g": "var(--ink)", "--i": "var(--paper)", "--a": "var(--accent)" } as CSSProperties;
const soft = (pct: number) => `color-mix(in oklab, var(--paper) ${pct}%, var(--ink))`;

/** roughly how long the lead takes, so the body waits for it */
function leadMs(sig: Sig, lead: string) {
  const n = lead.length;
  if (sig === "flap") return 500 + n * 60;
  if (sig === "typewriter") return 200 + n * 40;
  if (sig === "ransom") return 900 + n * 35;
  if (sig === "odometer") return 1300;
  return 600 + n * 45;
}

export function KineticDemo() {
  const [i, setI] = useState(0);
  const [sig, setSig] = useState<Sig>(ANSWERS[0].sig);
  // run 0 is the settled first answer (server render); every play bumps it
  const [run, setRun] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun((r) => (r === 0 ? 1 : r));
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const a = ANSWERS[i];
  const ask = (k: number) => {
    setI(k);
    setSig(ANSWERS[k].sig);
    setRun((r) => r + 1);
  };
  const again = () => {
    const at = SIGS.findIndex((s) => s.key === sig);
    setSig(SIGS[(at + 1) % SIGS.length].key);
    setRun((r) => r + 1);
  };
  const sigName = SIGS.find((s) => s.key === sig)?.name ?? sig;
  const Lead = SIG[sig];

  return (
    <div className="border border-ink bg-paper">
      <div className="flex flex-col gap-3 border-b border-ink p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="grid gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Ask a question">
          {ANSWERS.map((x, k) => (
            <button
              key={x.id}
              type="button"
              onClick={() => ask(k)}
              aria-pressed={k === i}
              className={`flex flex-col items-start border px-3 py-2 text-start transition-colors duration-150 ${
                k === i ? "border-ink bg-accent text-ink" : "border-rule-strong hover:border-ink"
              }`}
            >
              <span className={`t-label ${k === i ? "text-ink" : "text-ink-3"}`}>{x.surface}</span>
              <span className="mt-0.5 text-[0.95rem] leading-snug font-[540]">{x.q}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={again} className="btn btn-primary shrink-0 self-start sm:self-auto">
          <ArrowsClockwise size={16} aria-hidden /> Direct it again
        </button>
      </div>

      <div
        ref={stage}
        className="@container relative aspect-square overflow-hidden bg-ink text-paper sm:aspect-[16/9]"
        style={{ ...BOARD, backgroundImage: `radial-gradient(${soft(12)} 1px, transparent 1px)`, backgroundSize: "22px 22px" }}
      >
        <div aria-hidden key={run} className="absolute inset-0 flex flex-col justify-center px-[7%] py-[9%]">
          <p className="t-label mb-[6%]" style={{ color: soft(65) }}>
            {a.q}
          </p>
          <div className="w-[min(100%,78cqw)] [container-type:inline-size]">
            <Lead text={a.lead} still={run === 0} seed={run * 7 + i} />
          </div>
          <Body a={a} delay={run === 0 ? 0 : leadMs(sig, a.lead) / 1000} still={run === 0} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink px-3 py-2.5 sm:px-4">
        <DemoBadge>Demo answers</DemoBadge>
        <p className="t-label flex items-center gap-2 text-ink">
          <span aria-hidden className="size-2 bg-accent outline outline-1 outline-ink" />
          {sigName}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {`${a.surface} answers, as ${sigName}: ${plain(a)}`}
      </p>
    </div>
  );
}

/* ---------- the body, written after the lead; the starred phrase circled ---------- */

function Body({ a, delay, still }: { a: Answer; delay: number; still: boolean }) {
  const reduce = useReducedMotion();
  const quiet = still || !!reduce;
  let w = 0;
  return (
    <p className="mt-[5%] max-w-[32ch] text-[clamp(1.05rem,2.3cqw,2.3rem)] leading-[1.3] font-[480]" style={{ color: soft(88) }}>
      {runs(a.body).map((r, ri) => {
        const words = r.text.split(/(?<=\s)/);
        const spans = words.map((t, k) => {
          const d = delay + 0.12 * w++;
          return (
            <motion.span
              key={k}
              style={{ whiteSpace: "pre-wrap" }}
              initial={quiet ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: d }}
            >
              {t}
            </motion.span>
          );
        });
        if (!r.star) return <span key={ri}>{spans}</span>;
        return (
          <span key={ri} className="relative inline font-[640] text-paper">
            {spans}
            <Circle delay={delay + 0.12 * w + 0.15} still={quiet} />
          </span>
        );
      })}
    </p>
  );
}

function Circle({ delay, still }: { delay: number; still: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-[6%] -inset-y-[38%] h-[176%] w-[112%] overflow-visible"
    >
      <motion.path
        d="M 18 34 C 10 10, 120 2, 182 14 C 204 22, 196 50, 110 56 C 40 60, 4 48, 14 28 C 20 18, 40 12, 62 10"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={still ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay }}
      />
    </svg>
  );
}
