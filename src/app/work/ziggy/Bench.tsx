import type { ReactNode } from "react";
import { Phone } from "@/components/media/Media";

/*
 * The hero: the kit laid out on a bench like a teardown. Every part is a
 * stock retail product (research/ziggy.md "Hardware"): no custom board, no
 * custom enclosure. The drawings are schematic line art, not the products'
 * industrial design, and carry no brand.
 *
 * Domestic motion: parts settle onto the mat, then each status light fades
 * up like a dimmer. Reduced motion: everything is simply there.
 */

const S = { stroke: "var(--ink)", strokeWidth: 1.5, fill: "var(--paper)", vectorEffect: "non-scaling-stroke" as const };
const thin = { stroke: "var(--rule-strong)", strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" as const };

function Led({ cx, cy, r = 3.5, i }: { cx: number; cy: number; r?: number; i: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="var(--accent)" className="zg-led" style={{ animationDelay: `${700 + i * 220}ms` }} />;
}

const MiniPC = ({ i }: { i: number }) => (
  <svg viewBox="0 0 220 210" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="208" height="190" rx="16" {...S} />
    <rect x="22" y="22" width="176" height="150" rx="8" {...thin} />
    {Array.from({ length: 9 }, (_, k) => (
      <line key={k} x1={56 + k * 12} y1="150" x2={56 + k * 12} y2="160" {...thin} stroke="var(--ink-3)" />
    ))}
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x={30 + k * 26} y="196" width="18" height="8" fill="var(--ink)" />
    ))}
    <rect x="150" y="196" width="34" height="8" fill="var(--ink)" />
    <Led cx={188} cy={36} i={i} />
  </svg>
);

const Dongle = ({ i, dashed = false }: { i: number; dashed?: boolean }) => (
  <svg viewBox="0 0 220 64" className="block h-auto w-full" aria-hidden>
    <rect x="4" y="20" width="42" height="24" {...S} strokeDasharray={dashed ? "4 3" : undefined} />
    <rect x="12" y="27" width="8" height="5" fill="var(--ink)" />
    <rect x="28" y="27" width="8" height="5" fill="var(--ink)" />
    <rect x="46" y="10" width="164" height="44" rx="10" {...S} strokeDasharray={dashed ? "4 3" : undefined} />
    <line x1="150" y1="18" x2="150" y2="46" {...thin} />
    {!dashed && <Led cx={190} cy={32} i={i} />}
  </svg>
);

const IrBlaster = ({ i }: { i: number }) => (
  <svg viewBox="0 0 150 150" className="block h-auto w-full" aria-hidden>
    <rect x="8" y="8" width="134" height="134" rx="36" {...S} />
    <circle cx="75" cy="66" r="30" fill="var(--ink)" />
    <circle cx="75" cy="66" r="30" fill="none" stroke="var(--ink-2)" strokeWidth="1" />
    <Led cx={75} cy={118} i={i} />
  </svg>
);

const Door = ({ i }: { i: number }) => (
  <svg viewBox="0 0 110 140" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="56" height="128" rx="6" {...S} />
    <rect x="74" y="34" width="28" height="72" rx="4" {...S} />
    <Led cx={34} cy={22} r={3} i={i} />
  </svg>
);

const Temp = ({ i }: { i: number }) => (
  <svg viewBox="0 0 120 120" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="108" height="108" rx="14" {...S} />
    {Array.from({ length: 12 }, (_, k) => (
      <circle key={k} cx={34 + (k % 4) * 17} cy={44 + Math.floor(k / 4) * 16} r="2.2" fill="var(--ink-3)" />
    ))}
    <Led cx={96} cy={22} r={3} i={i} />
  </svg>
);

const Motion = ({ i }: { i: number }) => (
  <svg viewBox="0 0 120 120" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="108" height="108" rx="20" {...S} />
    <circle cx="60" cy="60" r="32" {...thin} stroke="var(--ink)" />
    <circle cx="60" cy="60" r="20" {...thin} />
    <circle cx="60" cy="60" r="9" {...thin} />
    <Led cx={60} cy={102} r={3} i={i} />
  </svg>
);

