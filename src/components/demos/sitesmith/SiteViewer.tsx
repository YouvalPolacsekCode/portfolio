"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Shot } from "@/components/media/Media";
import { DESIGNS, CAPTION } from "./designs";

/**
 * One interaction: pick a design. The full page scrolls inside the desktop
 * frame, with the phone fold beside it.
 */
export function SiteViewer() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const d = DESIGNS[i];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [i]);

  const pick = (n: number) => {
    const k = (n + DESIGNS.length) % DESIGNS.length;
    setI(k);
    tabs.current[k]?.focus();
  };

  const desk = d.fullDesktop === false ? `sitesmith/${d.slug}/desktop-fold` : `sitesmith/${d.slug}/desktop-full`;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Sample designs"
        className="scroll-x flex gap-2 pb-1"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") pick(i + 1);
          else if (e.key === "ArrowLeft") pick(i - 1);
          else if (e.key === "Home") pick(0);
          else if (e.key === "End") pick(DESIGNS.length - 1);
          else return;
          e.preventDefault();
          // The case page also listens for arrows; this list owns them.
          e.stopPropagation();
        }}
      >
        {DESIGNS.map((x, n) => {
          const on = n === i;
          return (
            <button
              key={x.slug}
              ref={(el) => {
                tabs.current[n] = el;
              }}
              role="tab"
              id={`ss-tab-${x.slug}`}
              aria-selected={on}
              aria-controls="ss-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setI(n)}
              className={`h-10 shrink-0 border px-3.5 text-[0.92rem] font-[520] ${
                on ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper text-ink hover:bg-raised"
              }`}
            >
              {x.trade}
            </button>
          );
        })}
      </div>

      <div id="ss-panel" role="tabpanel" aria-labelledby={`ss-tab-${d.slug}`} className="mt-5">
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,200px)] md:gap-6">
          <div className="frame min-w-0">
            <div className="flex h-6 items-center gap-1.5 border-b border-rule px-2.5" aria-hidden>
              <span className="size-2 bg-rule-strong" />
              <span className="size-2 bg-rule-strong" />
              <span className="size-2 bg-rule-strong" />
            </div>
            <div
              ref={scroller}
              tabIndex={0}
              aria-label={`${d.trade} sample design, full page. Scrollable.`}
              className="relative aspect-[16/10] overflow-y-auto overscroll-contain bg-paper"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={d.slug}
                  initial={reduce ? false : { x: "6%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={reduce ? undefined : { x: "-6%", opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                >
                  <Shot k={desk} alt={`${d.trade} in ${d.town}, desktop, full page`} sizes="(min-width:1024px) 60vw, 100vw" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="hidden border border-rule-strong bg-black p-[5px] md:block">
            <div className="relative aspect-[390/844] overflow-hidden">
              <Shot key={d.slug} k={`sitesmith/${d.slug}/mobile-fold`} alt={`${d.trade} in ${d.town}, phone`} sizes="200px" className="absolute inset-0 h-full object-top" />
            </div>
          </div>
        </div>
        <p aria-live="polite" className="mt-4 max-w-[70ch] text-ink-2">
          <span className="font-guest text-[1.1rem] text-ink">
            {d.trade}, {d.town}.
          </span>{" "}
          {d.idea}
        </p>
        <p className="t-spec mt-2 text-ink-3">{CAPTION} Scroll inside the frame.</p>
      </div>
    </div>
  );
}
