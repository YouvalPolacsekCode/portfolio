"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Roll } from "./Roll";
import { AMBER, RED } from "./tokens";
import { BUFFER, DAYS, END, SOFA, outcome, reason, type Outcome } from "./hero";
import { HORIZON_DAYS, fmtDate, ils } from "./engine";

const settle = { duration: 0.4, ease: [0.2, 0, 0, 1] as const };

function useWidth<T extends HTMLElement>(min = 300) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(760);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(min, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [min]);
  return [ref, w] as const;
}

function step(vals: number[], x: (i: number) => number, y: (v: number) => number) {
  let d = `M ${x(0).toFixed(1)} ${y(vals[0]).toFixed(1)}`;
  for (let i = 1; i < vals.length; i++) d += ` H ${x(i).toFixed(1)} V ${y(vals[i]).toFixed(1)}`;
  return d + ` H ${x(vals.length).toFixed(1)}`;
}

/** The hero: one slider moves a purchase's cash onto settlement dates, and safe to spend settles. */
export function SettleStrip() {
  const [n, setN] = useState(6);
  const o = useMemo(() => outcome(n), [n]);
  const id = useId();
  const later = o.pays.filter((p) => !p.inWindow);

  return (
    <MotionConfig reducedMotion="user">
      <figure className="border border-rule-strong">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule px-4 py-2.5 md:px-6">
          <span className="t-label text-ink-2">Fig. F-1.1 · Joint checking, the next 45 days</span>
          <span className="t-label inline-flex items-center gap-2 text-ink-3">
            <span aria-hidden className="size-1.5" style={{ background: AMBER }} />
            Fictional household · Revach&apos;s rules
          </span>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Readout */}
          <div className="border-b border-rule p-5 md:p-6 lg:col-span-4 lg:border-e lg:border-b-0">
            <p className="t-label text-ink-3">Safe to spend · until {fmtDate(END)}</p>
            <p
              className={`font-guest mt-3 text-[clamp(3rem,5.4vw,4.8rem)] leading-none tracking-[-0.01em] transition-colors duration-[400ms] ${o.safe ? "text-accent" : "text-ink-3"}`}
            >
              <Roll text={ils(o.safe)} />
            </p>
            <p aria-live="polite" className="mt-3 min-h-[4.2em] text-[0.98rem] leading-snug text-ink-2">
              <span className="sr-only">Safe to spend {ils(o.safe)}. </span>
              {reason(o)}
            </p>
            {/* The one control */}
            <div className="mt-4 border-t border-rule pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <label htmlFor={id} className="text-[1.02rem] text-ink">
                  A {ils(SOFA)} sofa on the card, in
                </label>
                <output htmlFor={id} className="font-guest text-[1.9rem] leading-none text-ink">
                  <Roll text={String(n)} /> <span className="text-[1rem] text-ink-2">{n === 1 ? "payment" : "payments"}</span>
                </output>
              </div>
              <input
                id={id}
                type="range"
                min={1}
                max={12}
                step={1}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                aria-valuetext={`${n} ${n === 1 ? "payment" : "payments"} of ${ils(o.pays[0].amount)}`}
                className="mt-4 block w-full"
                style={{ accentColor: AMBER }}
              />
              <div aria-hidden className="t-spec mt-1 flex justify-between text-ink-3">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} className={i + 1 === n ? "text-ink" : ""}>
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
            <dl className="mt-5 grid gap-2 border-t border-rule pt-4 text-[0.92rem]">
              <Row k="Counted as spending" v={`${ils(SOFA)}, once`} />
              <Row k="Cash inside the window" v={ils(o.inWindow)} />
              <Row k={`After ${fmtDate(END)}`} v={later.length ? `${later.length} × ${ils(later[0].amount)}` : "nothing"} />
            </dl>
          </div>

          {/* The strip */}
          <div className="min-w-0 p-4 md:p-6 lg:col-span-8">
            <Strip o={o} />
          </div>
        </div>

        <div className="border-t border-rule px-5 py-3 md:px-6">
          <p className="t-spec text-ink-3">
            The sofa is charged to its own planned budget, so here only its cash moves. Payments beyond {fmtDate(END)} are outside the
            forecast.
          </p>
        </div>
      </figure>
    </MotionConfig>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-3">{k}</dt>
      <dd className="font-guest text-[1.05rem] text-ink">{v}</dd>
    </div>
  );
}

const GUT = 64; // the gutter past the window, for later payments
const STRIP_H = 14;

