"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Play, Stop } from "@phosphor-icons/react";
import { Code } from "@/components/brand/Marks";
import { Shot } from "@/components/media/Media";
import { LAB, labCode, type LabEntry } from "@/lib/lab";
import { bySlug } from "@/lib/work";
import { asset } from "@/lib/site";
import { IrStage, LoopStage, PuzzleStage, SheetStage, TtsStage, WakeStage, irFrame } from "./stages";

/** The cutting mat: a faint 8 px grid with a stronger line every 64 px. */
export const MAT: CSSProperties = {
  backgroundImage: [
    "linear-gradient(to right, color-mix(in oklab, var(--rule) 45%, transparent) 1px, transparent 1px)",
    "linear-gradient(to bottom, color-mix(in oklab, var(--rule) 45%, transparent) 1px, transparent 1px)",
    "linear-gradient(to right, var(--rule) 1px, transparent 1px)",
    "linear-gradient(to bottom, var(--rule) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "8px 8px, 8px 8px, 64px 64px, 64px 64px",
  backgroundPosition: "-1px -1px",
};

const N = LAB.length;

export function Status({ e, link = true }: { e: LabEntry; link?: boolean }) {
  const to = e.to ? bySlug(e.to) : undefined;
  const word = e.status === "graduated" ? "Graduated to" : e.status === "running" ? "Running, for" : "Shelved, from";
  const dot = e.status === "graduated" ? "bg-ink" : e.status === "running" ? "bg-live" : "border border-ink-3";
  const inner = (
    <>
      <span aria-hidden className={`size-2 shrink-0 ${dot}`} />
      {word}
      {to && (
        <>
          <Code p={to} className="text-ink" />
          <span className="normal-case tracking-normal text-ink">{to.name}</span>
        </>
      )}
    </>
  );
  if (link && to)
    return (
      <Link href={`/work/${to.slug}/`} className="t-label inline-flex items-center gap-2 text-ink-2 underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
        {inner}
      </Link>
    );
  return <span className="t-label inline-flex items-center gap-2 text-ink-2">{inner}</span>;
}

function Cover({ e }: { e: LabEntry }) {
  if (e.stage === "loop")
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={asset(e.poster ?? `/media/${e.loop}-poster.webp`)} alt="" className="absolute inset-0 h-full w-full object-contain" />
    );
  if (e.stage === "puzzle" || e.stage === "sheet")
    return (
      <div className="absolute inset-0 grid place-items-center p-6 opacity-60">
        <Shot k={e.still!} alt="" fit="contain" sizes="(min-width: 1024px) 50vw, 90vw" className="max-h-full w-auto" />
      </div>
    );
  if (e.stage === "ir") {
    const f = irFrame(0x1, 0x2, 24, false, false);
    return (
      <div className="absolute inset-0 grid place-content-center gap-4 p-6 text-center">
        <p className="num font-mono text-[clamp(1rem,4.2vw,1.6rem)] tracking-[0.04em] whitespace-nowrap lg:text-[clamp(1.4rem,2.5vw,2.8rem)] text-ink">
          {f.map((b, i) => (
            <span key={i} className={i === 2 ? "bg-ink px-1 text-paper" : ""}>
              {b.toString(16).padStart(2, "0").toUpperCase()}
              {i < 7 ? " " : ""}
            </span>
          ))}
        </p>
        <p className="t-label text-ink-3">cool · medium · 24°C · byte 2 = 0x30 = 48</p>
      </div>
    );
  }
  if (e.stage === "wake")
    return (
      <div className="absolute inset-0 grid place-content-center gap-5 p-6 text-center">
        <p className="text-[clamp(2.6rem,7vw,5.6rem)] leading-none font-[540] tracking-[-0.04em] text-ink">Hey Ziggy</p>
        <div aria-hidden className="mx-auto flex h-14 items-end gap-[3px]">
          {[2, 3, 5, 4, 8, 15, 31, 52, 71, 84, 90, 88, 62, 30, 12, 6, 4, 3].map((v, i) => (
            <span key={i} className={v >= 65 ? "w-2 bg-ink" : "w-2 bg-rule-strong"} style={{ height: `${Math.max(4, v * 0.6)}px` }} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="absolute inset-0 grid place-content-center gap-4 p-6 text-center">
      <p lang="he" dir="rtl" className="text-[clamp(1.6rem,4vw,3rem)] leading-tight text-ink">
        הדוד יכבה ב-6:30
      </p>
      <p lang="he" dir="rtl" className="text-[clamp(1.1rem,2.4vw,1.7rem)] text-ink-2">
        הדוּד יכבה בשש וחצי
      </p>
    </div>
  );
}

function Live({ e }: { e: LabEntry }) {
  switch (e.stage) {
    case "ir":
      return <IrStage />;
    case "wake":
      return <WakeStage />;
    case "puzzle":
      return <PuzzleStage />;
    case "tts":
      return <TtsStage />;
    case "sheet":
      return <SheetStage />;
    default:
      return <LoopStage src={e.loop!} poster={e.poster} label={e.alt} />;
  }
}

const isField = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));

export function Bench() {
  // Opens on the newest entry, the same order as home's "From the bench".
  const [i, setI] = useState(N - 1);
  const [live, setLive] = useState(false);
  const player = useRef<HTMLElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const e = LAB[i];

  const go = useCallback((n: number, opts: { focusRail?: boolean } = {}) => {
    const k = (n + N) % N;
    setI(k);
    setLive(false); // one live entry at a time: switching unloads the stage
    history.replaceState(null, "", `#${labCode(LAB[k])}`);
    if (opts.focusRail) document.getElementById(`rail-${LAB[k].n}`)?.focus();
  }, []);

  // Deep links (/lab/#L-004 from the home page) and picks from the grid below.
  useEffect(() => {
    const apply = (scroll: boolean) => {
      const m = /^#L-(\d{3})$/.exec(location.hash);
      if (!m) return;
      const k = LAB.findIndex((x) => x.n === Number(m[1]));
      if (k < 0) return;
      setI(k);
      setLive(false);
      if (scroll) player.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    };
    apply(true);
    const onHash = () => apply(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [reduce]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey || isField(ev.target)) return;
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        go(i + 1);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        go(i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);

  // Phone rail scrolls sideways: keep the active entry in view (it opens on the last one).
  useEffect(() => {
    const ol = rail.current;
    const li = ol?.children[i] as HTMLElement | undefined;
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollLeft = li.offsetLeft - ol.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2;
  }, [i]);

  const railKey = (ev: ReactKeyboardEvent) => {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      go(i + 1, { focusRail: true });
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      go(i - 1, { focusRail: true });
    }
  };

  const fade = "motion-safe:animate-[lab-in_320ms_cubic-bezier(0.2,0,0,1)]";

  return (
    <>
      <style>{`@keyframes lab-in{from{opacity:0}to{opacity:1}}`}</style>
      <section ref={player} aria-label="Player" className="scroll-mt-16">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-px border border-rule bg-rule lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Stage */}
          <div className="min-w-0 bg-paper">
            <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-2.5">
              <span className="t-label text-ink">
                {labCode(e)} <span className="text-ink-3">· {e.date}</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="t-label me-2 text-ink-3" aria-live="polite">
                  {i + 1} of {N}
                </span>
                <button type="button" onClick={() => go(i - 1)} aria-label="Previous entry" className="grid size-8 place-items-center border border-rule-strong text-ink-2 hover:border-ink hover:text-ink">
                  <ArrowLeft size={14} aria-hidden />
                </button>
                <button type="button" onClick={() => go(i + 1)} aria-label="Next entry" className="grid size-8 place-items-center border border-rule-strong text-ink-2 hover:border-ink hover:text-ink">
                  <ArrowRight size={14} aria-hidden />
                </button>
              </span>
            </div>
            <div
              key={`${e.n}-${live}`}
              className={`relative ${e.stage === "loop" || !live ? "aspect-[16/10]" : "min-h-[420px] lg:min-h-[540px]"} ${fade}`}
              style={live && e.stage !== "loop" ? undefined : MAT}
            >
              {live ? (
                <Live e={e} />
              ) : (
                <>
                  <Cover e={e} />
                  <button
                    type="button"
                    onClick={() => setLive(true)}
                    className="btn btn-primary absolute bottom-4 start-4 no-underline"
                    aria-label={`Play ${labCode(e)}, ${e.name}`}
                  >
                    <Play size={16} weight="fill" aria-hidden />
                    Play
                  </button>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-4 py-2.5">
              <p className="t-spec text-[0.75rem] text-ink-3">{e.caption}</p>
              {live && (
                <button type="button" onClick={() => setLive(false)} className="t-label inline-flex items-center gap-1.5 text-ink-2 hover:text-ink">
                  <Stop size={12} weight="fill" aria-hidden />
                  Stop
                </button>
              )}
            </div>
          </div>

          {/* Rail */}
          <nav aria-label="Entries" className="bg-paper">
            <p className="t-label hidden border-b border-rule px-4 py-2.5 text-ink-3 lg:block">← → to switch</p>
            <ol ref={rail} className="scroll-x flex lg:block" onKeyDown={railKey}>
              {LAB.map((x, k) => (
                <li key={x.n} className="shrink-0 lg:border-b lg:border-rule lg:last:border-b-0">
                  <button
                    id={`rail-${x.n}`}
                    type="button"
                    onClick={() => go(k)}
                    aria-current={k === i ? "true" : undefined}
                    className={`flex w-full items-baseline gap-3 px-4 py-3 text-start transition-colors ${
                      k === i ? "bg-ink text-paper" : "text-ink-2 hover:bg-plate hover:text-ink"
                    }`}
                  >
                    <span className="num font-mono text-[0.8rem]">{String(x.n).padStart(2, "0")}</span>
                    <span className="hidden min-w-0 flex-1 lg:block">
                      <span className="block text-[0.95rem] leading-snug font-[540]">{x.name}</span>
                      <span className={`t-label mt-0.5 block ${k === i ? "text-paper/70" : "text-ink-3"}`}>
                        {x.date} · {x.status}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Entry anatomy */}
        <div className="grid gap-x-12 gap-y-8 border-x border-b border-rule bg-paper p-5 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label text-ink-3">
              {labCode(e)} · {e.date}
            </p>
            <h2 className="t-h2 mt-3 max-w-[22ch]">{e.name}</h2>
            <p className="t-lead mt-3 max-w-[46ch] text-ink-2">{e.question}</p>
            <div className="mt-5">
              <Status e={e} />
            </div>
          </div>
          <div className="lg:col-span-5">
            <dl className="grid gap-4">
              <div className="border-t border-rule pt-3">
                <dt className="t-label text-ink-3">Runs on</dt>
                <dd className="mt-1">{e.runsOn}</dd>
              </div>
              <div className="border-t border-rule pt-3">
                <dt className="t-label text-ink-3">Made with</dt>
                <dd className="mt-1">{e.madeWith}</dd>
              </div>
            </dl>
            <details className="group mt-5 border-t border-rule pt-3">
              <summary className="t-label flex cursor-pointer list-none items-center justify-between text-ink marker:content-none">
                Notes
                <span aria-hidden className="text-ink-3 group-open:hidden">+</span>
                <span aria-hidden className="hidden text-ink-3 group-open:inline">−</span>
              </summary>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">{e.notes}</p>
              <p className="t-spec mt-3 text-[0.72rem] text-ink-3">{e.sources.join(" · ")}</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}

/** Everything on the bench, dated. Choosing one loads it in the player. */
export function BenchGrid() {
  const pick = (n: number) => {
    history.replaceState(null, "", `#L-${String(n).padStart(3, "0")}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  return (
    <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {LAB.map((e) => (
        <li key={e.n} id={labCode(e)} className="scroll-mt-20 bg-paper">
          <a
            href={`#${labCode(e)}`}
            onClick={(ev) => {
              ev.preventDefault();
              pick(e.n);
            }} className="group flex h-full flex-col p-5">
            <span className="t-label flex justify-between text-ink-3">
              <span>{labCode(e)}</span>
              <span>{e.date}</span>
            </span>
            <span className="mt-6 text-[1.1rem] leading-snug font-[560] tracking-[-0.01em] text-ink group-hover:underline group-hover:decoration-rule-strong group-hover:underline-offset-4">
              {e.name}
            </span>
            <span className="mt-2 text-[0.92rem] text-ink-2">{e.question}</span>
            <span className="mt-auto pt-6">
              <Status e={e} link={false} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
