"use client";

import { useId, useMemo, useState } from "react";
import { DemoBadge } from "@/components/site/Bits";
import { USD_ILS, ils, pct, run, usd } from "./engine";
import { NoTrade } from "./NoTrade";

const PRESETS: { label: string; index: number; fx: number }[] = [
  { label: "Today", index: 0, fx: 0 },
  { label: "Nasdaq -15%", index: -15, fx: 0 },
  { label: "USD weakens 10% vs ILS", index: 0, fx: -10 },
  { label: "Nasdaq -30%, shekel weakens 8%", index: -30, fx: 8 },
  { label: "Nasdaq +20%, shekel strengthens 6%", index: 20, fx: -6 },
];

function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const id = useId();
  const zero = ((0 - min) / (max - min)) * 100;
  const at = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-[540]">
          {label}
        </label>
        <output htmlFor={id} className="num font-mono text-[1.5rem] leading-none tracking-[-0.02em]">
          {format(value)}
        </output>
      </div>
      <p className="mt-1 text-[0.85rem] text-ink-3">{hint}</p>
      <div className="relative mt-3">
        {/* fill from zero to the thumb */}
        <div aria-hidden className="pointer-events-none absolute top-1/2 h-[3px] w-full -translate-y-1/2 bg-rule" />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 h-[3px] -translate-y-1/2 bg-accent"
          style={{ left: `${Math.min(zero, at)}%`, width: `${Math.abs(at - zero)}%` }}
        />
        <div aria-hidden className="pointer-events-none absolute top-1/2 h-3 w-px -translate-y-1/2 bg-ink-3" style={{ left: `${zero}%` }} />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={format(value)}
          className="relative block h-7 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-paper [&::-moz-range-thumb]:bg-ink [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-paper [&::-webkit-slider-thumb]:bg-ink"
        />
      </div>
      <div aria-hidden className="t-spec mt-1 flex justify-between text-ink-3">
        <span>{format(min)}</span>
        <span>0</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

// Sign carries the direction in text (AA in both themes); colour is kept for the bars.
const tone = (n: number) => (Math.abs(n) > 0.005 ? "text-ink" : "text-ink-2");

