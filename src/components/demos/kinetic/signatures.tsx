"use client";

import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { rng } from "./answers";

/*
 * Kinetic's signatures, redrawn small for the portfolio. Each is one way a
 * line of an answer can arrive. Sizes are in container units (cqw), so the
 * same component sets a thumbnail or a full stage. Every signature takes:
 *   text   the line
 *   still  render the settled frame (server render, reduced motion)
 *   seed   deterministic scatter
 * Colours come from CSS variables the caller sets: --g ground, --i ink, --a accent.
 * The motion descriptions follow web/src/kinetic/director/signatures.ts.
 */

export type SigKey =
  | "flap"
  | "comic"
  | "ransom"
  | "typewriter"
  | "matrix"
  | "odometer"
  | "arc"
  | "ripple"
  | "ticker"
  | "shatter"
  | "swing"
  | "echo";

export interface SigProps {
  text: string;
  still: boolean;
  seed: number;
}

const G = "var(--g)";
const I = "var(--i)";
const A = "var(--a)";
const mix = (pct: number) => `color-mix(in oklab, ${I} ${pct}%, ${G})`;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Letters grouped by word, so a line never breaks inside a word or a figure. k is the index in text. */
function byWord(text: string, f: (c: string, k: number) => ReactNode) {
  const words = text.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((t, w) => t + w.length + 1, 0));
  return words.map((w, wi) => (
    <Fragment key={wi}>
      <span className="inline-block whitespace-nowrap">{[...w].map((c, j) => f(c, starts[wi] + j))}</span>
      {wi < words.length - 1 && " "}
    </Fragment>
  ));
}

function useStill(still: boolean) {
  const reduce = useReducedMotion();
  return still || !!reduce;
}