function Strip({ o }: { o: Outcome }) {
  const [ref, w] = useWidth<HTMLDivElement>(300);
  const H = w < 520 ? 300 : 350;
  const top = 26;
  const stripY = H - 62;
  const chartB = stripY - 74; // the balance chart sits above the payment blocks
  const left = 2;
  const right = w - GUT;
  const cw = (right - left) / (HORIZON_DAYS + 1);
  const x = (i: number) => left + i * cw;
  const hi = 32000;
  const lo = 0;
  const y = (v: number) => top + (1 - (Math.max(lo, v) - lo) / (hi - lo)) * (chartB - top);
  const blockH = (amt: number) => Math.max(3, (amt / SOFA) * 64);
  const dayI = (d: string) => DAYS.indexOf(d);
  const short = o.room < 0;
  const lowX = x(o.lowI) + cw / 2;
  const later = o.pays.filter((p) => !p.inWindow);
  const settleDays = ["2026-12-10", "2027-01-10"].map(dayI);
  const narrow = w < 520;

  const summary = `Joint checking over 45 days. With the sofa in ${o.n} ${o.n === 1 ? "payment" : "payments"}, the lowest balance is ${ils(o.low)} on ${fmtDate(
    DAYS[o.lowI],
  )}, ${short ? `${ils(-o.room)} below` : `${ils(o.room)} above`} the ${ils(BUFFER)} buffer.`;

  return (
    <div ref={ref} className="relative w-full">
      <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={summary} className="block overflow-visible">
        <defs>
          <pattern id="rv-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="5" stroke={RED} strokeWidth="1.4" />
          </pattern>
        </defs>

        {/* month rules */}
        {DAYS.map((d, i) =>
          d.endsWith("-01") ? (
            <g key={d}>
              <line x1={x(i)} x2={x(i)} y1={top - 14} y2={stripY + STRIP_H} stroke="var(--rule)" />
              <text x={x(i) + 4} y={top - 6} className="fill-ink-3 font-mono text-[12px] tracking-[0.06em]">
                {d.slice(5, 7) === "12" ? "DEC" : "JAN"}
              </text>
            </g>
          ) : null,
        )}

        {/* shortfall: below the buffer */}
        <motion.path
          initial={false}
          animate={{ d: shortArea(o.after, x, y, cw) }}
          transition={settle}
          fill="url(#rv-hatch)"
          opacity={0.75}
        />

        {/* buffer */}
        <line x1={left} x2={right} y1={y(BUFFER)} y2={y(BUFFER)} stroke="var(--ink-2)" strokeDasharray="3 4" />
        <text
          x={narrow ? right : left}
          y={y(BUFFER) + 14}
          textAnchor={narrow ? "end" : "start"}
          className="fill-ink-2 font-mono text-[12px]"
          style={{ paintOrder: "stroke", stroke: "var(--paper)", strokeWidth: 4 }}
        >
          Buffer {ils(BUFFER)}
        </text>

        {/* balance: without, and with the sofa */}
        <path d={step(o.base, (i) => x(i), y)} fill="none" stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 3" />
        <motion.path
          initial={false}
          animate={{ d: step(o.after, (i) => x(i), y) }}
          transition={settle}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={1.75}
        />

        {/* the room left at the lowest point: this is safe to spend before the cap */}
        <motion.g initial={false} animate={{ x: lowX }} transition={settle}>
          {!short && (
            <motion.line
              initial={false}
              animate={{ y1: y(BUFFER), y2: y(o.low) }}
              transition={settle}
              x1={0}
              x2={0}
              stroke="var(--accent)"
              strokeWidth={3}
            />
          )}
          <motion.rect
            initial={false}
            animate={{ y: y(o.low) - 3.5 }}
            transition={settle}
            x={-3.5}
            width={7}
            height={7}
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth={1.5}
          />
          <motion.text
            initial={false}
            animate={{ y: y(o.low) - 10 }}
            transition={settle}
            textAnchor={o.lowI > HORIZON_DAYS - 8 ? "end" : "middle"}
            className="fill-ink font-mono text-[12px]"
            style={{
              paintOrder: "stroke",
              stroke: "var(--paper)",
              strokeWidth: 4,
            }}
          >
            low {ils(o.low)}
          </motion.text>
        </motion.g>

        {/* the day strip: Friday and Saturday shaded */}
        {DAYS.map((d, i) => {
          const dow = new Date(`${d}T00:00:00Z`).getUTCDay();
          const weekend = dow === 5 || dow === 6;
          return (
            <rect
              key={d}
              x={x(i) + 0.5}
              y={stripY}
              width={Math.max(1, cw - 1)}
              height={STRIP_H}
              fill={weekend ? "var(--rule)" : "transparent"}
              stroke="var(--rule-strong)"
              strokeWidth={0.75}
            />
          );
        })}
        {/* the gutter past the window */}
        <rect x={right + 8} y={stripY} width={GUT - 10} height={STRIP_H} fill="none" stroke="var(--rule-strong)" strokeDasharray="2 3" />

        {/* settlement dates */}
        {settleDays.map((i) => (
          <g key={i}>
            <line x1={x(i) + cw / 2} x2={x(i) + cw / 2} y1={stripY + STRIP_H} y2={stripY + STRIP_H + 8} stroke="var(--ink-2)" />
            <text x={x(i) + cw / 2} y={stripY + STRIP_H + 20} textAnchor="middle" className="fill-ink-2 font-mono text-[12px]">
              {fmtDate(DAYS[i])}
            </text>
            {!narrow && (
              <text
                x={x(i) + cw / 2}
                y={stripY + STRIP_H + 32}
                textAnchor="middle"
                className="fill-ink-3 font-mono text-[12px] tracking-[0.02em]"
              >
                CARD SETTLES
              </text>
            )}
          </g>
        ))}
        <text x={left} y={stripY + STRIP_H + 20} className="fill-ink-3 font-mono text-[12px]">
          {narrow ? "Today" : `Today, ${fmtDate(DAYS[0])}`}
        </text>
        <text x={w - 2} y={stripY + STRIP_H + 20} textAnchor="end" className="fill-ink-3 font-mono text-[12px]">
          {narrow ? "later" : `after ${fmtDate(END)}`}
        </text>

        {/* the sofa's cash, standing on the dates it leaves the bank */}
        {o.pays
          .filter((p) => p.inWindow)
          .map((p) => {
            const i = dayI(p.date);
            const h = blockH(p.amount);
            return (
              <g key={p.i}>
                <motion.rect
                  initial={false}
                  animate={{ y: stripY - h - 2, height: h }}
                  transition={settle}
                  x={x(i) - cw * 0.9}
                  width={cw * 2.8}
                  fill={AMBER}
                />
                <motion.text
                  initial={false}
                  animate={{ y: stripY - h - 8 }}
                  transition={settle}
                  x={x(i) + cw / 2}
                  textAnchor="middle"
                  className="font-mono text-[12px]"
                  fill={AMBER}
                >
                  {ils(p.amount)}
                </motion.text>
              </g>
            );
          })}
        {later.length > 0 && (
          <g>
            {later.slice(0, 10).map((p, k) => (
              <rect
                key={p.i}
                x={right + 12 + (k % 5) * 9}
                y={stripY - 10 - Math.floor(k / 5) * 9}
                width={7}
                height={7}
                fill={AMBER}
                opacity={0.55}
              />
            ))}
            <text x={right + 8 + (GUT - 10) / 2} y={stripY - 34} textAnchor="middle" className="font-mono text-[12px]" fill={AMBER}>
              +{later.length}
            </text>
          </g>
        )}
      </svg>
      <ul className="t-spec mt-2 flex flex-wrap gap-x-5 gap-y-1 text-ink-3">
        <li className="inline-flex items-center gap-2">
          <span aria-hidden className="h-[2px] w-5 bg-ink" /> Balance with the sofa
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden className="w-5 border-t border-dashed border-ink-3" /> Without
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden className="size-2" style={{ background: AMBER }} /> Sofa payment
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden className="h-3 w-[3px] bg-accent" /> Room above the buffer
        </li>
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="size-2.5"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, ${RED} 0 1.4px, transparent 1.4px 4px)`,
            }}
          />
          Below the buffer
        </li>
      </ul>
    </div>
  );
}

/** The area between the buffer and the balance wherever the balance is below it. Fixed command count. */
function shortArea(vals: number[], x: (i: number) => number, y: (v: number) => number, cw: number) {
  const yb = y(BUFFER);
  let d = "";
  vals.forEach((v, i) => {
    const yy = v < BUFFER ? y(v) : yb;
    d += `M ${x(i).toFixed(1)} ${yb.toFixed(1)} H ${(x(i) + cw).toFixed(1)} V ${yy.toFixed(1)} H ${x(i).toFixed(1)} Z `;
  });
  return d;
}
