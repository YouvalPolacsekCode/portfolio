"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { asset } from "@/lib/site";
import { prepare } from "./speech";

/* ---------------------------------------------------------------- shared */

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`t-spec h-8 border px-2.5 text-[0.75rem] transition-colors ${
        on ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper text-ink-2 hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="t-label mb-2 text-ink-3">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </fieldset>
  );
}

const hex = (b: number) => b.toString(16).padStart(2, "0").toUpperCase();

/* ---------------------------------------------------------------- L-001 */

const MODES = [
  ["cool", 0x1],
  ["dry", 0x2],
  ["fan", 0x3],
  ["heat", 0x4],
  ["auto", 0x5],
] as const;
const FANS = [
  ["low", 0x1],
  ["medium", 0x2],
  ["high", 0x3],
  ["auto", 0x4],
] as const;
const MEANING = [
  "Constant header, 0x01 in every capture.",
  "Fan in the high nibble, mode in the low nibble.",
  "Temperature, doubled. The byte behind the bug.",
  "Unused in every capture.",
  "Unused in every capture.",
  "0xC0 on a power press, 0x30 on a settings press.",
  "0xC0 with swing on, 0x00 with it off.",
  "Nibble-sum checksum of bytes 0 to 6.",
];

export function irFrame(mode: number, fan: number, temp: number, swing: boolean, power: boolean) {
  const p = [0x01, (fan << 4) | mode, temp * 2, 0, 0, power ? 0xc0 : 0x30, swing ? 0xc0 : 0x00, 0];
  p[7] = p.slice(0, 7).reduce((a, b) => a + (b >> 4) + (b & 0x0f), 0) & 0xff;
  return p;
}

export function IrStage() {
  const [mode, setMode] = useState(0);
  const [fan, setFan] = useState(1);
  const [temp, setTemp] = useState(24);
  const [swing, setSwing] = useState(false);
  const [power, setPower] = useState(false);
  const [sel, setSel] = useState(2);
  const f = irFrame(MODES[mode][1], FANS[fan][1], temp, swing, power);
  const bits = f[2].toString(2).padStart(8, "0").split("");
  const bit1 = (f[2] >> 1) & 1;

  return (
    <div className="grid h-full gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,240px)_1fr] lg:gap-8">
      <div className="grid min-w-0 content-start gap-4">
        <Group label="Mode">
          {MODES.map(([k], i) => (
            <Chip key={k} on={i === mode} onClick={() => setMode(i)}>
              {k}
            </Chip>
          ))}
        </Group>
        <Group label="Fan">
          {FANS.map(([k], i) => (
            <Chip key={k} on={i === fan} onClick={() => setFan(i)}>
              {k}
            </Chip>
          ))}
        </Group>
        <div>
          <label htmlFor="lab-ir-temp" className="t-label mb-2 block text-ink-3">
            Temperature <span className="num text-ink">{temp}°C</span>
          </label>
          <input
            id="lab-ir-temp"
            type="range"
            min={16}
            max={31}
            value={temp}
            onChange={(e) => {
              setTemp(Number(e.target.value));
              setSel(2);
            }}
            className="w-full accent-[var(--ink)]"
          />
        </div>
        <Group label="Flags">
          <Chip on={swing} onClick={() => setSwing((v) => !v)}>
            swing
          </Chip>
          <Chip on={power} onClick={() => setPower((v) => !v)}>
            power press
          </Chip>
        </Group>
      </div>

      <div className="min-w-0">
        <p className="t-label text-ink-3">The frame the blaster sends</p>
        <div className="scroll-x mt-2">
          <div className="flex min-w-max gap-1">
            {f.map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSel(i)}
                aria-pressed={i === sel}
                aria-label={`Byte ${i}, hex ${hex(b)}`}
                className={`w-[44px] border py-2 text-center transition-colors sm:w-[56px] ${
                  i === sel ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper text-ink hover:border-ink"
                }`}
              >
                <span className={`t-spec block text-[0.65rem] ${i === sel ? "text-paper" : "text-ink-3"}`}>{i}</span>
                <span className="num mt-0.5 block font-mono text-[1rem]">{hex(b)}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[0.92rem] text-ink-2" aria-live="polite">
          <span className="t-spec text-ink">byte {sel}</span> {MEANING[sel]}
        </p>

        <div className="mt-6 border-t border-rule pt-5">
          <p className="t-label text-ink-3">Byte 2 in binary</p>
          <div className="mt-3 flex flex-wrap items-center gap-1">
            {bits.map((d, i) => {
              const isBit1 = 7 - i === 1;
              return (
                <span
                  key={i}
                  className={`num inline-flex h-10 w-9 items-center justify-center border font-mono text-[1.05rem] ${
                    isBit1 ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper text-ink-2"
                  }`}
                >
                  {d}
                </span>
              );
            })}
            <span className="t-spec ms-2 text-ink-2">
              = {f[2]} = {temp} × 2
            </span>
          </div>
          <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-ink" aria-live="polite">
            Bit 1 reads <span className="num font-[600]">{bit1}</span>, so the first decoder would say the AC is{" "}
            <strong className="font-[600]">{bit1 ? "on" : "off"}</strong>. Move the temperature one degree and it flips.
          </p>
          <p className="t-spec mt-4 text-[0.75rem] text-ink-3">checksum(bytes 0 to 6) = 0x{hex(f[7])} · held on 36 of 36 captures</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- L-002 */

const THRESHOLD = 0.65;
const HITS = 3;
// Fictional score traces, one value per 32 ms block (512 samples at 16 kHz).
const TRACES = {
  "The phrase": [0.02, 0.03, 0.05, 0.04, 0.08, 0.15, 0.31, 0.52, 0.71, 0.84, 0.9, 0.88, 0.62, 0.3, 0.12, 0.06, 0.04, 0.03, 0.02, 0.02, 0.03, 0.02, 0.02, 0.01],
  "A near miss": [0.02, 0.04, 0.03, 0.06, 0.12, 0.28, 0.49, 0.68, 0.72, 0.58, 0.41, 0.22, 0.1, 0.06, 0.04, 0.03, 0.05, 0.04, 0.03, 0.02, 0.02, 0.03, 0.02, 0.01],
  "A single spike": [0.03, 0.02, 0.04, 0.03, 0.05, 0.04, 0.06, 0.05, 0.04, 0.93, 0.07, 0.05, 0.04, 0.03, 0.05, 0.04, 0.03, 0.04, 0.02, 0.03, 0.02, 0.02, 0.03, 0.02],
} as const;
type TraceKey = keyof typeof TRACES;

function detect(scores: readonly number[]) {
  const win: boolean[] = [];
  for (let i = 0; i < scores.length; i++) {
    win.push(scores[i] >= THRESHOLD);
    if (win.length > HITS) win.shift();
    if (win.length === HITS && win.every(Boolean)) return i;
  }
  return -1;
}

export function WakeStage() {
  const [k, setK] = useState<TraceKey>("The phrase");
  const s = TRACES[k];
  const fired = detect(s);
  const W = 600;
  const H = 240;
  const pad = 28;
  const bw = (W - pad * 2) / s.length;
  const y = (v: number) => H - pad - v * (H - pad * 2);

  return (
    <div className="grid h-full content-start gap-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Group label="What the microphone hears">
          {(Object.keys(TRACES) as TraceKey[]).map((t) => (
            <Chip key={t} on={t === k} onClick={() => setK(t)}>
              {t}
            </Chip>
          ))}
        </Group>
        <span className="t-label inline-flex items-center gap-2 border border-ink px-2 py-1 text-ink">
          <span aria-hidden className="size-1.5 bg-ink" />
          Fictional scores. The rule is real.
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Score per 32 millisecond block for ${k}`}>
        <line x1={pad} x2={W - pad} y1={y(0)} y2={y(0)} stroke="var(--rule-strong)" />
        <line x1={pad} x2={W - pad} y1={y(THRESHOLD)} y2={y(THRESHOLD)} stroke="var(--ink)" strokeDasharray="4 4" />
        <text x={W - pad} y={y(THRESHOLD) - 6} textAnchor="end" className="fill-[var(--ink-2)] font-mono text-[11px]">
          0.65
        </text>
        {s.map((v, i) => {
          const over = v >= THRESHOLD;
          const inRun = fired >= 0 && i <= fired && i > fired - HITS;
          return (
            <rect
              key={i}
              x={pad + i * bw + 2}
              y={y(v)}
              width={bw - 4}
              height={Math.max(1, y(0) - y(v))}
              fill={inRun ? "var(--ink)" : over ? "var(--ink-3)" : "var(--rule-strong)"}
            />
          );
        })}
        {fired >= 0 && (
          <g>
            <line x1={pad + (fired + 1) * bw} x2={pad + (fired + 1) * bw} y1={pad - 8} y2={y(0)} stroke="var(--ink)" />
            <text x={pad + (fired + 1) * bw + 6} y={pad} className="fill-[var(--ink)] font-mono text-[11px]">
              wake
            </text>
          </g>
        )}
        <text x={pad} y={H - 8} className="fill-[var(--ink-3)] font-mono text-[10px]">
          0 ms
        </text>
        <text x={W - pad} y={H - 8} textAnchor="end" className="fill-[var(--ink-3)] font-mono text-[10px]">
          {s.length * 32} ms
        </text>
      </svg>
      <p className="max-w-[60ch] text-[1rem] text-ink" aria-live="polite">
        {fired >= 0
          ? `Three blocks in a row over 0.65: Ziggy wakes at ${(fired + 1) * 32} ms, then ignores the microphone for 1.2 s.`
          : `${s.filter((v) => v >= THRESHOLD).length} block${s.filter((v) => v >= THRESHOLD).length === 1 ? "" : "s"} over 0.65, never three in a row. Ziggy stays asleep.`}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- L-003 */

