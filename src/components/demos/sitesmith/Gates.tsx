"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { X } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import { DRAFT, scan } from "./factual";

const LINES = DRAFT.map((l) => ({ ...l, issues: scan(l.he) }));
const BLOCKED = LINES.filter((l) => l.issues.length > 0).length;

/**
 * One interaction: run the product's factual gate (ported to the browser)
 * over six lines a copy model drafted for a fictional tyre shop.
 */
export function Gates() {
  const [ran, setRan] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
    <div className="border border-rule bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule p-4 md:px-6">
        <button type="button" onClick={() => setRan((v) => !v)} className={`btn h-11 ${ran ? "btn-ghost" : "btn-primary"}`}>
          {ran ? "Reset" : "Run the factual gate"}
        </button>
        <DemoBadge>Fictional business</DemoBadge>
      </div>

      <ol className="px-4 md:px-6">
        {LINES.map((l, n) => {
          const bad = ran && l.issues.length > 0;
          return (
            <li key={l.he} className="grid gap-x-6 gap-y-1 border-b border-rule py-3 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="min-w-0">
                <p lang="he" dir="rtl" className={`relative inline-block text-[1.08rem] ${bad ? "text-ink-3" : "text-ink"}`}>
                  {l.he}
                  {bad && (
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 top-1/2 h-[2px] origin-right bg-accent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: n * 0.1, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                    />
                  )}
                </p>
                <p className="text-[0.88rem] text-ink-3">{l.en}</p>
              </div>
              {ran && (
                <motion.p
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: n * 0.1, duration: 0.16, ease: [0.2, 0, 0, 1] }}
                  className="t-spec inline-flex items-center gap-2 text-ink"
                >
                  {bad ? (
                    <>
                      <span className="font-guest bg-accent px-2 py-0.5 text-[0.78rem] tracking-[0.06em] text-[#14110F] uppercase">
                        <X size={11} weight="bold" aria-hidden className="me-1 inline" />
                        Stop
                      </span>
                      <span className="text-accent-ink">{l.issues[0].kind}</span>
                    </>
                  ) : (
                    <>
                      <span className="font-guest border-2 border-ink/85 px-2 py-0.5 text-[0.78rem] tracking-[0.06em] uppercase">Pass</span>
                    </>
                  )}
                </motion.p>
              )}
            </li>
          );
        })}
      </ol>

      <p aria-live="polite" className="border-t border-rule p-4 text-ink-2 md:px-6">
        {ran ? (
          <>
            <strong className="font-[560] text-ink">
              {BLOCKED} of {LINES.length} lines blocked.
            </strong>{" "}
            They never reach the page.
          </>
        ) : (
          "Six lines, drafted by the copy model."
        )}
      </p>
    </div>
    </MotionConfig>
  );
}