const MmWave = ({ i }: { i: number }) => (
  <svg viewBox="0 0 120 150" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="108" height="138" rx="10" {...S} />
    <rect x="30" y="34" width="60" height="44" rx="4" {...thin} stroke="var(--ink)" />
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M${44 - k * 6} ${104 + k * 7} Q60 ${96 + k * 3} ${76 + k * 6} ${104 + k * 7}`} {...thin} stroke="var(--ink-2)" />
    ))}
    <Led cx={96} cy={20} r={3} i={i} />
  </svg>
);

const Bulb = ({ i }: { i: number }) => (
  <svg viewBox="0 0 90 140" className="block h-auto w-full" aria-hidden>
    <path d="M45 6 C 70 6 84 24 84 46 C 84 64 70 74 64 88 L 26 88 C 20 74 6 64 6 46 C 6 24 20 6 45 6 Z" {...S} />
    <circle cx="45" cy="46" r="22" fill="var(--accent)" className="zg-glow" style={{ animationDelay: `${700 + i * 220}ms` }} />
    {[0, 1, 2, 3].map((k) => (
      <rect key={k} x="28" y={92 + k * 9} width="34" height="6" fill="var(--ink)" />
    ))}
    <path d="M36 128 L54 128 L48 136 L42 136 Z" fill="var(--ink)" />
  </svg>
);

const Plug = ({ i }: { i: number }) => (
  <svg viewBox="0 0 130 130" className="block h-auto w-full" aria-hidden>
    <rect x="6" y="6" width="118" height="118" rx="22" {...S} />
    <circle cx="65" cy="65" r="38" {...thin} stroke="var(--ink)" />
    {/* Israeli type H: three flat pins in a V. */}
    <rect x="44" y="48" width="6" height="16" transform="rotate(-30 47 56)" fill="var(--ink)" />
    <rect x="80" y="48" width="6" height="16" transform="rotate(30 83 56)" fill="var(--ink)" />
    <rect x="62" y="74" width="6" height="16" fill="var(--ink)" />
    <Led cx={104} cy={24} r={3} i={i} />
  </svg>
);

type Part = { n: string; name: string; model: string; note: string; art: ReactNode; pos: string; w: string; mw?: string };

/* xl positions are percentages of the mat; below xl the parts flow in a grid. */
const PARTS: Part[] = [
  {
    n: "01",
    name: "Brain",
    model: "Beelink S12 Pro mini PC",
    note: "Runs Ziggy and Home Assistant. Keeps the radio backup.",
    art: <MiniPC i={0} />,
    mw: "max-w-[150px]",
    pos: "xl:left-[44%] xl:top-[7%]",
    w: "xl:w-[17%]",
  },
  {
    n: "02",
    name: "Zigbee coordinator",
    model: "SMLIGHT SLZB-07 or Sonoff Dongle-E",
    note: "Holds the network key.",
    art: <Dongle i={1} />,
    pos: "xl:left-[3%] xl:top-[66%]",
    w: "xl:w-[15%]",
  },
  {
    n: "03",
    name: "Thread radio",
    model: "A second SLZB-07, optional",
    note: "For Matter devices.",
    art: <Dongle i={2} dashed />,
    pos: "xl:left-[21%] xl:top-[66%]",
    w: "xl:w-[15%]",
  },
  {
    n: "04",
    name: "IR blaster",
    model: "Broadlink RM4",
    note: "Drives the home's own AC and TV.",
    art: <IrBlaster i={3} />,
    mw: "max-w-[96px]",
    pos: "xl:left-[64%] xl:top-[9%]",
    w: "xl:w-[9%]",
  },
  {
    n: "05",
    name: "Sensors",
    model: "Sonoff door, temperature, motion, mmWave",
    note: "Who is in which room, and how warm it is.",
    art: (
      <div className="grid grid-cols-4 items-end gap-[8%]">
        <Door i={4} />
        <Temp i={5} />
        <Motion i={6} />
        <MmWave i={7} />
      </div>
    ),
    pos: "xl:left-[44%] xl:top-[60%]",
    w: "xl:w-[20%]",
  },
  {
    n: "06",
    name: "Light and power",
    model: "Three Zigbee bulbs, one plug",
    note: "The plug takes an Israeli socket.",
    art: (
      <div className="grid grid-cols-4 items-end gap-[6%]">
        <Bulb i={8} />
        <Bulb i={9} />
        <Bulb i={10} />
        <Plug i={11} />
      </div>
    ),
    pos: "xl:left-[67%] xl:top-[60%]",
    w: "xl:w-[16%]",
  },
];

function Callout({ p }: { p: Part }) {
  return (
    <figcaption className="mt-3">
      <p className="flex items-baseline gap-2">
        <span className="t-spec bg-ink px-1.5 text-[0.75rem] leading-[1.35rem] text-paper">{p.n}</span>
        <span className="font-guest text-[1.02rem] leading-tight font-medium text-ink">{p.name}</span>
      </p>
      <p className="t-spec mt-1 text-[0.75rem] leading-snug text-ink-2">{p.model}</p>
      <p className="mt-1 max-w-[30ch] text-[0.85rem] leading-snug text-ink-2">{p.note}</p>
    </figcaption>
  );
}

/** The cutting mat: a hairline grid with a heavier rule every fifth line, and a ruler along the top. */
const MAT = {
  backgroundColor: "var(--plate)",
  backgroundImage: [
    "linear-gradient(to right, color-mix(in oklab, var(--rule-strong) 55%, transparent) 1px, transparent 1px)",
    "linear-gradient(to bottom, color-mix(in oklab, var(--rule-strong) 55%, transparent) 1px, transparent 1px)",
    "linear-gradient(to right, color-mix(in oklab, var(--rule) 70%, transparent) 1px, transparent 1px)",
    "linear-gradient(to bottom, color-mix(in oklab, var(--rule) 70%, transparent) 1px, transparent 1px)",
  ].join(","),
  backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
};

export function Bench({ children }: { children: ReactNode }) {
  return (
    <div className="relative border border-rule-strong" style={MAT}>
      <style>{`
        @keyframes zg-settle { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: none } }
        @keyframes zg-dim { from { opacity: 0.12 } to { opacity: 1 } }
        @keyframes zg-glow { from { opacity: 0 } to { opacity: 0.55 } }
        .zg-part { animation: zg-settle 520ms cubic-bezier(0.22,1,0.36,1) both }
        .zg-led { animation: zg-dim 1400ms ease-out both }
        .zg-glow { animation: zg-glow 1600ms ease-out both }
        .zg-glow { opacity: 0.55 }
        @media (prefers-reduced-motion: reduce) { .zg-part, .zg-led, .zg-glow { animation: none } }
      `}</style>
      {/* ruler */}
      <div
        aria-hidden
        className="h-3 border-b border-rule-strong"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--ink-3) 1px, transparent 1px), linear-gradient(to right, var(--rule-strong) 1px, transparent 1px)",
          backgroundSize: "120px 100%, 24px 50%",
          backgroundRepeat: "repeat-x",
        }}
      />
      <div className="relative px-5 pt-8 pb-8 sm:px-8 xl:min-h-[780px] xl:px-12 xl:pt-12">
        {/* The label card on the mat: lockup and claim. */}
        <div className="relative z-10 xl:w-[38%]">{children}</div>

        <figure className="mt-12 xl:mt-0">
          <ul aria-label="What is in the box" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:block">
            {PARTS.map((p, k) => (
              <li key={p.n} className={`zg-part group xl:absolute ${p.pos} ${p.w}`} style={{ animationDelay: `${k * 70}ms` }}>
                <figure>
                  <div className={`transition-transform duration-300 ease-out group-hover:-translate-y-0.5 ${p.mw ?? ""} xl:max-w-none`}>{p.art}</div>
                  <Callout p={p} />
                </figure>
              </li>
            ))}
            <li className="zg-part col-span-2 sm:col-span-1 xl:absolute xl:top-[6%] xl:right-[3%] xl:w-[13%]" style={{ animationDelay: "420ms" }}>
              <figure>
                <div className="mx-auto max-w-[180px] rotate-[3deg] xl:max-w-[220px]">
                  <Phone k="ziggy/app/home-mobile-en" alt="The Ziggy app home screen on a demo home: rooms and pinned devices" sizes="(min-width:1280px) 13vw, 45vw" />
                </div>
                <figcaption className="mt-5">
                  <p className="flex items-baseline gap-2">
                    <span className="t-spec bg-ink px-1.5 text-[0.75rem] leading-[1.35rem] text-paper">07</span>
                    <span className="font-guest text-[1.02rem] leading-tight font-medium text-ink">The app</span>
                  </p>
                  <p className="mt-1 max-w-[30ch] text-[0.85rem] leading-snug text-ink-2">The only part the family sees. Real build, demo home.</p>
                </figcaption>
              </figure>
            </li>
          </ul>
          <figcaption className="t-label mt-12 flex flex-wrap gap-x-6 gap-y-1 text-ink-3 xl:absolute xl:bottom-5 xl:left-12 xl:mt-0">
            <span>Fig. 01 · The kit, as it ships</span>
            <span>Stock parts, paired at the bench · Line drawings, not product photos</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
