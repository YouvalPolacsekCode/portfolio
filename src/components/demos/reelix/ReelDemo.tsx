"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { Check, Pause, Play, SpeakerHigh, SpeakerSlash, X } from "@phosphor-icons/react";
import { asset } from "@/lib/site";
import { DemoBadge } from "@/components/site/Bits";
import { REVIEW, CLIPS } from "./review";

type Mode = "raw" | "reel";

/* The review's own thresholds (scripts/review-video.mjs). */
const DARK = 40;
const BRIGHT = 215;
const rawTotal = CLIPS.reduce((s, c) => s + c.sec, 0);

/** Plays while on screen, never autoplays under reduced motion. */
function useAutoplay(ref: React.RefObject<HTMLVideoElement | null>, active: boolean) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!active) {
      v.pause();
      return;
    }
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ref, active, reduce]);
}

/**
 * Before and after: the raw test footage against the 9:16 reel Reelix's AI
 * editor cut from it, beside the QC report measured on the rendered file.
 */
export function ReelDemo() {
  const [mode, setMode] = useState<Mode>("raw");
  const [ran, setRan] = useState(false);
  const [runId, setRunId] = useState(0);
  const [shot, setShot] = useState(-1);
  const progress = useMotionValue(0);

  const choose = (m: Mode) => {
    setMode(m);
    if (m === "reel" && !ran) {
      setRan(true);
      setRunId((n) => n + 1);
    }
  };

  return (
    <div className="grid gap-px border border-rule bg-rule lg:grid-cols-12">
      <div className="min-w-0 bg-paper p-4 md:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Footage" className="flex border border-rule-strong">
            {(
              [
                ["raw", "Raw footage"],
                ["reel", "Edited reel"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => choose(id)}
                className={`h-10 border-e border-rule-strong px-4 text-[0.92rem] font-[520] last:border-e-0 transition-colors ${
                  mode === id ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-raised"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <DemoBadge>Test project. Commons footage</DemoBadge>
        </div>

        <p lang="he" dir="rtl" className="mt-5 border-s-[3px] border-accent bg-accent-wash px-3 py-2 text-[1.02rem] text-ink">
          תעשה ריל של 25 שניות לאינסטגרם לבית הקפה שלנו &apos;זיגי&apos;. שיהיה אנרגטי ומזמין, עם כתוביות בעברית, מוזיקה קצבית
          וקריאה לפעולה בסוף.
        </p>
        <p className="mt-1 text-[0.88rem] text-ink-3">
          The whole brief: &quot;Make a 25-second Instagram reel for our café, Ziggy. Energetic and inviting, Hebrew captions, upbeat
          music and a call to action at the end.&quot;
        </p>

        <p className="sr-only" aria-live="polite">
          {mode === "raw"
            ? `Raw footage: ${CLIPS.length} clips and a photo, ${rawTotal.toFixed(1)} seconds.`
            : `Edited reel: ${REVIEW.duration} seconds, ${REVIEW.pacing.shots} shots.`}
        </p>

        <div className="mt-5">{mode === "raw" ? <Raw /> : <Reel progress={progress} onShot={setShot} />}</div>
      </div>

      <div className="min-w-0 bg-plate p-4 md:p-6 lg:col-span-5">
        <Qc key={runId} run={ran} onRun={() => { setRan(true); setRunId((n) => n + 1); }} shot={mode === "reel" ? shot : -1} progress={progress} />
      </div>
    </div>
  );
}

function Raw() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useAutoplay(ref, true);
  return (
    <div>
      {/* The before-after loop, cropped to its raw-footage panel. */}
      <div className="relative aspect-video overflow-hidden bg-night">
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          poster={asset("/media/reelix/before-after-poster.webp")}
          aria-label="The raw test clips playing one after another, including a dark take and a blurry take"
          className="absolute max-w-none"
          style={{ width: "181.82%", left: "-6.82%", top: "-56.97%" }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={asset("/media/reelix/before-after.webm")} type="video/webm" />
          <source src={asset("/media/reelix/before-after.mp4")} type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            if (v.paused) v.play().catch(() => {});
            else v.pause();
          }}
          className="t-label absolute bottom-3 start-3 inline-flex items-center gap-1.5 bg-night px-2.5 py-1.5 text-night-ink"
        >
          {playing ? <Pause size={12} aria-hidden /> : <Play size={12} aria-hidden />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <p className="font-[540]">
          {CLIPS.length} clips and a photo, {Math.floor(rawTotal / 60)} min {Math.round(rawTotal % 60)} s
        </p>
        <p className="t-spec text-ink-3">16:9 · mean luma</p>
      </div>
      <ul className="mt-2 grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {CLIPS.map((c) => {
          const bad = c.luma < DARK || c.luma > BRIGHT;
          return (
            <li key={c.name} className={`flex min-w-0 items-center gap-3 px-3 py-2 ${bad ? "bg-accent-wash" : "bg-paper"}`}>
              <span className="min-w-0 flex-1 truncate t-spec text-ink">{c.name}.mp4</span>
              <span className="t-spec text-ink-3">{c.sec.toFixed(1)} s</span>
              <span className="relative h-2 w-12 bg-plate" aria-hidden>
                <span className="absolute inset-y-0 start-0 bg-ink-3" style={{ width: `${(c.luma / 255) * 100}%` }} />
              </span>
              <span className={`t-spec w-7 text-end ${bad ? "font-[600] text-ink" : "text-ink-3"}`}>{c.luma}</span>
            </li>
          );
        })}
        <li className="flex min-w-0 items-center gap-3 bg-paper px-3 py-2">
          <span className="t-spec min-w-0 flex-1 truncate text-ink">dish-photo.jpg</span>
          <span className="t-spec text-ink-3">photo</span>
        </li>
      </ul>
      <p className="mt-3 text-[0.92rem] text-ink-2">
        The footage includes a deliberately dark take. The review flags anything under mean luma {DARK}; <span className="t-spec">machine-dark</span>{" "}
        measures 16 and stays out of the cut.
      </p>
    </div>
  );
}

function Reel({
  progress,
  onShot,
}: {
  progress: MotionValue<number>;
  onShot: (n: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  useAutoplay(ref, true);

  // Drive the playhead from the video clock without per-frame React state.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let raf = 0;
    let last = -1;
    const tick = () => {
      const t = v.currentTime;
      progress.set(t / REVIEW.duration);
      const n = REVIEW.shots.findIndex((s) => t >= s.start && t < s.start + s.len);
      if (n !== last) {
        last = n;
        onShot(n);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      onShot(-1);
    };
  }, [progress, onShot]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="grid items-end gap-5 sm:grid-cols-[minmax(0,15rem)_1fr]">
      <div className="mx-auto w-full max-w-[15rem] border border-rule-strong bg-night p-[5px]">
        <div className="relative aspect-[9/16] overflow-hidden">
          <video
            ref={ref}
            muted={muted}
            loop
            playsInline
            preload="none"
            poster={asset("/media/reelix/cafe-reel-9x16-poster.webp")}
            aria-label="The 25 second 9:16 reel with Hebrew captions, cut by Reelix's AI editor"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={asset("/media/reelix/cafe-reel-9x16.webm")} type="video/webm" />
            <source src={asset("/media/reelix/cafe-reel-9x16.mp4")} type="video/mp4" />
          </video>
        </div>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={toggle} className="btn btn-ghost h-10">
            {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" aria-pressed={!muted} onClick={() => setMuted((m) => !m)} className="btn btn-ghost h-10">
            {muted ? <SpeakerSlash size={15} aria-hidden /> : <SpeakerHigh size={15} aria-hidden />}
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-px border border-rule bg-rule">
          {[
            ["Length", `${REVIEW.duration} s`],
            ["Frame", `${REVIEW.video.size.replace("x", "×")}`],
            ["Shots", `${REVIEW.pacing.shots}, avg ${REVIEW.pacing.avgShot} s`],
            ["Captions", `${REVIEW.captions.cards} cards, ≤${REVIEW.captions.maxWords} words`],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper p-3">
              <dt className="t-spec text-ink-3">{k}</dt>
              <dd className="mt-0.5 font-[540] text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[0.88rem] text-ink-3">
          Music ducked under a test narration track. Footage: Wikimedia Commons, credited below.
        </p>
      </div>
    </div>
  );
}

type Row = { k: string; v: string; rule: string; ok: boolean };

const ROWS: Row[] = [
  { k: "Loudness", v: `${REVIEW.sound.integratedLufs} LUFS`, rule: "within 2 of −14", ok: Math.abs(REVIEW.sound.integratedLufs + 14) <= 2 },
  { k: "True peak", v: `${REVIEW.sound.truePeakDbfs} dBFS`, rule: "at or under −1", ok: REVIEW.sound.truePeakDbfs <= -1 },
  { k: "Loudness range", v: `${REVIEW.sound.loudnessRangeLu} LU`, rule: "at most 12", ok: REVIEW.sound.loudnessRangeLu <= 12 },
  {
    k: "Shot lengths",
    v: `${REVIEW.pacing.shortest}-${REVIEW.pacing.longest} s`,
    rule: "no flash cuts under 0.4 s, nothing over 8 s",
    ok: REVIEW.pacing.shortest >= 0.4 && REVIEW.pacing.longest <= 8,
  },
  {
    k: "Exposure",
    v: `luma ${Math.min(...REVIEW.shots.map((s) => s.light))}-${Math.max(...REVIEW.shots.map((s) => s.light))}`,
    rule: `every shot ${DARK}-${BRIGHT}`,
    ok: REVIEW.shots.every((s) => s.light >= DARK && s.light <= BRIGHT),
  },
  { k: "Caption speed", v: `${REVIEW.captions.maxCharsPerSec} chars/s`, rule: "at most 22", ok: REVIEW.captions.maxCharsPerSec <= 22 },
  { k: "Shortest caption", v: `${REVIEW.captions.shortestCard} s`, rule: "at least 0.35 s", ok: REVIEW.captions.shortestCard >= 0.35 },
];

function Qc({
  run,
  onRun,
  shot,
  progress,
}: {
  run: boolean;
  onRun: () => void;
  shot: number;
  progress: MotionValue<number>;
}) {
  const left = useTransform(progress, (p) => `${Math.min(1, Math.max(0, p)) * 100}%`);
  const mom = (REVIEW.sound.momentaryPerSecond as readonly (number | null)[]).filter((x): x is number => x !== null);
  const y = (v: number) => ((-10 - v) / 14) * 40; // -10..-24 LUFS into 40px
  const step = 0.09;
  const n = ROWS.length;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="t-h3">QC report</h3>
        <p className="t-spec text-ink-3">measured on the rendered file</p>
      </div>

      {!run ? (
        <div className="mt-5 border border-dashed border-rule-strong p-5">
          <p className="text-ink-2">The report is measured from the exported file, not from the project.</p>
          <button type="button" className="btn btn-primary mt-4 h-10" onClick={onRun}>
            Inspect the reel
          </button>
        </div>
      ) : (
        <>
          {/* Shot strip, synced to the reel's playhead */}
          <div className="mt-5">
            <p className="t-spec text-ink-3">
              {REVIEW.pacing.shots} shots · {REVIEW.pacing.cutsPerMin} cuts/min
            </p>
            <div className="relative mt-2 flex h-9 gap-px bg-rule" aria-hidden>
              {REVIEW.shots.map((s, i) => (
                <motion.span
                  key={s.start}
                  className={`relative block h-full origin-bottom ${i === shot ? "bg-accent" : "bg-ink-3"}`}
                  style={{ width: `${(s.len / REVIEW.duration) * 100}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 0.35 + (s.light / 255) * 0.65 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                />
              ))}
              {shot >= 0 && <motion.span className="absolute inset-y-[-3px] w-[2px] bg-ink" style={{ left }} />}
            </div>
            <p className="mt-1 text-[0.82rem] text-ink-3">Width is shot length, height is brightness.</p>
          </div>

          {/* Momentary loudness, one value per second */}
          <div className="mt-5">
            <p className="t-spec text-ink-3">Momentary loudness, per second</p>
            <svg viewBox={`0 0 ${(mom.length - 1) * 10} 40`} className="mt-2 h-10 w-full" preserveAspectRatio="none" aria-hidden>
              <line x1="0" x2={(mom.length - 1) * 10} y1={y(-14)} y2={y(-14)} className="stroke-rule-strong" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
              <motion.polyline
                fill="none"
                className="stroke-accent"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                points={mom.map((v, i) => `${i * 10},${y(v)}`).join(" ")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
            </svg>
            <p className="mt-1 text-[0.82rem] text-ink-3">Dashed line: −14 LUFS, the level the mix normalises to.</p>
          </div>

          <ul className="mt-5 border-t border-rule">
            {ROWS.map((r, i) => (
              <motion.li
                key={r.k}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-b border-rule py-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + i * step }}
              >
                <span>
                  <span className="font-[540] text-ink">{r.k}</span>
                  <span className="block text-[0.82rem] text-ink-3">{r.rule}</span>
                </span>
                <span className="t-spec inline-flex items-center gap-1.5 text-ink">
                  {r.v}
                  {r.ok ? <Check size={13} weight="bold" className="text-accent" aria-label="pass" /> : <X size={13} weight="bold" aria-label="fail" />}
                </span>
              </motion.li>
            ))}
            <motion.li
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-b border-rule bg-paper px-2 py-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + n * step }}
            >
              <span>
                <span className="font-[540] text-ink">Left out of the cut</span>
                <span className="block text-[0.82rem] text-ink-3">machine-dark.mp4, mean luma 16</span>
              </span>
              <span className="t-spec border border-ink px-1.5 text-ink">dark take</span>
            </motion.li>
          </ul>

          <motion.p
            aria-live="polite"
            className="mt-4 border-s-[3px] border-accent bg-paper px-3 py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + n * step }}
          >
            <strong className="font-[560]">{REVIEW.findings.length} findings.</strong> Verdict: &quot;{REVIEW.verdict}&quot;.
          </motion.p>
          <button type="button" className="btn btn-ghost mt-4 h-10" onClick={onRun}>
            Run it again
          </button>
        </>
      )}
    </div>
  );
}
