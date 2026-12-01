"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { DAY, SHARE } from "./day";

const hatch = { backgroundImage: "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 5px)" } as const;
const usd = (n: number) => `$${n.toFixed(2)}`;

/**
 * Observer replay: step through a scripted day of a test being. Facts come
 * from the platform; words come from the mind and are labelled as such. The
 * meter shows each call reserving its maximum first, then settling lower.
 */
export function ObserverReplay() {
  const [at, setAt] = useState(0);
  const [holding, setHolding] = useState(false);
  const reduce = useReducedMotion();
  // Phones get a strip of the plan around the wall; wider screens the whole square.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const m = DAY[at];
  const last = at === DAY.length - 1;

  const go = (i: number) => {
    const n = Math.max(0, Math.min(DAY.length - 1, i));
    if (timer.current) clearTimeout(timer.current);
    setAt(n);
    if (n > at && !reduce) {
      setHolding(true);
      timer.current = setTimeout(() => setHolding(false), 900);
    } else setHolding(false);
  };
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const settledBefore = DAY.slice(0, at).reduce((s, d) => s + d.cost, 0);
  const settled = settledBefore + (holding ? 0 : m.cost);
  const held = holding ? m.max : 0;
  const pct = (v: number) => `${(v / SHARE) * 100}%`;
  const plan = m.plan;

  return (
    <div className="border border-rule-strong bg-paper">

      <div className="grid md:grid-cols-12">
        {/* Survey view: overhead plan, north up. */}
        <figure className="border-b border-rule p-4 md:col-span-5 md:border-e md:border-b-0 md:p-6">
          <div className="mb-2 md:mb-3">
            <DemoBadge>Scripted, fictional prices</DemoBadge>
          </div>
          <p className="t-label mb-3 hidden text-ink-3 md:block">Survey view, north up</p>
          <svg viewBox={wide ? "0 0 240 240" : "0 84 240 96"} className="aspect-[5/2] w-full border border-rule text-ink md:aspect-square" role="img" aria-label={`Overhead plan at ${m.time}: ${m.label.toLowerCase()}`}>
            <defs>
              <pattern id="eon-h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} className="text-rule">
                <line x1={(i + 1) * 20} y1="0" x2={(i + 1) * 20} y2="240" stroke="currentColor" strokeWidth="0.4" />
                <line x1="0" y1={(i + 1) * 20} x2="240" y2={(i + 1) * 20} stroke="currentColor" strokeWidth="0.4" />
              </g>
            ))}
            {/* brick wall */}
            <rect x="24" y="106" width="192" height="8" fill="url(#eon-h)" stroke="currentColor" strokeWidth="1" />
            {/* gate: preview is dashed and outside the world; built is solid */}
            {plan.gate !== "none" && (
              <g
                fill={plan.gate === "built" ? "var(--paper)" : "none"}
                stroke="currentColor"
                strokeWidth={plan.gate === "built" ? 1.6 : 1}
                strokeDasharray={plan.gate === "preview" ? "3 2" : undefined}
              >
                <rect x="94" y="100" width="6" height="20" />
                <rect x="132" y="100" width="6" height="20" />
                <rect x="100" y="104" width="32" height="12" fill={plan.gate === "built" ? "currentColor" : "none"} />
              </g>
            )}
            {plan.gate === "preview" && (
              <text x="116" y="94" textAnchor="middle" className="text-[9.5px] md:text-[12px] lg:text-[8.5px]" fontFamily="var(--font-mono)" fill="currentColor">
                PREVIEW · NOT IN THE WORLD
              </text>
            )}
            {plan.pin && (
              <g>
                <rect x="143" y="122" width="6" height="6" transform="rotate(45 146 125)" fill="currentColor" />
                <text x="154" y="128" className="text-[9.5px] md:text-[12px] lg:text-[8.5px]" fontFamily="var(--font-mono)" fill="currentColor">
                  memory
                </text>
              </g>
            )}
            {/* cart and the test being */}
            <g style={{ transform: `translate(${plan.at[0]}px, ${plan.at[1]}px)`, transition: "transform 900ms cubic-bezier(.2,0,0,1)" }}>
              {plan.cart && <rect x="-12" y="4" width="24" height="12" fill="none" stroke="currentColor" strokeWidth="1" />}
              <circle r="7" fill="currentColor" opacity={plan.resting ? 0.35 : 1} />
              <text x="12" y="-6" className="text-[9.5px] md:text-[12px] lg:text-[8.5px]" fontFamily="var(--font-mono)" fill="currentColor">
                test being
              </text>
              {plan.resting && (
                <text x="16" y="14" className="text-[9.5px] md:text-[12px] lg:text-[8.5px]" fontFamily="var(--font-mono)" fill="currentColor">
                  resting
                </text>
              )}
            </g>
            <text x="8" y="232" className="text-[9.5px] md:text-[12px] lg:text-[8.5px]" fontFamily="var(--font-mono)" fill="currentColor">
              24 m
            </text>
          </svg>
        </figure>

        {/* The thread: platform facts, and the mind's words, kept apart. */}
        <div className="p-4 md:col-span-7 md:p-6">
          <ol className="grid gap-0">
            {DAY.slice(0, at + 1).map((d, i) => {
              const cur = i === at;
              return (
                <li key={d.id} className={`border-t border-rule py-3 ${cur ? "" : "text-ink-3"}`}>
                  <p className="t-spec flex flex-wrap items-baseline gap-x-3">
                    <span className={cur ? "text-ink" : ""}>{d.time}</span>
                    <span className={`font-[560] ${cur ? "text-ink" : "text-ink-2"}`} style={{ fontFamily: "var(--font-sans)" }}>
                      {d.label}
                    </span>
                    <span>{d.capability}</span>
                  </p>
                  {cur && (
                    <div className="mt-3 grid gap-3">
                      <div>
                        <p className="t-label text-ink-3">Platform fact</p>
                        <p className="mt-1 text-ink">{d.fact}</p>
                      </div>
                      <div className="border-s border-ink ps-4">
                        <p className="font-guest text-[1.12rem] leading-snug text-ink italic md:text-[1.3rem]">
                          <span className="t-spec not-italic text-ink-3">[fixture] </span>
                          {d.words}
                        </p>
                        <p className="t-label mt-1 text-ink-3">The mind&apos;s words, unverified</p>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Budget meter: today's even share of what is left this month. */}
      <div className="border-t border-rule px-4 py-4 md:px-6">
        <div className="t-spec flex flex-wrap justify-between gap-2 text-ink-2">
          <span>
            Today&apos;s share <span className="text-ink">{usd(SHARE)}</span>
          </span>
          <span>
            settled <span className="text-ink">{usd(settled)}</span>
            {holding ? (
              <>
                {" "}
                · reserved <span className="text-ink">{usd(held)}</span> max
              </>
            ) : (
              <span className="hidden sm:inline"> · {usd(m.max - m.cost)} returned</span>
            )}
          </span>
        </div>
        <div className="relative mt-2 h-4 overflow-hidden border border-ink" aria-hidden>
          <div className="absolute inset-y-0 start-0 bg-ink transition-[width] duration-700 ease-out" style={{ width: pct(settled) }} />
          <div className="absolute inset-y-0 text-ink transition-[width] duration-500" style={{ ...hatch, insetInlineStart: pct(settled), width: pct(held) }} />
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-rule px-4 py-4 md:px-6">
        <button type="button" className="btn btn-ghost h-10 shrink-0 px-4" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous moment">
          Back
        </button>
        <label className="flex min-w-0 flex-1 items-center gap-3">
          <span className="sr-only">Moment in the day</span>
          <input
            type="range"
            min={0}
            max={DAY.length - 1}
            step={1}
            value={at}
            onChange={(e) => go(Number(e.target.value))}
            aria-valuetext={`${m.time}, ${m.label}`}
            className="w-full accent-[var(--ink)]"
          />
        </label>
        <button type="button" className="btn btn-primary h-10 shrink-0 px-4" onClick={() => (last ? go(0) : go(at + 1))}>
          {last ? "Replay" : "Next"}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {`${m.time}, ${m.label}. ${m.fact} Settled ${usd(m.cost)} of a ${usd(m.max)} maximum.`}
      </p>
      {last && (
        <p className="border-t border-rule px-4 py-3 text-ink-2 md:px-6">
          Settled at <span className="text-ink">{usd(DAY.reduce((s, d) => s + d.cost, 0))}</span>, inside today&apos;s share. A call whose maximum did not fit would be refused before it ran.
        </p>
      )}
    </div>
  );
}