// Polygons in master-image coordinates (2160 x 2880), from src/define/puzzle.js.
const PIECES: { id: string; label: string; poly: number[][] }[] = [
  { id: "living", label: "Living", poly: [[775, 995], [1455, 995], [1455, 1060], [1625, 1060], [1625, 1370], [1455, 1370], [1455, 2505], [775, 2505]] },
  { id: "kitchen", label: "Kitchen", poly: [[775, 225], [1400, 225], [1400, 1005], [775, 1005]] },
  { id: "bed1", label: "Bedroom", poly: [[1360, 225], [2010, 225], [2010, 1060], [1360, 1060]] },
  { id: "bed2", label: "Bedroom 2", poly: [[150, 225], [815, 225], [815, 1010], [150, 1010]] },
  { id: "bath1", label: "Bathroom", poly: [[150, 1005], [545, 1005], [545, 1665], [150, 1665]] },
  { id: "bath2", label: "Bathroom 2", poly: [[1615, 1035], [2010, 1035], [2010, 1365], [1615, 1365]] },
  { id: "office", label: "Office", poly: [[540, 1005], [815, 1005], [815, 1665], [540, 1665]] },
  { id: "kids", label: "Kids", poly: [[150, 1655], [815, 1655], [815, 2505], [150, 2505]] },
  { id: "entrance", label: "Entrance", poly: [[1445, 1355], [2060, 1355], [2060, 1800], [1445, 1800]] },
  { id: "other", label: "Other room", poly: [[1445, 1795], [2010, 1795], [2010, 2505], [1445, 2505]] },
  { id: "balcony", label: "Balcony", poly: [[690, 2385], [1330, 2385], [1330, 2785], [690, 2785]] },
  { id: "yard", label: "Yard", poly: [[150, 2390], [690, 2390], [690, 2760], [1330, 2760], [1330, 2390], [2010, 2390], [2010, 2860], [150, 2860]] },
];

