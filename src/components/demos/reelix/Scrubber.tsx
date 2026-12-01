"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { LockSimple, Pause, Play } from "@phosphor-icons/react";
import { asset } from "@/lib/site";
import { CAPTIONS, DURATION, SHOTS, TEXTS, captionAt, shotAt, tile, timecode } from "./timeline";
import "./reelix.css";

const SHEET = asset("/media/reelix/cafe-reel-shots-800.webp");
const WAVE = asset("/media/reelix/cafe-reel-wave-1400.webp");
const wave = { backgroundImage: "url(" + WAVE + ")", backgroundSize: "100% 100%" } as const;
const pct = (t: number) => `${(t / DURATION) * 100}%`;
/** The playhead steps at 24 frames a second: cut, not ease. */
const step = (t: number) => Math.round(t * 24) / 24;
const CUTS = SHOTS.map((s) => s.start);

/**
 * Hero: the sample reel as an editor sees it. A 9:16 program monitor over
 * the real timeline. Dragging the playhead scrubs the export; a lock marks
 * a hand-edited item the AI's tools refuse to touch.
 */
export function Scrubber({ aside }: { aside: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const lanes = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [safe, setSafe] = useState(true);
  const dragging = useRef(false);
  const touched = useRef(false);

  // Follow the video while it plays, quantised to 24 steps a second.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v) setT(step(v.currentTime));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Play muted while on screen, until the visitor takes the playhead.
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (touched.current) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const seek = useCallback((next: number) => {
    const v = video.current;
    const c = Math.min(DURATION - 0.01, Math.max(0, next));
    touched.current = true;
    if (v) {
      v.pause();
      v.currentTime = c;
    }
    setT(c);
  }, []);

  const fromX = (x: number) => {
    const r = lanes.current?.getBoundingClientRect();
    if (!r) return 0;
    return ((x - r.left) / r.width) * DURATION;
  };

  const onKey = (e: React.KeyboardEvent) => {
    const frame = 1 / 30;
    const map: Record<string, () => number> = {
      ArrowRight: () => t + (e.shiftKey ? 1 : frame),
      ArrowLeft: () => t - (e.shiftKey ? 1 : frame),
      ArrowUp: () => t + 1,
      ArrowDown: () => t - 1,
      PageDown: () => CUTS.find((c) => c > t + 0.01) ?? DURATION,
      PageUp: () => [...CUTS].reverse().find((c) => c < t - 0.01) ?? 0,
      Home: () => 0,
      End: () => DURATION,
    };
    const f = map[e.key];
    if (!f) return;
    // Keep the case's arrow-key navigation from also firing.
    e.preventDefault();
    e.stopPropagation();
    seek(f());
  };

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    touched.current = true;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const shot = shotAt(t);
  const ci = captionAt(t);
  const ticks = Array.from({ length: Math.floor(DURATION) + 1 }, (_, i) => i);

  return (
    <div className="grid gap-x-0 lg:grid-cols-12">
      {/* Bin: the lockup and claim, where an editor keeps the project. */}
      <div className="flex flex-col justify-between gap-10 pb-10 lg:col-span-5 lg:border-e lg:border-rule lg:pe-10 lg:pb-8">{aside}</div>

      {/* Program monitor */}
      <div className="flex flex-col items-center border-t border-rule pt-6 lg:col-span-4 lg:border-t-0 lg:pt-0 lg:pb-6">
        <div className="relative aspect-[9/16] h-[min(64vh,520px)] max-h-[560px] overflow-hidden bg-black outline outline-1 outline-rule-strong">
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="auto"
            poster={asset("/media/reelix/cafe-reel-9x16-poster.webp")}
            aria-label="The sample reel Reelix's AI editor cut from eleven test clips: coffee, food and Hebrew captions"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={asset("/media/reelix/cafe-reel-9x16.webm")} type="video/webm" />
            <source src={asset("/media/reelix/cafe-reel-9x16.mp4")} type="video/mp4" />
          </video>
          {safe && (
            <div aria-hidden className="rx-safe pointer-events-none absolute inset-x-[6%] top-[11%] bottom-[19%] border border-dashed border-[var(--safe)]">
              <span className="t-label absolute -top-[1.1rem] start-0 text-[0.6rem] text-[var(--safe)]">Safe area</span>
            </div>
          )}
        </div>
        <div className="mt-3 flex w-full max-w-[293px] items-center justify-between gap-3">
          <button type="button" onClick={toggle} className="t-label inline-flex h-9 items-center gap-1.5 border border-rule-strong px-3 text-ink hover:border-ink">
            {playing ? <Pause size={13} weight="fill" aria-hidden /> : <Play size={13} weight="fill" aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
          <label className="t-label inline-flex cursor-pointer items-center gap-2 text-ink-2">
            <input type="checkbox" checked={safe} onChange={(e) => setSafe(e.target.checked)} className="size-3.5 accent-[#4bd6f5]" />
            Safe area
          </label>
        </div>
      </div>

      {/* Inspector: what sits under the playhead */}
      <div className="grid grid-cols-2 gap-5 border-t border-rule pt-6 pb-6 lg:col-span-3 lg:flex lg:flex-col lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0">
        <div>
          <p className="t-label text-ink-3">Playhead</p>
          <p className="font-guest num mt-1 text-[clamp(2.2rem,3.4vw,3rem)] leading-none font-[800] text-ink">{timecode(t)}</p>
        </div>
        <div className="flex items-start gap-3">
          <span aria-hidden className="block aspect-[9/16] w-10 shrink-0 bg-plate sm:w-12" style={tile(shot.i, SHEET)} />
          <dl className="t-spec grid grid-cols-[auto_1fr] gap-x-3 whitespace-nowrap text-ink-2">
            <dt className="text-ink-3">Shot</dt>
            <dd className="text-ink">
              {String(shot.i + 1).padStart(2, "0")} / {SHOTS.length}
            </dd>
            <dt className="text-ink-3">Length</dt>
            <dd>{shot.len.toFixed(2)} s</dd>
            <dt className="text-ink-3">Light</dt>
            <dd>{shot.light} / 255</dd>
          </dl>
        </div>
        <div className="col-span-2 min-h-[4.5rem]">
          <p className="t-label text-ink-3">Caption</p>
          {ci >= 0 ? (
            <p key={ci} lang="he" dir="rtl" className="font-guest mt-2 text-[1.5rem] leading-tight font-[800] text-ink">
              {CAPTIONS[ci].text.split(" ").map((w, i) => (
                <span key={i} className="rx-word" style={{ animationDelay: `${i * 90}ms` }}>
                  {w}
                  {" "}
                </span>
              ))}
            </p>
          ) : (
            <p className="t-spec mt-2 text-ink-3">No caption here.</p>
          )}
        </div>
        <p className="col-span-2 mt-auto flex items-start gap-2 text-[0.9rem] leading-snug text-ink-2">
          <LockSimple size={15} weight="fill" aria-hidden className="mt-0.5 shrink-0 text-accent" />
          Locked items were changed by hand. The AI&apos;s tools refuse them.
        </p>
      </div>

      {/* Timeline */}
      <div className="border-t border-rule pt-3 lg:col-span-12">
        <div className="grid grid-cols-[3.2rem_1fr] md:grid-cols-[5.5rem_1fr]">
          <div aria-hidden className="t-label grid grid-rows-[1.4rem_1.6rem_1.9rem_2.6rem_1.9rem_2.2rem] items-center text-[0.62rem] text-ink-3">
            <span />
            <span>Overlay</span>
            <span>Text</span>
            <span>Video</span>
            <span>Captions</span>
            <span>Music</span>
          </div>
          <div
            ref={lanes}
            className="relative cursor-ew-resize touch-none select-none"
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              seek(fromX(e.clientX));
            }}
            onPointerMove={(e) => dragging.current && seek(fromX(e.clientX))}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <div aria-hidden className="grid grid-rows-[1.4rem_1.6rem_1.9rem_2.6rem_1.9rem_2.2rem] gap-0">
              {/* Ruler */}
              <div className="relative border-b border-rule">
                {ticks.map((s) => (
                  <span key={s} className="absolute bottom-0 h-1.5 w-px bg-rule-strong" style={{ left: pct(s) }}>
                    {s % 5 === 0 && s < 25 && <span className="t-spec absolute -top-[1.05rem] start-1 text-[0.62rem] text-ink-3">{s}s</span>}
                  </span>
                ))}
              </div>
              {/* Overlay: the brand mark */}
              <Lane>
                <Block from={0} to={DURATION} className="bg-raised text-ink-2">
                  <span className="t-label text-[0.6rem]">Ziggy mark</span>
                </Block>
              </Lane>
              {/* Text */}
              <Lane>
                {TEXTS.map((x) => (
                  <Block key={x.start} from={x.start} to={x.end} className={x.user ? "bg-accent/15 text-ink outline outline-1 -outline-offset-1 outline-accent" : "bg-raised text-ink-2"}>
                    {x.user && <LockSimple size={11} weight="fill" className="shrink-0 text-accent" />}
                    <span lang="he" dir="rtl" className="truncate text-[0.7rem] font-[600]">
                      {x.text}
                    </span>
                  </Block>
                ))}
              </Lane>
              {/* Video: one tile of the contact sheet per shot */}
              <Lane>
                {SHOTS.map((s) => (
                  <div
                    key={s.i}
                    className={`absolute inset-y-0.5 overflow-hidden border-e-2 border-paper ${s.i === shot.i ? "outline outline-1 -outline-offset-1 outline-ink" : ""}`}
                    style={{ left: pct(s.start), width: pct(s.len) }}
                  >
                    <div className="absolute inset-0 flex">
                      {Array.from({ length: 12 }, (_, k) => k).map((k) => (
                        <span key={k} className="aspect-[9/16] h-full shrink-0 bg-plate" style={tile(s.i, SHEET)} />
                      ))}
                    </div>
                    <span className="t-spec absolute start-1 top-0.5 bg-paper/80 px-1 text-[0.6rem] text-ink">{String(s.i + 1).padStart(2, "0")}</span>
                  </div>
                ))}
              </Lane>
              {/* Captions */}
              <Lane>
                {CAPTIONS.map((c, i) => (
                  <Block key={c.start} from={c.start} to={c.end} className={i === ci ? "bg-ink text-paper" : "bg-raised text-ink-2"}>
                    <span lang="he" dir="rtl" className="truncate text-[0.68rem] font-[600]">
                      {c.text}
                    </span>
                  </Block>
                ))}
              </Lane>
              {/* Music, ducked under the voice */}
              <Lane>
                <div className="absolute inset-y-1 inset-x-0 bg-raised" style={wave} />
              </Lane>
            </div>

            {/* Playhead */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Playhead"
              aria-valuemin={0}
              aria-valuemax={Math.round(DURATION * 100) / 100}
              aria-valuenow={Math.round(t * 100) / 100}
              aria-valuetext={`${t.toFixed(1)} seconds, shot ${shot.i + 1} of ${SHOTS.length}`}
              aria-keyshortcuts="ArrowLeft ArrowRight PageUp PageDown Home End"
              onKeyDown={onKey}
              className="group absolute inset-y-0 -ms-3 w-6 cursor-ew-resize focus-visible:outline-none"
              style={{ left: pct(t) }}
            >
              <span aria-hidden className="absolute inset-y-0 start-1/2 w-0.5 -translate-x-1/2 bg-accent" />
              <span aria-hidden className="absolute top-0 start-1/2 h-3.5 w-3 -translate-x-1/2 bg-accent [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ink" />
            </div>
          </div>
        </div>
        <p className="t-spec mt-3 text-ink-3">
          Drag the playhead. Keys: ← → one frame, PgUp PgDn one cut.
          <span className="hidden md:inline"> Cuts and light from Reelix&apos;s own review of the export; the lock is an illustration.</span>
        </p>
      </div>
    </div>
  );
}

function Lane({ children }: { children: ReactNode }) {
  return <div className="relative border-b border-rule">{children}</div>;
}

function Block({ from, to, className = "", children }: { from: number; to: number; className?: string; children: ReactNode }) {
  return (
    <div className={`absolute inset-y-0.5 flex items-center gap-1 overflow-hidden border-e border-paper px-1.5 ${className}`} style={{ left: pct(from), width: pct(to - from) }}>
      {children}
    </div>
  );
}
