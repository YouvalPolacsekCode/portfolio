"use client";

import { useId, useMemo, useState } from "react";
import { DemoBadge } from "@/components/site/Bits";
import { USD_ILS, ils, pct, run, usd } from "./engine";
import { CORAL } from "./tokens";
import { useWide } from "./useWide";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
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
      <div className="relative mt-3">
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
    </div>
  );
}

/** A bar growing left (loss) or right (gain) from a centre line. */
/** Ticker motion: the bar jumps to its new length; nothing slides. Loss is coral, gain is teal. */
function Bar({ value, max }: { value: number; max: number }) {
  const w = max > 0 ? Math.min(50, (Math.abs(value) / max) * 50) : 0;
  return (
    <div className="relative h-3" aria-hidden>
      <div className="absolute inset-y-0 left-1/2 w-px bg-rule-strong" />
      <div
        className={`absolute inset-y-0 ${value < 0 ? "" : "bg-accent"}`}
        style={value < 0 ? { right: "50%", width: `${w}%`, background: CORAL } : { left: "50%", width: `${w}%` }}
      />
    </div>
  );
}

export function StressTest() {
  const [index, setIndex] = useState(-15);
  const [fx, setFx] = useState(0);
  const r = useMemo(() => run(index, fx), [index, fx]);
  const wide = useWide();
  const maxRow = Math.max(1, ...r.rows.map((x) => Math.abs(x.changeIlsPct)));
  const maxSplit = Math.max(1, Math.abs(r.priceEffectIls), Math.abs(r.fxEffectIls));
  const fxLabel = (v: number) => (v === 0 ? "0%" : `${v > 0 ? "+" : "-"}${Math.abs(v).toFixed(v % 1 ? 1 : 0)}%`);

  return (
    <div className="border border-rule-strong bg-paper">
      <div className="grid lg:grid-cols-12">
        {/* Controls */}
        <div className="border-b border-rule-strong p-5 md:p-7 lg:col-span-5 lg:border-e lg:border-b-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <DemoBadge>Synthetic prices</DemoBadge>
            <button
              type="button"
              onClick={() => {
                setIndex(0);
                setFx(0);
              }}
              disabled={index === 0 && fx === 0}
              className="shrink-0 border border-rule-strong px-3 py-1.5 text-[0.88rem] hover:border-ink disabled:opacity-40 disabled:hover:border-rule-strong"
            >
              Reset
            </button>
          </div>
          <div className="mt-5 space-y-5 md:mt-7 md:space-y-8">
            <Slider label="Nasdaq" value={index} min={-30} max={30} step={1} onChange={setIndex} format={(v) => pct(v, 0)} />
            <Slider label="Dollar vs shekel" value={fx} min={-15} max={15} step={0.5} onChange={setFx} format={fxLabel} />
          </div>
        </div>

        {/* Result */}
        <div className="min-w-0 p-5 md:p-7 lg:col-span-7">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {`Portfolio ${ils(r.afterIls)}, ${pct(r.changeIlsPct, 1)}. Prices ${ils(r.priceEffectIls, true)}, currency ${ils(r.fxEffectIls, true)}.`}
          </p>
          <p className="text-[0.85rem] text-ink-2">Portfolio in shekels, at {r.rateAfter.toFixed(2)} per dollar</p>
          <p className="num font-guest mt-2 text-[clamp(1.9rem,4vw,2.9rem)] leading-none">{ils(r.afterIls)}</p>
          <p className="num mt-3 font-mono text-ink">
            <span style={r.changeIls < 0 ? { color: CORAL } : undefined} className={r.changeIls > 0 ? "text-accent" : ""}>
              {ils(r.changeIls, true)} · {pct(r.changeIlsPct, 1)}
            </span>
            <span className="text-ink-3"> · {usd(r.afterUsd)} in dollars</span>
          </p>

          <dl className="mt-5 grid grid-cols-[7.5rem_1fr_auto] items-center gap-x-3 gap-y-2 border-t border-rule pt-4 text-[0.92rem]">
            <dt className="text-ink-2">Prices</dt>
            <dd>
              <Bar value={r.priceEffectIls} max={maxSplit} />
            </dd>
            <dd className="num text-right font-mono" style={r.priceEffectIls < 0 ? { color: CORAL } : undefined}>
              {ils(r.priceEffectIls, true)}
            </dd>
            <dt className="text-ink-2">Currency</dt>
            <dd>
              <Bar value={r.fxEffectIls} max={maxSplit} />
            </dd>
            <dd className="num text-right font-mono" style={r.fxEffectIls < 0 ? { color: CORAL } : undefined}>
              {ils(r.fxEffectIls, true)}
            </dd>
          </dl>

          {wide && (
            <table className="mt-6 hidden w-full border-collapse text-[0.9rem] md:table">
              <caption className="sr-only">Each synthetic position, change in shekels</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Symbol</th>
                  <th scope="col">Chart</th>
                  <th scope="col">Change</th>
                </tr>
              </thead>
              <tbody>
                {r.rows.map((x) => (
                  <tr key={x.symbol} className="border-t border-rule">
                    <th scope="row" className="w-[4.5rem] py-1.5 pe-2 text-left font-mono font-[500]">
                      {x.symbol}
                    </th>
                    <td className="py-1.5 pe-3">
                      <Bar value={x.changeIlsPct} max={maxRow} />
                    </td>
                    <td
                      className={`num w-[4.5rem] py-1.5 text-right font-mono ${x.changeIlsPct > 0 ? "text-accent" : ""}`}
                      style={x.changeIlsPct < 0 ? { color: CORAL } : undefined}
                    >
                      {pct(x.changeIlsPct, 1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="t-spec mt-3 text-ink-3">
            Each position moves by its beta. USD/ILS today {USD_ILS.toFixed(2)}. Hypothetical, not advice.
          </p>
        </div>
      </div>
    </div>
  );
}
