"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SIG } from "./signatures";
import { LINE, SPECIMENS, type Specimen as Spec } from "./sheet";

/*
 * The hero: a specimen sheet. One line set in twelve of Kinetic's signatures.
 * The sheet plays once when it comes into view; hover or focus replays a
 * tile; choosing a tile sets it on the big stage. Reduced motion: settled.
 */

const vars = (s: Spec) => ({ "--g": s.pal.g, "--i": s.pal.i, "--a": s.pal.a, background: s.pal.g, color: s.pal.i }) as CSSProperties;

function Board({ s, run, big }: { s: Spec; run: number; big?: boolean }) {
  const Sig = SIG[s.key];
  return (
    <div aria-hidden className="@container relative h-full w-full overflow-hidden" style={vars(s)}>
      <div className={`absolute inset-0 flex items-center ${big ? "px-[8%]" : "px-[9%]"}`}>
        <div className="w-full" key={run}>
          <Sig text={LINE} still={run === 0} seed={run * 7 + s.key.length} />
        </div>
      </div>
    </div>
  );
}

export function Specimen() {
  const [sel, setSel] = useState(0);
  const [runs, setRuns] = useState<number[]>(() => SPECIMENS.map(() => 0));
  const [bigRun, setBigRun] = useState(0);
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);

  const replay = (k: number) => setRuns((r) => r.map((v, i) => (i === k ? v + 1 : v)));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setBigRun(1);
        SPECIMENS.forEach((_, k) => timers.push(window.setTimeout(() => replay(k), 500 + k * 160)));
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const choose = (k: number) => {
    setSel(k);
    setBigRun((r) => r + 1);
    setSaid(`${SPECIMENS[k].title} on the big stage: ${LINE}`);
  };

  const s = SPECIMENS[sel];
  return (
    <div ref={root}>
      <div className="grid grid-cols-6 gap-px border border-rule-strong bg-rule-strong">
        {/* the big stage */}
        <figure className="col-span-6 flex flex-col bg-paper md:col-span-3 md:row-span-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:flex-1">
            <Board s={s} run={bigRun} big />
          </div>
          <figcaption className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-t border-rule-strong bg-paper px-3 py-2.5">
            <span className="t-label num text-ink-3">{String(sel + 1).padStart(2, "0")}</span>
            <span>
              <span className="font-guest text-[1.15rem] font-[700] text-ink">{s.title}</span>
              <span className="ms-3 text-[0.95rem] text-ink-2">{s.when}</span>
            </span>
          </figcaption>
        </figure>

        {SPECIMENS.map((x, k) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={k === sel}
            aria-label={`${x.title}. Set it on the big stage.`}
            onClick={() => choose(k)}
            onPointerEnter={() => replay(k)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && replay(k)}
            className="group relative flex flex-col bg-paper text-start"
          >
            <span aria-hidden className="pointer-events-none relative block aspect-[4/3] w-full">
              <Board s={x} run={runs[k]} />
              {k === sel && <span aria-hidden className="absolute inset-0 outline-[3px] -outline-offset-[3px] outline-accent outline" />}
            </span>
            <span aria-hidden className="t-label num hidden border-t border-rule px-2 py-1.5 text-ink-3 group-hover:text-ink md:block">
              {String(k + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
