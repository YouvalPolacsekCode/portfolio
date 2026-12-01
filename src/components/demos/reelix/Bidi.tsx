"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { tile } from "./timeline";
import "./reelix.css";

const SHEET = asset("/media/reelix/cafe-reel-shots-800.webp");

/** A fictional mixed caption: Hebrew, an English name and a handle. */
const WORDS = ["קפה", "Single Origin", "רק", "אצלנו", "@cafe.demo"];

/**
 * The mixed-direction bug, as a viewer would have seen it, next to the fix.
 * Words pop in one by one when the frames come into view.
 */
export function Bidi() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun((r) => r + 1), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 md:gap-5">
      <Frame shot={6} label="Before the fix" tone="text-ink-3">
        {/* Laid out left to right: the Hebrew reading order reversed, the handle's @ at the wrong end. */}
        <p key={`a${run}`} dir="ltr" className="font-guest text-center text-[clamp(1rem,2.2vw,1.6rem)] leading-tight font-[800] text-white [text-shadow:0_2px_8px_rgb(0_0_0/60%)]">
          {["קפה", "Single Origin", "רק", "אצלנו", "cafe.demo@"].map((w, i) => (
            <span key={i} lang={/[a-z]/i.test(w) ? "en" : "he"} className="rx-word mx-[0.14em]" style={{ animationDelay: `${i * 120}ms`, unicodeBidi: "isolate", direction: /[a-z]/i.test(w) ? "ltr" : "rtl" }}>
              {w}
              {" "}
            </span>
          ))}
        </p>
      </Frame>
      <Frame shot={6} label="Now" tone="text-ink">
        <p key={`b${run}`} lang="he" dir="rtl" className="font-guest text-center text-[clamp(1rem,2.2vw,1.6rem)] leading-tight font-[800] text-white [text-shadow:0_2px_8px_rgb(0_0_0/60%)]">
          {WORDS.map((w, i) => (
            <span key={i} className={`rx-word mx-[0.14em] ${i === 1 ? "text-[#FFD23F]" : ""}`} style={{ animationDelay: `${i * 120}ms` }}>
              {/[a-z@]/i.test(w) ? (
                <bdi lang="en" dir="ltr">
                  {w}
                </bdi>
              ) : (
                w
              )}
              {" "}
            </span>
          ))}
        </p>
      </Frame>
    </div>
  );
}

function Frame({ shot, label, tone, children }: { shot: number; label: string; tone: string; children: React.ReactNode }) {
  return (
    <figure>
      <div className="relative aspect-square overflow-hidden bg-black sm:aspect-[4/5]">
        <span aria-hidden className="absolute inset-x-0 top-1/2 aspect-[9/16] w-full -translate-y-1/2 opacity-75" style={tile(shot, SHEET)} />
        <div className="absolute inset-x-[6%] bottom-[16%]">{children}</div>
      </div>
      <figcaption className={`t-label mt-2 ${tone}`}>{label}</figcaption>
    </figure>
  );
}