export function StressTest() {
  const [index, setIndex] = useState(-15);
  const [fx, setFx] = useState(0);
  const r = useMemo(() => run(index, fx), [index, fx]);
  const maxAbs = Math.max(1, ...r.rows.map((x) => Math.abs(x.changePct)));
  const active = PRESETS.find((p) => p.index === index && p.fx === fx)?.label;

  return (
    <div className="grid gap-px border border-rule-strong bg-rule-strong">
      {/* Head */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-paper px-5 py-3 md:px-7">
        <p className="font-[540]">
          What-if <span className="font-normal text-ink-3">· hypothetical, nothing is sent to a broker</span>
        </p>
        <DemoBadge>Synthetic prices on real ticker symbols</DemoBadge>
      </div>

      <div className="grid gap-px bg-rule-strong lg:grid-cols-12">
        {/* Controls */}
        <div className="bg-paper p-5 md:p-7 lg:col-span-5">
          <div className="space-y-8">
            <Slider
              label="Nasdaq shock"
              hint="Each position moves by its beta times the shock."
              value={index}
              min={-30}
              max={30}
              step={1}
              onChange={setIndex}
              format={(v) => pct(v, 0)}
            />
            <Slider
              label="USD/ILS"
              hint={`From ${USD_ILS.toFixed(4)} to ${r.rateAfter.toFixed(4)}. Moves only the shekel value.`}
              value={fx}
              min={-15}
              max={15}
              step={0.5}
              onChange={setFx}
              format={(v) => pct(v, v % 1 ? 1 : 0)}
            />
          </div>
          <div className="mt-8">
            <p className="text-[0.9rem] font-[540]">Scenarios</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  aria-pressed={active === p.label}
                  onClick={() => {
                    setIndex(p.index);
                    setFx(p.fx);
                  }}
                  className={`border px-3 py-1.5 text-[0.88rem] transition-colors ${
                    active === p.label ? "border-ink bg-ink text-paper" : "border-rule-strong hover:border-ink"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="bg-paper p-5 md:p-7 lg:col-span-7">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`Portfolio ${usd(r.afterUsd)}, ${pct(r.changePct, 2)}. In shekels ${ils(r.afterIls)}, ${pct(r.changeIlsPct, 2)}. Top 3 weight ${pct(r.after.top3 * 100, 1, false)}.`}
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-[0.85rem] text-ink-3">Portfolio value, USD</p>
              <p className="num mt-1 font-mono text-[clamp(1.9rem,3.6vw,2.8rem)] leading-none tracking-[-0.03em]">{usd(r.afterUsd)}</p>
              <p className={`num mt-2 font-mono ${tone(r.changeUsd)}`}>
                {usd(r.changeUsd, true)} <span className="text-ink-3">·</span> {pct(r.changePct, 2)}
              </p>
            </div>
            <div>
              <p className="text-[0.85rem] text-ink-3">
                In shekels ·{" "}
                <span lang="he" dir="rtl">
                  בשקלים
                </span>
              </p>
              <p className="num mt-1 font-mono text-[clamp(1.9rem,3.6vw,2.8rem)] leading-none tracking-[-0.03em]">{ils(r.afterIls)}</p>
              <p className={`num mt-2 font-mono ${tone(r.changeIls)}`}>
                {ils(r.changeIls, true)} <span className="text-ink-3">·</span> {pct(r.changeIlsPct, 2)}
              </p>
            </div>
          </div>

          {/* ILS split */}
          <div className="mt-6 border-t border-rule pt-4">
            <p className="text-[0.85rem] text-ink-3">The shekel change, split</p>
            <dl className="mt-2 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[0.85rem] text-ink-2">Price effect</dt>
                <dd className={`num font-mono text-[1.1rem] ${tone(r.priceEffectIls)}`}>{ils(r.priceEffectIls, true)}</dd>
              </div>
              <div>
                <dt className="text-[0.85rem] text-ink-2">Currency effect</dt>
                <dd className={`num font-mono text-[1.1rem] ${tone(r.fxEffectIls)}`}>{ils(r.fxEffectIls, true)}</dd>
              </div>
            </dl>
          </div>

          {/* Concentration */}
          <dl className="mt-6 grid grid-cols-3 gap-px border border-rule bg-rule">
            {[
              ["Top 3 weight", pct(r.after.top3 * 100, 1, false), pct((r.after.top3 - r.before.top3) * 100, 1)],
              ["Concentration (HHI)", r.after.hhi.toFixed(4), (r.after.hhi - r.before.hhi >= 0 ? "+" : "-") + Math.abs(r.after.hhi - r.before.hhi).toFixed(4)],
              ["Effective positions", r.after.effectiveN.toFixed(2), (r.after.effectiveN - r.before.effectiveN >= 0 ? "+" : "-") + Math.abs(r.after.effectiveN - r.before.effectiveN).toFixed(2)],
            ].map(([k, v, dlt]) => (
              <div key={k} className="bg-raised p-3">
                <dt className="text-[0.78rem] leading-tight text-ink-3">{k}</dt>
                <dd className="num mt-1 font-mono text-[1.1rem]">{v}</dd>
                <dd className="num font-mono text-[0.78rem] text-ink-3">{dlt} vs today</dd>
              </div>
            ))}
          </dl>
          <p className="t-spec mt-2 text-ink-3">Top 3: {r.after.top3Symbols.join(", ")}. Cash is held constant in USD.</p>
        </div>
      </div>

      {/* Positions */}
      <div className="bg-paper p-5 md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-[540]">Estimated impact by position</p>
          <DemoBadge>Synthetic</DemoBadge>
        </div>
        <table className="mt-4 w-full border-collapse text-[0.92rem]">
          <caption className="sr-only">Each synthetic position before and after the scenario</caption>
          <thead>
            <tr className="border-b border-rule text-left text-[0.8rem] text-ink-3">
              <th scope="col" className="py-2 pe-2 font-normal">
                Symbol
              </th>
              <th scope="col" className="hidden py-2 pe-2 font-normal sm:table-cell">
                Beta
              </th>
              <th scope="col" className="w-[38%] py-2 pe-2 font-normal">
                <span className="sr-only">Change, chart</span>
              </th>
              <th scope="col" className="py-2 pe-2 text-right font-normal">
                Change
              </th>
              <th scope="col" className="hidden py-2 pe-2 text-right font-normal md:table-cell">
                Value after
              </th>
              <th scope="col" className="py-2 text-right font-normal">
                Weight
              </th>
            </tr>
          </thead>
          <tbody>
            {r.rows.map((x) => {
              const w = (Math.abs(x.changePct) / maxAbs) * 50;
              return (
                <tr key={x.symbol} className="border-b border-rule">
                  <th scope="row" className="py-2 pe-2 text-left font-normal">
                    <span className="font-mono font-[500]">{x.symbol}</span>
                    <span className="block text-[0.75rem] text-ink-3 sm:hidden">beta {x.beta.toFixed(2)}</span>
                  </th>
                  <td className="num hidden py-2 pe-2 font-mono text-ink-2 sm:table-cell">{x.beta.toFixed(2)}</td>
                  <td className="py-2 pe-2" aria-hidden>
                    <div className="relative h-3">
                      <div className="absolute inset-y-0 left-1/2 w-px bg-rule-strong" />
                      <div
                        className={`absolute inset-y-0 transition-all duration-200 ${x.changePct < 0 ? "bg-ink" : "bg-accent"}`}
                        style={x.changePct < 0 ? { right: "50%", width: `${w}%` } : { left: "50%", width: `${w}%` }}
                      />
                    </div>
                  </td>
                  <td className={`num py-2 pe-2 text-right font-mono ${tone(x.changePct)}`}>{pct(x.changePct, 2)}</td>
                  <td className="num hidden py-2 pe-2 text-right font-mono md:table-cell">{usd(x.after)}</td>
                  <td className="num py-2 text-right font-mono text-ink-2">{pct(x.weightAfter * 100, 1, false)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="t-spec mt-3 text-ink-3">
          Index shock is transmitted through each position&apos;s historical beta; real moves will differ. Not investment advice.
        </p>
      </div>

      <NoTrade onScenario={() => {
        setIndex(-15);
        setFx(0);
      }} />
    </div>
  );
}
