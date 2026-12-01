"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ACCOUNTS, HORIZON_DAYS, fmtDate, ils, type Decision } from "./engine";
import { AMBER, RED } from "./tokens";

const TALL = 244;
const SHORT = 184;
const PAD = { t: 26, r: 14, b: 40, l: 14 };
const TICKS = [0, 11, 33, 45];
const ease = [0.2, 0, 0, 1] as const;
const halo = {
  paintOrder: "stroke",
  stroke: "var(--paper)",
  strokeWidth: 4,
  strokeLinejoin: "round",
} as const;

/** Step path with a fixed command count, so motion can interpolate between states. */
function stepPath(vals: number[], x: (i: number) => number, y: (v: number) => number) {
  let d = `M ${x(0).toFixed(1)} ${y(vals[0]).toFixed(1)}`;
  for (let i = 1; i < vals.length; i++) d += ` H ${x(i).toFixed(1)} V ${y(vals[i]).toFixed(1)}`;
  return d;
}

export function CashLine({ d }: { d: Decision }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const H = w < 520 ? SHORT : TALL;
  const acc = d.account;
  const base = d.base.map((p) => p.balance);
  const after = d.after.map((p) => p.balance);
  const top = Math.max(...base, ...after);
  const bottom = Math.min(acc.floor, ...after);
  const span = Math.max(1, top - bottom);
  const hi = top + span * 0.06;
  const lo = Math.max(Math.min(0, bottom), bottom - span * 0.22);
  const x = (i: number) => PAD.l + (i / HORIZON_DAYS) * (w - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b);
  const idx = (date: string) => d.base.findIndex((p) => p.date === date);
  const breached = d.hr.headroom < 0;
  const minI = idx(d.hr.minDate);
  const gap = y(acc.floor) - y(d.hr.minBalance);
  const lowAbove = gap > 0 && gap < 30;
  const unverified = ACCOUNTS[acc.id].events.filter((e) => e.unverified);
  const t = { duration: 0.4, ease };

  const summary = `${acc.name}, next 45 days. Lowest point ${ils(d.hr.minBalance)} on ${fmtDate(d.hr.minDate)}, ${
    breached ? `${ils(-d.hr.headroom)} below` : `${ils(d.hr.headroom)} above`
  } the ${ils(acc.floor)} safety buffer.`;

  return (
    <figure className="min-w-0">
      <div ref={ref} className="relative w-full">
        <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={summary} className="block overflow-visible">
          {/* floor */}
          <motion.line
            x1={PAD.l}
            x2={w - PAD.r}
            initial={false}
            animate={{ y1: y(acc.floor), y2: y(acc.floor) }}
            transition={t}
            stroke={breached ? RED : "var(--ink-2)"}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <motion.text
            x={x(21)}
            initial={false}
            animate={{ y: y(acc.floor) - 6 }}
            transition={t}
            textAnchor="middle"
            style={halo}
            className="fill-ink-2 font-mono text-[12px]"
          >
            Safety buffer {ils(acc.floor)}
          </motion.text>

          {/* base and after */}
          <motion.path
            initial={false}
            animate={{ d: stepPath(base, x, y) }}
            transition={t}
            fill="none"
            stroke="var(--ink-3)"
            strokeWidth={1.25}
            strokeDasharray="2 3"
          />
          <motion.path
            initial={false}
            animate={{ d: stepPath(after, x, y) }}
            transition={t}
            fill="none"
            stroke="var(--ink)"
            strokeWidth={1.75}
            strokeLinejoin="miter"
          />

          {/* unverified funding: shown, not counted */}
          {unverified.map((e) => {
            const i = idx(e.date);
            return (
              <g key={e.date}>
                <line x1={x(i)} x2={x(i)} y1={PAD.t - 14} y2={H - PAD.b} stroke="var(--rule-strong)" strokeDasharray="1 3" />
                <rect x={x(i) - 4} y={PAD.t - 18} width={8} height={8} fill="var(--paper)" stroke="var(--ink-3)" />
              </g>
            );
          })}

          {/* where the money leaves the bank */}
          {d.cashHits.map((h, k) => {
            const i = idx(h.date);
            if (i < 0) return null;
            return (
              <motion.g key={`${h.date}-${k}`} initial={false} animate={{ x: x(i), y: y(after[i]) }} transition={t}>
                <rect x={-4.5} y={-4.5} width={9} height={9} fill={AMBER} />
                <text
                  y={-10}
                  style={halo}
                  fill={AMBER}
                  textAnchor={i > HORIZON_DAYS - 6 ? "end" : "middle"}
                  className="font-mono text-[12px]"
                >
                  {ils(h.amount)}
                </text>
              </motion.g>
            );
          })}

          {/* lowest point */}
          {minI >= 0 && (
            <motion.g initial={false} animate={{ x: x(minI), y: y(d.hr.minBalance) }} transition={t}>
              <rect x={-3} y={-3} width={6} height={6} fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.5} />
              <text
                y={lowAbove ? -9 : 16}
                style={halo}
                textAnchor={minI > HORIZON_DAYS - 8 ? "end" : minI < 6 ? "start" : "middle"}
                className="fill-ink font-mono text-[12px]"
              >
                low {ils(d.hr.minBalance)}
              </text>
            </motion.g>
          )}

          {/* axis */}
          <line x1={PAD.l} x2={w - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke="var(--rule)" />
          {TICKS.map((i) => (
            <text
              key={i}
              x={x(i)}
              y={H - 8}
              textAnchor={i === 0 ? "start" : i === HORIZON_DAYS ? "end" : "middle"}
              className="fill-ink-3 font-mono text-[12px]"
            >
              {fmtDate(d.base[i].date)}
            </text>
          ))}
        </svg>
      </div>
      <figcaption aria-hidden className="t-spec mt-3 hidden flex-wrap gap-x-5 gap-y-1.5 text-ink-3 md:flex">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="h-[2px] w-5 bg-ink" /> With the purchase
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="w-5 border-t border-dashed border-ink-3" /> Without
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-2" style={{ background: AMBER }} /> Cash leaves the bank
        </span>
        {unverified.length > 0 && (
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="size-2 border border-ink-3" /> Noa&apos;s top-up: not counted until it lands
          </span>
        )}
      </figcaption>
    </figure>
  );
}
