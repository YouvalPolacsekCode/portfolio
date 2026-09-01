"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * The six steps, told through one real incident rather than described in the
 * abstract: the August 2026 presence failure on the canary hub.
 *
 * Motion: switching the detail panel is a state transition the reader caused,
 * so it gets a short crossfade to show that something changed. Nothing loops.
 */

const STEPS = [
  {
    key: "Pain",
    when: "14 Aug, 13:49",
    body:
      "Leave Home fired while I was sitting in the living room. The air conditioner switched off. I was home the whole time.",
  },
  {
    key: "System",
    when: "The build",
    body:
      "Presence fused three sources: a LAN probe for the phone, GPS from the mobile app, and motion. Any one of them could hold the house occupied.",
  },
  {
    key: "Ship",
    when: "The release",
    body:
      "Tagged on main, pulled by each hub's update timer. No file ever gets copied onto someone's box by hand. That rule exists because breaking it once left a customer hub unable to receive fixes at all.",
  },
  {
    key: "Break",
    when: "Same day, 07:15",
    body:
      "I actually left, and Leave Home never fired. The fix I had written was so aggressive it counted twelve-hour-old GPS as still being home. Two failures in one day, in opposite directions.",
  },
  {
    key: "Learn",
    when: "The realisation",
    body:
      "A phone dozing on a kitchen counter and a phone that walked out of the building produce exactly the same observation: LAN silent, GPS stale. No threshold can separate them, because the evidence is identical.",
  },
  {
    key: "Fix",
    when: "The change",
    body:
      "Stop inferring. Ask the phone. A push probe goes out; if it answers, the answer decides. If it stays silent through the grace window, that silence is the departure, and now it means something.",
  },
];

export function LoopRail() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const step = STEPS[active];

  return (
    <div className="mt-12">
      {/* Step selector. Horizontal scroll on small screens so six pills never
          wrap into a broken second row. */}
      <div
        className="scroll-x -mx-5 px-5 md:mx-0 md:px-0"
        role="tablist"
        aria-label="The six steps"
      >
        <div className="flex min-w-max items-center gap-2 pb-1">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <button
                type="button"
                role="tab"
                id={`loop-tab-${i}`}
                aria-selected={i === active}
                aria-controls="loop-panel"
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors active:scale-[0.97] ${
                  i === active
                    ? "bg-ink text-paper"
                    : "border border-rule-strong text-muted hover:text-ink"
                }`}
              >
                {s.key}
              </button>
              {i < STEPS.length - 1 && (
                <span aria-hidden className="h-px w-4 bg-rule-strong md:w-6" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        id="loop-panel"
        role="tabpanel"
        aria-labelledby={`loop-tab-${active}`}
        className="mt-8 border-t border-rule-strong pt-8"
      >
        <motion.div
          key={reduce ? undefined : active}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-4 md:grid-cols-[140px_1fr] md:gap-10"
        >
          <p className="num text-[0.8125rem] text-faint">{step.when}</p>
          <p className="max-w-[62ch] text-[1.0625rem] leading-[1.7] text-ink">
            {step.body}
          </p>
        </motion.div>
      </div>

      <p className="mt-8 text-[0.875rem] text-faint">
        One incident, start to finish. The full version is on the Ziggy page.
      </p>
    </div>
  );
}