/* ---------- Split-flap: tiles flip through the drum, in steps ---------- */
const DRUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.";
export function Flap({ text, still, seed }: SigProps) {
  const target = text.toUpperCase();
  const quiet = useStill(still);
  const [shown, setShown] = useState(target);
  useEffect(() => {
    if (quiet) return;
    const r = rng(seed + 11);
    const settle = [...target].map((_, k) => 250 + k * 55 + r() * 220);
    const t0 = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 60) {
        last = now;
        const t = now - t0;
        setShown([...target].map((c, k) => (c === " " || t >= settle[k] ? c : DRUM[Math.floor(r() * DRUM.length)])).join(""));
      }
      if (now - t0 < Math.max(...settle) + 80) raf = requestAnimationFrame(tick);
      else setShown(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, quiet, seed]);
  const words = target.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((t, w) => t + w.length + 1, 0));
  return (
    <div className="flex flex-wrap gap-x-[2.2cqw] gap-y-[1.4cqw] font-mono text-[7.2cqw] leading-none font-[600]">
      {words.map((w, wi) => {
        const start = starts[wi];
        return (
          <span key={wi} className="flex gap-[0.6cqw]">
            {[...w].map((c, k) => {
              const ch = shown[start + k];
              const fig = /[0-9:]/.test(c) && ch === c;
              return (
                <span
                  key={k}
                  className="relative grid h-[1.4em] w-[0.98em] place-items-center"
                  style={{ background: mix(14), color: fig ? A : I }}
                >
                  {ch}
                  <span aria-hidden className="absolute inset-x-0 top-1/2 h-px" style={{ background: G }} />
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
}

/* ---------- Comic panel: a starburst, letters punch in, one badge ---------- */
export function Comic({ text, still }: SigProps) {
  const quiet = useStill(still);
  const burst = Array.from({ length: 26 }, (_, k) => {
    const rr = k % 2 ? 0.66 : 1;
    const t = (k / 26) * Math.PI * 2;
    return `${(50 + Math.cos(t) * 50 * rr).toFixed(2)},${(50 + Math.sin(t) * 50 * rr).toFixed(2)}`;
  }).join(" ");
  const words = text.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((t, w) => t + w.length, 0));
  return (
    <div className="relative w-fit">
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute -inset-x-[10%] -inset-y-[40%] h-[180%] w-[120%]"
        initial={quiet ? false : { scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
      >
        <polygon points={burst} fill={A} />
      </motion.svg>
      <p
        className="relative text-[11cqw] leading-[0.95] font-[800] italic tracking-[-0.02em]"
        style={{ color: G, WebkitTextStroke: `0.05em ${I}`, paintOrder: "stroke fill", textShadow: `0.06em 0.06em 0 ${I}` }}
      >
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {[...w].map((c, j) => {
                const n = starts[wi] + j;
                return (
                  <motion.span
                    key={j}
                    className="inline-block"
                    initial={quiet ? false : { scale: 2.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, rotate: n % 2 ? 3 : -4, y: n % 3 === 0 ? "-0.04em" : "0.03em" }}
                    transition={{ type: "spring", stiffness: 420, damping: 17, delay: 0.2 + n * 0.045 }}
                  >
                    {c}
                  </motion.span>
                );
              })}
            </span>
            {wi < words.length - 1 && " "}
          </Fragment>
        ))}
      </p>
      <motion.span
        aria-hidden
        className="absolute -end-[2%] -top-[38%] px-[1.4cqw] py-[0.6cqw] text-[3.4cqw] font-[900] italic"
        style={{ background: I, color: G, rotate: 8 }}
        initial={quiet ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 12, delay: 0.2 + text.length * 0.045 }}
      >
        POW!
      </motion.span>
    </div>
  );
}

/* ---------- Magazine letters: chips cut from paper fly into the line ---------- */
const FACES = ["var(--font-guest)", "Georgia, 'Times New Roman', serif", "var(--font-mono)"];
export function Ransom({ text, still, seed }: SigProps) {
  const quiet = useStill(still);
  const r = rng(seed + 3);
  const chips = [
    { bg: I, fg: G },
    { bg: mix(18), fg: I },
    { bg: A, fg: G },
    { bg: "transparent", fg: I },
    { bg: mix(55), fg: G },
  ];
  const words = text.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((t, w) => t + w.length, 0));
  return (
    <div className="flex flex-wrap gap-x-[2cqw] gap-y-[1cqw] text-[9.5cqw] leading-none">
      {words.map((w, wi) => (
        <span key={wi} className="flex">
          {[...w].map((c, k) => {
            const idx = starts[wi] + k;
            const chip = chips[Math.floor(r() * chips.length)];
            const face = FACES[Math.floor(r() * FACES.length)];
            const rot = (r() - 0.5) * 14;
            const up = r() > 0.45;
            const heavy = r() > 0.5;
            const from = { x: `${(r() - 0.5) * 220}%`, y: `${(r() - 0.5) * 260}%`, rotate: (r() - 0.5) * 120 };
            return (
              <motion.span
                key={k}
                className="inline-block px-[0.08em] py-[0.04em]"
                style={{ background: chip.bg, color: chip.fg, fontFamily: face, fontWeight: heavy ? 800 : 500 }}
                initial={quiet ? false : { ...from, opacity: 0 }}
                animate={{ x: 0, y: 0, rotate: rot, opacity: 1 }}
                transition={{ type: "spring", stiffness: 130, damping: 15, delay: 0.1 + idx * 0.035 }}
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

/* ---------- Typewriter: letter by letter, a cursor that blinks and goes ---------- */
export function Typewriter({ text, still }: SigProps) {
  const quiet = useStill(still);
  const [n, setN] = useState(quiet ? text.length : 0);
  useEffect(() => {
    if (quiet) return;
    let k = 0;
    const id = window.setInterval(() => {
      k += 1;
      setN(k);
      if (k >= text.length) window.clearInterval(id);
    }, 40);
    return () => window.clearInterval(id);
  }, [text, quiet]);
  return (
    <p className="font-mono text-[8.5cqw] leading-[1.1] font-[500] tracking-[-0.03em]" style={{ color: I }}>
      {text.slice(0, n)}
      <span
        aria-hidden
        className="ms-[0.05em] inline-block h-[0.9em] w-[0.1em] translate-y-[0.12em]"
        style={{ background: I, opacity: n < text.length ? 1 : 0, transition: "opacity 300ms 600ms" }}
      />
    </p>
  );
}

/* ---------- Matrix rain: glyphs fall, the line resolves from the centre out ---------- */
const RAIN = "アイウエオカキクケコサシスセソ0123456789:.";
export function Matrix({ text, still, seed }: SigProps) {
  const quiet = useStill(still);
  const chars = [...text];
  const [shown, setShown] = useState(text);
  const [rainOn, setRainOn] = useState(!quiet);
  useEffect(() => {
    if (quiet) return;
    const r = rng(seed + 5);
    const mid = (chars.length - 1) / 2;
    const at = chars.map((_, k) => 500 + Math.abs(k - mid) * 70 + r() * 120);
    const t0 = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 70) {
        last = now;
        const t = now - t0;
        setShown(chars.map((c, k) => (c === " " || t >= at[k] ? c : RAIN[Math.floor(r() * RAIN.length)])).join(""));
      }
      if (now - t0 < Math.max(...at) + 600) raf = requestAnimationFrame(tick);
      else {
        setShown(text);
        setRainOn(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // chars derives from text
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, quiet, seed]);
  const cols = 14;
  const r = rng(seed + 9);
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute -inset-[30%] flex justify-between overflow-hidden font-mono text-[3.4cqw] leading-[1.05]" style={{ opacity: rainOn ? 0.45 : 0, transition: "opacity 700ms" }}>
        {Array.from({ length: cols }, (_, c) => (
          <motion.span
            key={c}
            className="block w-[1ch] break-all"
            style={{ color: I }}
            initial={{ y: "-60%" }}
            animate={rainOn ? { y: "10%" } : undefined}
            transition={{ duration: 1.6 + r() * 1.2, ease: "linear", repeat: Infinity }}
          >
            {Array.from({ length: 22 }, () => RAIN[Math.floor(r() * RAIN.length)]).join("")}
          </motion.span>
        ))}
      </div>
      <p className="relative font-mono text-[8cqw] leading-[1.1] font-[600]" style={{ color: I, textShadow: `0 0 0.35em ${mix(60)}` }}>
        {shown}
      </p>
    </div>
  );
}

/* ---------- Odometer: each digit a wheel, the units wheel turns longest ---------- */
export function Odometer({ text, still }: SigProps) {
  const quiet = useStill(still);
  const chars = [...text];
  const digits = chars.map((c, k) => (/[0-9]/.test(c) ? k : -1)).filter((k) => k >= 0);
  return (
    <p className="text-[10cqw] leading-none font-[700] tracking-[-0.03em]" style={{ color: I }}>
      {byWord(text, (c, k) => {
        const di = digits.indexOf(k);
        if (di < 0) return <span key={k} style={{ whiteSpace: "pre" }}>{c}</span>;
        const d = Number(c);
        const turns = 1 + di; // the last wheel turns most
        const strip = Array.from({ length: turns * 10 + d + 1 }, (_, n) => n % 10);
        return (
          <span key={k} className="relative inline-block h-[1em] overflow-hidden align-baseline" style={{ color: A }}>
            <span className="invisible">{c}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col"
              initial={quiet ? false : { y: "0em" }}
              animate={{ y: `-${(strip.length - 1)}em` }}
              transition={{ duration: 1.1 + di * 0.35, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              {strip.map((n, j) => (
                <span key={j} className="block h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}

/* ---------- Arc: letters slide in along an arch, then it flattens ---------- */
export function Arc({ text, still }: SigProps) {
  const quiet = useStill(still);
  const chars = [...text];
  const n = chars.length;
  return (
    <p className="text-[9.5cqw] leading-none font-[700] tracking-[-0.02em]" style={{ color: I }}>
      {byWord(text, (c, k) => {
        const u = (k / Math.max(1, n - 1)) * 2 - 1; // -1..1
        const lift = (1 - u * u) * 0.9; // em
        return (
          <motion.span
            key={k}
            className="inline-block"
            style={{ whiteSpace: "pre", color: /[0-9:]/.test(c) ? A : undefined }}
            initial={quiet ? false : { x: "4em", y: `${-lift}em`, rotate: u * 22, opacity: 0 }}
            animate={{ x: 0, y: [`${-lift}em`, `${-lift}em`, "0em"], rotate: [u * 22, u * 22, 0], opacity: 1 }}
            transition={{ duration: 1.5, times: [0, 0.6, 1], ease: EASE, delay: k * 0.04 }}
          >
            {c}
          </motion.span>
        );
      })}
    </p>
  );
}

/* ---------- Ripple: a wave of weight runs through the letters, twice ---------- */
export function Ripple({ text, still }: SigProps) {
  const quiet = useStill(still);
  return (
    <p className="font-guest text-[10cqw] leading-none tracking-[-0.02em]" style={{ color: I }}>
      {byWord(text, (c, k) => (
        <motion.span
          key={k}
          className="inline-block"
          style={{ whiteSpace: "pre", fontWeight: 300 } as CSSProperties}
          initial={false}
          animate={quiet ? { fontWeight: 300 } : { fontWeight: [300, 800, 300, 800, 300] }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 + k * 0.05 }}
        >
          {c}
        </motion.span>
      ))}
    </p>
  );
}

/* ---------- Ticker: a ribbon sweeps in, the line rides it, the ribbon thins to a rule ---------- */
export function Ticker({ text, still }: SigProps) {
  const quiet = useStill(still);
  return (
    <div className="relative inline-block">
      <motion.span
        aria-hidden
        className="absolute inset-x-[-4%] bottom-0 origin-left"
        style={{ background: A }}
        initial={quiet ? false : { scaleX: 0, height: "100%" }}
        animate={{ scaleX: 1, height: ["100%", "100%", "8%"] }}
        transition={{ duration: 1.6, times: [0, 0.55, 1], ease: EASE }}
      />
      <motion.p
        className="relative px-[1.5cqw] text-[8.5cqw] leading-[1.15] font-[700] tracking-[-0.02em]"
        style={{ color: I }}
        initial={quiet ? false : { x: "60%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
      >
        {text}
      </motion.p>
    </div>
  );
}

/* ---------- Shatter: slices shifted sideways slide back into register ---------- */
export function Shatter({ text, still }: SigProps) {
  const quiet = useStill(still);
  const slices = 5;
  const cls = "text-[9.5cqw] leading-[1.05] font-[800] tracking-[-0.025em]";
  return (
    <div className="relative" style={{ color: I }}>
      <p className={`${cls} invisible`}>{text}</p>
      {Array.from({ length: slices }, (_, k) => {
        const top = (k / slices) * 100;
        const bot = 100 - ((k + 1) / slices) * 100;
        return (
          <motion.p
            key={k}
            aria-hidden
            className={`${cls} absolute inset-0`}
            style={{ clipPath: `inset(${top}% 0 ${bot}% 0)` }}
            initial={quiet ? false : { x: `${(k % 2 ? 1 : -1) * (12 + k * 4)}%`, filter: "blur(3px)", opacity: 0.4 }}
            animate={{ x: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 + k * 0.12 }}
          >
            {text}
          </motion.p>
        );
      })}
    </div>
  );
}

/* ---------- Swing: letters drop in hung from the top edge and settle ---------- */
export function Swing({ text, still }: SigProps) {
  const quiet = useStill(still);
  return (
    <p className="text-[10cqw] leading-none font-[700] tracking-[-0.02em]" style={{ color: I, perspective: "600px" }}>
      {byWord(text, (c, k) => (
        <motion.span
          key={k}
          className="inline-block origin-top"
          style={{ whiteSpace: "pre" }}
          initial={quiet ? false : { rotateX: -100, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 6, delay: 0.1 + k * 0.06 }}
        >
          {c}
        </motion.span>
      ))}
    </p>
  );
}

/* ---------- Echo: lighter copies slide in below, then collapse into one ---------- */
export function Echo({ text, still }: SigProps) {
  const quiet = useStill(still);
  const cls = "text-[9cqw] leading-[1.05] font-[800] tracking-[-0.025em]";
  return (
    <div className="relative">
      {[3, 2, 1].map((k) => (
        <motion.p
          key={k}
          aria-hidden
          className={`${cls} absolute inset-x-0 top-0`}
          style={{ color: mix(100 - k * 25) }}
          initial={quiet ? false : { y: `${k * 105}%`, opacity: 0 }}
          animate={quiet ? { opacity: 0 } : { y: [`${k * 105}%`, `${k * 105}%`, "0%"], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, times: [0, 0.45, 1], ease: EASE, delay: k * 0.12 }}
        >
          {text}
        </motion.p>
      ))}
      <motion.p
        className={`${cls} relative`}
        style={{ color: I }}
        initial={quiet ? false : { scale: 1 }}
        animate={quiet ? undefined : { scale: [1, 1, 1.06, 1] }}
        transition={{ duration: 2, times: [0, 0.8, 0.9, 1] }}
      >
        {text}
      </motion.p>
    </div>
  );
}

export const SIG: Record<SigKey, (p: SigProps) => React.JSX.Element> = {
  flap: Flap,
  comic: Comic,
  ransom: Ransom,
  typewriter: Typewriter,
  matrix: Matrix,
  odometer: Odometer,
  arc: Arc,
  ripple: Ripple,
  ticker: Ticker,
  shatter: Shatter,
  swing: Swing,
  echo: Echo,
};
