"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/* Two small explorables, one control each. Rules from the Ziggy repo:
   scripts/linux/ziggy-update.sh (cohorts, version check, auto-rollback) and
   services/device_registry.py (mass-loss veto: >= 3 devices and >= 50% of
   healthy rows vanishing in one snapshot, distrusted for 15 min). */

function Toggle<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex border border-ink">
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`h-10 px-4 text-[0.9rem] font-[520] transition-colors duration-300 ${value === v ? "bg-ink text-paper" : "text-ink hover:bg-plate"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ releases */

type Step = { t: string; d: string };
const CANARY: Step[] = [
  { t: "Merged to main", d: "CI runs the hub, relay and app tests" },
  { t: "The canary home pulls", d: "every 2 min, by itself" },
  { t: "Deploy, then check", d: "/api/version must answer" },
];
const PROD: Step[] = [
  { t: "ship.sh tags release-*", d: "clean tree, on main, HEAD equals origin" },
  { t: "Production homes pull", d: "same timer" },
  { t: "Deploy, then check", d: "same check" },
];

function Lane({ name, sub, steps, on, end }: { name: string; sub: string; steps: Step[]; on: boolean; end: { t: string; d: string; bad: boolean } }) {
  const all = [...steps, end];
  return (
    <div className="grid gap-3 lg:grid-cols-[11rem_1fr] lg:items-center">
      <div>
        <p className="font-guest text-[1.1rem] font-medium">{name}</p>
        <p className="t-spec hidden text-ink-3 sm:block">{sub}</p>
      </div>
      <ol className="grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-4">
        {all.map((s, i) => {
          const last = i === all.length - 1;
          return (
            <li
              key={s.t}
              className={`relative p-3 transition-[background-color,color] duration-[600ms] ease-out ${
                last ? (end.bad ? "bg-accent text-ink" : "bg-ink text-paper") : "bg-paper text-ink"
              }`}
              style={{ transitionDelay: on ? `${i * 120}ms` : "0ms" }}
            >
              <p className="text-[0.95rem] leading-snug font-[540]">{s.t}</p>
              <p className={`t-spec mt-1 hidden text-[0.75rem] leading-snug sm:block ${last ? "opacity-85" : "text-ink-3"}`}>{s.d}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Releases() {
  const [check, setCheck] = useState<"pass" | "fail">("pass");
  const bad = check === "fail";
  const end = bad
    ? { t: "Rolled back", d: "to the last verified commit, logged as a rollback", bad: true }
    : { t: "Live", d: "this commit becomes the last verified one", bad: false };
  return (
    <figure className="border border-rule-strong bg-paper p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Toggle
          label="The version check after a deploy"
          value={check}
          onChange={setCheck}
          options={[
            ["pass", "The check passes"],
            ["fail", "The check fails"],
          ]}
        />
        <p aria-live="polite" className="t-label hidden text-ink-2 sm:block">
          {bad ? "Failed deploy: the hub puts itself back" : "Healthy deploy: the hub keeps it"}
        </p>
      </div>
      <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6">
        <Lane name="Canary home" sub="follows main" steps={CANARY} on={true} end={end} />
        <Lane name="Production homes" sub="follow the newest release tag" steps={PROD} on={true} end={end} />
      </div>
      <figcaption className="t-spec mt-5 hidden text-ink-3 sm:block">CI never touches a hub.</figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------- mass loss */

const N = 23;

export function PowerCut() {
  const [mode, setMode] = useState<"before" | "veto">("before");
  const [back, setBack] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (mode !== "veto") return;
    const t = window.setTimeout(() => setBack(true), reduce ? 0 : 1400);
    return () => window.clearTimeout(t);
  }, [mode, reduce]);

  const change = (m: "before" | "veto") => {
    setBack(false);
    setMode(m);
  };

  const state = mode === "before" ? "removed" : back ? "back" : "held";
  const status = {
    removed: "All 23 devices read Removed, with live delete buttons, for 19 hours.",
    held: "23 of 23 vanished at once. Ziggy holds the old statuses for 15 minutes.",
    back: "The radio finishes loading and every device answers again. Nothing was lost.",
  }[state];

  return (
    <figure className="border border-rule-strong bg-paper">
      <div className="hidden gap-px bg-rule sm:grid sm:grid-cols-3" aria-hidden>
        {[
          ["00:00", "Power returns, the hub boots"],
          ["00:42", "Ziggy compares its devices with the home"],
          ["later", "Zigbee2MQTT finishes registering them"],
        ].map(([t, d]) => (
          <div key={t} className="bg-paper px-4 py-3">
            <p className="t-spec text-accent-ink">{t}</p>
            <p className="mt-0.5 text-[0.9rem] leading-snug text-ink-2">{d}</p>
          </div>
        ))}
      </div>

      <div className="p-4 sm:border-t sm:border-rule sm:p-6">
        <Toggle
          label="Reconciliation rule"
          value={mode}
          onChange={change}
          options={[
            ["before", "Before the fix"],
            ["veto", "With the veto"],
          ]}
        />
        <ul aria-label={`${N} paired devices`} className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(2.1rem,1fr))] gap-1 sm:mt-6 sm:grid-cols-[repeat(auto-fill,minmax(2.6rem,1fr))] sm:gap-1.5">
          {Array.from({ length: N }, (_, i) => (
            <li
              key={i}
              className={`relative flex aspect-square items-end border p-1 transition-[background-color,border-color,opacity] duration-[700ms] ease-out ${
                state === "removed" ? "border-dashed border-rule-strong bg-plate" : state === "held" ? "border-dashed border-ink-3 bg-paper" : "border-ink bg-paper"
              }`}
              style={{ transitionDelay: state === "back" ? `${i * 45}ms` : "0ms" }}
            >
              <span
                aria-hidden
                className={`absolute top-1 right-1 size-1.5 transition-opacity duration-[900ms] ease-out ${state === "removed" ? "bg-ink-3 opacity-0" : "bg-accent"} ${state === "held" ? "opacity-30" : ""}`}
                style={{ transitionDelay: state === "back" ? `${i * 45}ms` : "0ms" }}
              />
              {state === "removed" && (
                <svg aria-hidden viewBox="0 0 10 10" className="absolute inset-0 m-auto size-3 text-ink-3">
                  <path d="M1 1 L9 9 M9 1 L1 9" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              )}
              <span aria-hidden className="t-spec hidden text-[0.75rem] leading-none text-ink-2 sm:inline">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-5 max-w-[60ch] text-[1rem] leading-snug text-ink">
          {status}
        </p>
      </div>
    </figure>
  );
}