export function PuzzleStage() {
  const [on, setOn] = useState<string[]>(["living"]);
  const reduce = useReducedMotion();
  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const src = asset("/media/define/source-art/master-render-1536x2048-1536.webp");
  const hatch = "lab-hatch";

  return (
    <div className="grid h-full gap-5 p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,220px)]">
      <svg viewBox="0 0 2160 2880" className="mx-auto max-h-[560px] w-full" role="img" aria-label={`Home with ${on.length} of 12 rooms revealed`}>
        <defs>
          <pattern id={hatch} width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="36" stroke="var(--rule-strong)" strokeWidth="6" />
          </pattern>
          {PIECES.map((p) => (
            <clipPath id={`lab-pc-${p.id}`} key={p.id}>
              <polygon points={p.poly.map((xy) => xy.join(",")).join(" ")} />
            </clipPath>
          ))}
        </defs>
        <rect x="150" y="225" width="1910" height="2635" fill={`url(#${hatch})`} opacity="0.7" />
        {PIECES.map((p) => (
          <image
            key={p.id}
            href={src}
            width="2160"
            height="2880"
            clipPath={`url(#lab-pc-${p.id})`}
            style={{
              opacity: on.includes(p.id) ? 1 : 0,
              transform: on.includes(p.id) || reduce ? "none" : "translateY(24px)",
              transition: reduce ? "none" : "opacity 420ms cubic-bezier(0.2,0,0,1), transform 420ms cubic-bezier(0.2,0,0,1)",
            }}
          />
        ))}
        {PIECES.filter((p) => !on.includes(p.id)).map((p) => (
          <polygon key={p.id} points={p.poly.map((xy) => xy.join(",")).join(" ")} fill="none" stroke="var(--ink-3)" strokeWidth="4" strokeDasharray="18 14" />
        ))}
      </svg>
      <div className="min-w-0">
        <p className="t-label text-ink-3">Add rooms, in any order</p>
        <div className="mt-2 flex flex-wrap gap-1.5 md:grid md:grid-cols-2">
          {PIECES.map((p) => (
            <Chip key={p.id} on={on.includes(p.id)} onClick={() => toggle(p.id)}>
              {p.label}
            </Chip>
          ))}
        </div>
        <div className="mt-4 flex gap-1.5">
          <Chip on={false} onClick={() => setOn(PIECES.map((p) => p.id))}>
            all
          </Chip>
          <Chip on={false} onClick={() => setOn([])}>
            clear
          </Chip>
        </div>
        <p className="mt-4 text-[0.92rem] text-ink-2" aria-live="polite">
          {on.length} of 12 pieces. Shared walls overlap, so no seam shows.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- L-006 */

const SAMPLES = [
  "הדוד יכבה ב-6:30 (בעוד 45 דקות)",
  "יש 3 מכשירים דולקים: מזגן, מנורה וטלוויזיה",
  "2 מנורות דולקות במטבח ו-1 חדר ריק",
  "ב-23:00 המזגן יירד ל-24°",
];
const STEP_EN: Record<string, string> = { sanitize: "sanitize", pauses: "pauses", normalize: "normalize", wordfix: "wordfix" };

export function TtsStage() {
  const [text, setText] = useState(SAMPLES[0]);
  const trail = useMemo(() => prepare(text), [text]);
  const final = trail[trail.length - 1].out;

  return (
    <div className="grid h-full content-start gap-5 p-4 sm:p-6">
      <div>
        <label htmlFor="lab-tts-in" className="t-label text-ink-3">
          A reply, as Ziggy writes it
        </label>
        <input
          id="lab-tts-in"
          lang="he"
          dir="rtl"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 140))}
          className="mt-2 h-12 w-full border border-rule-strong bg-paper px-3 text-[1.15rem] text-ink focus:border-ink"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SAMPLES.map((s, i) => (
            <Chip key={s} on={s === text} onClick={() => setText(s)}>
              {`sample ${i + 1}`}
            </Chip>
          ))}
        </div>
      </div>
      <ol className="grid gap-px bg-rule">
        {trail.map((t) => (
          <li key={t.key} className="grid gap-1 bg-paper px-3 py-2.5 sm:grid-cols-[110px_1fr] sm:gap-4">
            <span className="t-label pt-1 text-ink-3">
              {STEP_EN[t.key]}
              <span className={`ms-2 ${t.changed ? "text-ink" : "text-ink-3"}`}>{t.changed ? "●" : "○"}</span>
            </span>
            <span>
              <span lang="he" dir="rtl" className={`block text-[1.05rem] ${t.changed ? "text-ink" : "text-ink-3"}`}>
                {t.out}
              </span>
              <span className="mt-0.5 block text-[0.8rem] text-ink-3">{t.what}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="text-[0.95rem] text-ink-2" aria-live="polite">
        The voice receives: <span lang="he" dir="rtl" className="text-ink">{final}</span>
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- L-007 */

// contactSheet() in Reelix src/main/analyze.ts: frame count by length, uniform
// times, scene midpoints only when there are no more shots than tiles.
export function sheetTimes(dur: number, scenes: number[]) {
  const n = dur <= 8 ? 6 : dur <= 40 ? 9 : dur <= 120 ? 12 : 16;
  const cols = n <= 9 ? 3 : 4;
  const times: number[] = [];
  const cuts = [0, ...scenes, dur];
  const mids = cuts.slice(0, -1).map((c, i) => (c + cuts[i + 1]) / 2).filter((t) => t > 0.2 && t < dur - 0.2);
  for (let i = 0; i < n; i++) times.push(Math.min(dur - 0.15, (dur * (i + 0.5)) / n));
  if (mids.length && mids.length <= n)
    for (const m of mids) {
      let best = 0;
      for (let i = 1; i < times.length; i++) if (Math.abs(times[i] - m) < Math.abs(times[best] - m)) best = i;
      times[best] = m;
    }
  times.sort((a, b) => a - b);
  return { n, cols, rows: Math.ceil(n / cols), times, usedMids: mids.length > 0 && mids.length <= n, shots: mids.length };
}

// The demo café reel, as Reelix's own review measured it (cafe-reel-review.json).
const REEL = { dur: 25.03, fps: 30, scenes: [2.3, 4.6, 7.5, 9.63, 11.6, 14, 15.87, 18.4, 20.23] };

export function SheetStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(0);
  const plan = useMemo(() => sheetTimes(REEL.dur, REEL.scenes), []);
  const tile = 360;
  const gap = 6;
  const W = plan.cols * tile + (plan.cols + 1) * gap;
  const H = plan.rows * tile + (plan.rows + 1) * gap;

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let alive = true;
    ctx.fillStyle = "#101010";
    ctx.fillRect(0, 0, W, H);
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.src = asset("/media/reelix/cafe-reel-9x16.mp4");
    const seek = (t: number) =>
      new Promise<void>((res) => {
        const on = () => {
          v.removeEventListener("seeked", on);
          res();
        };
        v.addEventListener("seeked", on);
        v.currentTime = t;
      });
    (async () => {
      await new Promise<void>((res) => {
        if (v.readyState >= 1) res();
        else v.addEventListener("loadedmetadata", () => res(), { once: true });
      });
      for (let i = 0; i < plan.times.length && alive; i++) {
        await seek(plan.times[i]);
        if (!alive) return;
        const col = i % plan.cols;
        const row = Math.floor(i / plan.cols);
        const x = gap + col * (tile + gap);
        const y = gap + row * (tile + gap);
        ctx.fillStyle = "#202020";
        ctx.fillRect(x, y, tile, tile);
        const s = Math.min(tile / v.videoWidth, tile / v.videoHeight);
        const w = v.videoWidth * s;
        const h = v.videoHeight * s;
        ctx.drawImage(v, x + (tile - w) / 2, y + (tile - h) / 2, w, h);
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(x, y, 110, 44);
        ctx.fillStyle = "#fff";
        ctx.font = "28px ui-monospace, monospace";
        ctx.textBaseline = "top";
        ctx.fillText(`${plan.times[i].toFixed(1)}s`, x + 10, y + 8);
        setDone(i + 1);
      }
    })();
    return () => {
      alive = false;
      v.removeAttribute("src");
      v.load();
    };
  }, [plan, W, H]);

  const frames = Math.round(REEL.dur * REEL.fps);
  return (
    <div className="grid h-full gap-5 p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
      <canvas
        ref={canvas}
        width={W}
        height={H}
        className="mx-auto aspect-square w-full max-w-[520px] bg-[#101010]"
        role="img"
        aria-label={`Contact sheet of a demo café reel, ${done} of ${plan.n} frames drawn`}
      />
      <div className="min-w-0 text-[0.95rem] text-ink-2">
        <p className="t-label text-ink-3">The plan for this clip</p>
        <dl className="t-spec mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-ink">
          <dt className="text-ink-3">length</dt>
          <dd>{REEL.dur}s</dd>
          <dt className="text-ink-3">tiles</dt>
          <dd>
            {plan.n} ({plan.cols}×{plan.rows})
          </dd>
          <dt className="text-ink-3">shots</dt>
          <dd>{plan.shots}</dd>
          <dt className="text-ink-3">times</dt>
          <dd>{plan.usedMids ? "shot midpoints" : "uniform"}</dd>
        </dl>
        <p className="mt-4">
          {plan.shots} shots and {plan.n} tiles: more shots than tiles, so the times stay uniform.
        </p>
        <p className="mt-3 text-ink" aria-live="polite">
          {done < plan.n ? `Drawing frame ${done + 1} of ${plan.n}` : `${plan.n} frames in one image, instead of ${frames}.`}
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- loops */

export function LoopStage({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    ref.current?.play().catch(() => setPlaying(false));
  }, []);
  return (
    <div className="relative h-full bg-[#0c0c0c]">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-contain"
        muted
        loop
        playsInline
        preload="auto"
        poster={asset(poster ?? `/media/${src}-poster.webp`)}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={asset(`/media/${src}.webm`)} type="video/webm" />
        <source src={asset(`/media/${src}.mp4`)} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) v.play();
          else v.pause();
        }}
        className="t-label absolute bottom-3 end-3 bg-paper px-2.5 py-1.5 text-ink"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
