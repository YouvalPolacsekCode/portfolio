"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { asset } from "@/lib/site";

/**
 * A muted product loop. It only downloads and plays while on screen, pauses
 * when it leaves, and under reduced motion shows the poster with a play
 * control instead of autoplaying.
 */
export function Loop({
  src,
  poster,
  label,
  className = "",
}: {
  /** Path under /media without extension; expects .webm and .mp4. */
  src: string;
  poster?: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  // true only after hydration, so server and first client render agree
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <>
      <video
        ref={ref}
        className={className}
        muted
        loop
        playsInline
        preload="none"
        poster={asset(poster ?? `/media/${src}-poster.webp`)}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={asset(`/media/${src}.webm`)} type="video/webm" />
        <source src={asset(`/media/${src}.mp4`)} type="video/mp4" />
      </video>
      {mounted && reduce && (
        <button
          type="button"
          onClick={() => {
            const v = ref.current;
            if (!v) return;
            if (v.paused) v.play();
            else v.pause();
          }}
          className="t-label absolute bottom-3 start-3 bg-ink px-2.5 py-1.5 text-paper"
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </>
  );
}
