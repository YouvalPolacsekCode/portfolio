"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { asset } from "@/lib/site";
import { DemoBadge } from "@/components/site/Bits";
import { REVIEW, CLIPS } from "./review";

type Mode = "raw" | "reel";
const rawTotal = CLIPS.reduce((s, c) => s + c.sec, 0);

/** Plays while on screen; never autoplays under reduced motion. */
function useAutoplay(ref: React.RefObject<HTMLVideoElement | null>) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ref, reduce]);
}

/** A small play/pause control, so reduced-motion visitors can still start the video. */
function PlayToggle({
  video,
}: {
  video: React.RefObject<HTMLVideoElement | null>;
}) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    v.addEventListener("play", on);
    v.addEventListener("pause", off);
    return () => {
      v.removeEventListener("play", on);
      v.removeEventListener("pause", off);
    };
  }, [video]);
  return (
    <button
      type="button"
      onClick={() => {
        const v = video.current;
        if (!v) return;
        if (v.paused) v.play().catch(() => {});
        else v.pause();
      }}
      className="t-label absolute bottom-3 start-3 z-10 inline-flex items-center gap-1.5 bg-paper px-2.5 py-1.5 text-ink"
    >
      {playing ? (
        <Pause size={13} aria-hidden />
      ) : (
        <Play size={13} aria-hidden />
      )}
      {playing ? "Pause" : "Play"}
    </button>
  );
}

/** Before and after: the raw test footage, then the reel Reelix's AI editor cut from it. */
export function ReelDemo() {
  const [mode, setMode] = useState<Mode>("raw");
  const [muted, setMuted] = useState(true);

  return (
    <div className="border border-rule bg-paper p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Footage"
          className="flex border border-rule-strong"
        >
          {(
            [
              ["raw", "Before"],
              ["reel", "After"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={`h-10 min-w-24 border-e border-rule-strong px-5 font-[540] last:border-e-0 transition-colors ${
                mode === id
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink hover:bg-raised"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <DemoBadge>Test project, Commons footage</DemoBadge>
      </div>

      <div className="relative mt-5 aspect-[4/5] overflow-hidden bg-night sm:aspect-[16/9]">
        {mode === "raw" ? <Raw /> : <Reel muted={muted} />}
        {mode === "reel" && (
          <button
            type="button"
            aria-pressed={!muted}
            onClick={() => setMuted((m) => !m)}
            className="t-label absolute bottom-3 end-3 inline-flex items-center gap-1.5 bg-paper px-2.5 py-1.5 text-ink"
          >
            {muted ? (
              <SpeakerSlash size={13} aria-hidden />
            ) : (
              <SpeakerHigh size={13} aria-hidden />
            )}
            {muted ? "Sound off" : "Sound on"}
          </button>
        )}
      </div>

      <p aria-live="polite" className="mt-4 font-[540] text-ink">
        {mode === "raw"
          ? `${CLIPS.length} clips and a photo, ${Math.floor(rawTotal / 60)} min ${Math.round(rawTotal % 60)} s.`
          : `${Math.round(REVIEW.duration)} s, ${REVIEW.pacing.shots} shots, captioned and mixed. The dark take was left out.`}
      </p>
    </div>
  );
}

function Raw() {
  const ref = useRef<HTMLVideoElement>(null);
  useAutoplay(ref);
  return (
    <>
      {/* The before-after recording, cropped to its raw-footage panel. */}
      <div className="absolute inset-x-0 top-1/2 aspect-video -translate-y-1/2 overflow-hidden">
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
        >
          <source
            src={asset("/media/reelix/before-after.webm")}
            type="video/webm"
          />
          <source
            src={asset("/media/reelix/before-after.mp4")}
            type="video/mp4"
          />
        </video>
      </div>
      <PlayToggle video={ref} />
    </>
  );
}

function Reel({ muted }: { muted: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useAutoplay(ref);
  return (
    <>
      <div className="absolute inset-y-3 start-1/2 aspect-[9/16] -translate-x-1/2 rtl:translate-x-1/2">
        <video
          ref={ref}
          muted={muted}
          loop
          playsInline
          preload="none"
          poster={asset("/media/reelix/cafe-reel-9x16-poster.webp")}
          aria-label="The 25 second 9:16 reel with Hebrew captions, cut by Reelix's AI editor"
          className="h-full w-full object-cover"
        >
          <source
            src={asset("/media/reelix/cafe-reel-9x16.webm")}
            type="video/webm"
          />
          <source
            src={asset("/media/reelix/cafe-reel-9x16.mp4")}
            type="video/mp4"
          />
        </video>
      </div>
      <PlayToggle video={ref} />
    </>
  );
}
