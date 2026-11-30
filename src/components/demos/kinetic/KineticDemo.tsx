"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowsClockwise } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import {
  ANSWERS,
  SIGS,
  plain,
  rng,
  runs,
  type Answer,
  type Sig,
} from "./answers";

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:./";
const ink = (pct: number) =>
  `color-mix(in oklab, var(--night-ink) ${pct}%, var(--night))`;

/** how long the lead takes, so the body waits for it */
function leadMs(sig: Sig, lead: string) {
  const n = lead.length;
  if (sig === "flap") return 420 + n * 70;
  if (sig === "type") return 200 + n * 55;
  if (sig === "ransom") return 900 + n * 35;
  return 450 + n * 55;
}

export function KineticDemo() {
  const [i, setI] = useState(0);
  const [sig, setSig] = useState<Sig>(ANSWERS[0].sig);
  // run 0 is the settled first answer (server render, no JS); every play bumps it
  const [run, setRun] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  // the first answer plays once when the stage comes into view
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
  const sigName = SIGS.find((s) => s.key === sig)!.name;

  return (
    <div className="border border-rule bg-paper">
      <div className="flex flex-col gap-3 border-b border-rule p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div
          className="grid gap-2 sm:flex sm:flex-wrap"
          role="group"
          aria-label="Ask a question"
        >
          {ANSWERS.map((x, k) => (
            <button
              key={x.id}
              type="button"
              onClick={() => ask(k)}
              aria-pressed={k === i}
              className={`flex flex-col items-start border px-3 py-2 text-start transition-colors duration-150 ${
                k === i
                  ? "border-ink bg-ink text-paper"
                  : "border-rule-strong hover:border-ink"
              }`}
            >
              <span
                className={`t-label ${k === i ? "text-paper/70" : "text-ink-3"}`}
              >
                {x.surface}
              </span>
              <span className="mt-0.5 text-[0.95rem] leading-snug font-[540]">
                {x.q}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={again}
          className="btn btn-ghost shrink-0 self-start sm:self-auto"
        >
          <ArrowsClockwise size={16} aria-hidden /> Direct it again
        </button>
      </div>

      <div
        ref={stage}
        className="relative aspect-square overflow-hidden bg-night text-night-ink sm:aspect-[16/9]"
        style={{
          backgroundImage: `radial-gradient(${ink(9)} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      >
        <div
          aria-hidden
          key={run}
          className="absolute inset-0 flex flex-col justify-center px-[7%] py-[9%]"
        >
          <p
            className="t-label mb-[clamp(2.5rem,7%,4rem)]"
            style={{ color: ink(60) }}
          >
            {a.q}
          </p>
          <Lead sig={sig} text={a.lead} still={run === 0} seed={run * 7 + i} />
          <Body
            a={a}
            delay={run === 0 ? 0 : leadMs(sig, a.lead) / 1000}
            still={run === 0}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-3 py-2.5 sm:px-4">
        <DemoBadge>Demo answers</DemoBadge>
        <p className="t-label flex items-center gap-2 text-ink-2">
          <span aria-hidden className="size-1.5 bg-accent" />
          {sigName}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {`${a.surface} answers, as ${sigName}: ${plain(a)}`}
      </p>
    </div>
  );
}

/* ---------- the lead, in one of four signatures ---------- */

function Lead({
  sig,
  text,
  still,
  seed,
}: {
  sig: Sig;
  text: string;
  still: boolean;
  seed: number;
}) {
  if (sig === "flap") return <Flap text={text} still={still} seed={seed} />;
  if (sig === "type") return <Typewriter text={text} still={still} />;
  if (sig === "ransom") return <Ransom text={text} still={still} seed={seed} />;
  return <Comic text={text} still={still} />;
}

const LEAD = "text-[clamp(2.6rem,8.5vw,8.5rem)] leading-[0.95]";

function Flap({
  text,
  still,
  seed,
}: {
  text: string;
  still: boolean;
  seed: number;
}) {
  const target = text.toUpperCase();
  const [shown, setShown] = useState(target);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (still || reduce) return;
    const r = rng(seed + 11);
    const settle = [...target].map((_, k) => 300 + k * 70 + r() * 160);
    const t0 = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 55) {
        last = now;
        const t = now - t0;
        setShown(
          [...target]
            .map((c, k) =>
              c === " " || t >= settle[k]
                ? c
                : FLAP_CHARS[Math.floor(r() * FLAP_CHARS.length)],
            )
            .join(""),
        );
      }
      if (now - t0 < Math.max(...settle) + 60)
        raf = requestAnimationFrame(tick);
      else setShown(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, still, reduce, seed]);
  const words = target.split(" ");
  const starts = words.map((_, wi) =>
    words.slice(0, wi).reduce((t, w) => t + w.length + 1, 0),
  );
  return (
    <div className="flex flex-wrap gap-x-[0.5em] gap-y-[0.12em] font-mono text-[clamp(1.7rem,5.6vw,5.4rem)] leading-none font-[600]">
      {words.map((w, wi) => {
        const start = starts[wi];
        return (
          <span key={wi} className="flex gap-[0.08em]">
            {[...w].map((_, k) => (
              <span
                key={k}
                className="relative grid h-[1.35em] w-[0.95em] place-items-center"
                style={{ background: ink(13), color: "var(--night-ink)" }}
              >
                {shown[start + k]}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-1/2 h-px"
                  style={{ background: "var(--night)" }}
                />
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
}

function Typewriter({ text, still }: { text: string; still: boolean }) {
  const [n, setN] = useState(still ? text.length : 0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (still) return;
    let k = 0;
    const id = window.setInterval(() => {
      k = reduce ? text.length : k + 1;
      setN(k);
      if (k >= text.length) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [text, still, reduce]);
  return (
    <p className={`font-mono font-[500] tracking-[-0.03em] ${LEAD}`}>
      {text.slice(0, n)}
      {n < text.length && (
        <span className="ms-[0.04em] inline-block h-[0.9em] w-[0.08em] translate-y-[0.1em] bg-accent" />
      )}
    </p>
  );
}

const CHIP = [
  { bg: ink(88), fg: "var(--night)" },
  { bg: ink(28), fg: "var(--night-ink)" },
  { bg: "var(--accent)", fg: "var(--night)" },
  { bg: ink(55), fg: "var(--night)" },
  { bg: "transparent", fg: "var(--night-ink)" },
];
const FACES = [
  "var(--font-sans)",
  "Georgia, 'Times New Roman', serif",
  "var(--font-mono)",
];

function Ransom({
  text,
  still,
  seed,
}: {
  text: string;
  still: boolean;
  seed: number;
}) {
  const r = rng(seed + 3);
  const words = text.split(" ");
  let n = 0;
  return (
    <div className="flex flex-wrap gap-x-[0.35em] gap-y-[0.1em] text-[clamp(2.2rem,7vw,7rem)] leading-none">
      {words.map((w, wi) => (
        <span key={wi} className="flex">
          {[...w].map((c, k) => {
            const idx = n++;
            const chip = CHIP[Math.floor(r() * CHIP.length)];
            const face = FACES[Math.floor(r() * FACES.length)];
            const rot = (r() - 0.5) * 14;
            const up = r() > 0.5;
            const from = {
              x: (r() - 0.5) * 520,
              y: (r() - 0.5) * 360,
              rotate: (r() - 0.5) * 120,
            };
            return (
              <motion.span
                key={k}
                className="inline-block px-[0.08em] py-[0.04em]"
                style={{
                  background: chip.bg,
                  color: chip.fg,
                  fontFamily: face,
                  fontWeight: r() > 0.5 ? 800 : 500,
                }}
                initial={still ? false : { ...from, opacity: 0 }}
                animate={{ x: 0, y: 0, rotate: rot, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 16,
                  delay: 0.15 + idx * 0.035,
                }}
              >
                {up ? c.toUpperCase() : c.toLowerCase()}
              </motion.span>
            );
          })}
        </span>
      ))}
    </div>
  );
}

function Comic({ text, still }: { text: string; still: boolean }) {
  const letters = [...text];
  const burst = Array.from({ length: 28 }, (_, k) => {
    const rr = k % 2 ? 0.62 : 1;
    const t = (k / 28) * Math.PI * 2;
    return `${(50 + Math.cos(t) * 50 * rr).toFixed(2)},${(50 + Math.sin(t) * 50 * rr).toFixed(2)}`;
  }).join(" ");
  return (
    <div className="relative self-start">
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute -inset-x-[18%] -inset-y-[45%] h-[190%] w-[136%]"
        initial={still ? false : { scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
      >
        <polygon points={burst} fill="var(--accent)" />
      </motion.svg>
      <p
        className={`relative italic font-[900] tracking-[-0.02em] ${LEAD}`}
        style={{
          color: "var(--night-ink)",
          WebkitTextStroke: "0.03em var(--night)",
          paintOrder: "stroke fill",
        }}
      >
        {text.split(" ").map((w, wi, all) => {
          const k0 = all.slice(0, wi).reduce((t, x) => t + x.length + 1, 0);
          return (
            <Fragment key={wi}>
              <span className="inline-block whitespace-nowrap">
                {[...w].map((c, j) => {
                  const k = k0 + j;
                  return (
                    <motion.span
                      key={j}
                      className="inline-block"
                      initial={still ? false : { scale: 2.4, opacity: 0 }}
                      animate={{
                        scale: 1,
                        opacity: 1,
                        rotate: k % 2 ? 3 : -4,
                        y: k % 3 === 0 ? -3 : 2,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 18,
                        delay: 0.25 + k * 0.055,
                      }}
                    >
                      {c}
                    </motion.span>
                  );
                })}
              </span>
              {wi < all.length - 1 && " "}
            </Fragment>
          );
        })}
      </p>
      <motion.span
        aria-hidden
        className="absolute -end-[1.2em] -top-[0.9em] px-2 py-1 font-[900] italic text-[clamp(0.9rem,1.8vw,1.3rem)]"
        style={{
          background: "var(--night-ink)",
          color: "var(--night)",
          rotate: 8,
        }}
        initial={still ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 12,
          delay: 0.25 + letters.length * 0.055,
        }}
      >
        POW!
      </motion.span>
    </div>
  );
}

/* ---------- the body, written after the lead; the starred phrase circled ---------- */

function Body({
  a,
  delay,
  still,
}: {
  a: Answer;
  delay: number;
  still: boolean;
}) {
  let w = 0;
  return (
    <p
      className="mt-[5%] max-w-[32ch] text-[clamp(1.05rem,2.3vw,2.3rem)] leading-[1.3] font-[480]"
      style={{ color: ink(88) }}
    >
      {runs(a.body).map((r, ri) => {
        const words = r.text.split(/(?<=\s)/);
        const spans = words.map((t, k) => {
          const d = delay + 0.12 * w++;
          return (
            <motion.span
              key={k}
              style={{ whiteSpace: "pre-wrap" }}
              initial={still ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
                delay: d,
              }}
            >
              {t}
            </motion.span>
          );
        });
        if (!r.star) return <span key={ri}>{spans}</span>;
        return (
          <span
            key={ri}
            className="relative inline font-[640]"
            style={{ color: "var(--night-ink)" }}
          >
            {spans}
            <Circle delay={delay + 0.12 * w + 0.15} still={still} />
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
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1], delay }}
      />
    </svg>
  );
}
