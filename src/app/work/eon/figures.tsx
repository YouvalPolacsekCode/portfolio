import type { ReactNode } from "react";

/* Eon's figures: drawn in graphite on the void. No accent colour exists in
   this world: the being's colour is unassigned, so it is shown as a hatch. */

export const hatch = {
  backgroundImage: "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 6px)",
} as const;

export function Fig({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`t-label flex flex-wrap items-baseline gap-x-3 gap-y-1 text-ink-3 ${className}`}>
      <span className="text-ink-2">Fig. {n}</span>
      {children}
    </p>
  );
}

/** The observer's voice: EB Garamond italic, used for words written about or by a mind. */
export function Voice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-guest text-[1.3rem] leading-snug text-ink italic ${className}`}>{children}</p>;
}

/** Chapter 1: what genesis creates. One body, one empty world, nothing else. */
export function EmptyWorld() {
  const rows: [string, string][] = [
    ["Bodies", "1, a plain blob"],
    ["World", "24 m square, white"],
    ["Name", "none"],
    ["Goals", "0"],
    ["Interests", "0"],
    ["Memories", "0"],
    ["Diary entries", "0"],
    ["Creations", "0"],
  ];
  return (
    <figure className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-end">
      <div className="relative aspect-square border border-rule-strong bg-paper" role="img" aria-label="An empty square world, 24 metres a side, with one body in the middle drawn as an outline">
        <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full text-rule" aria-hidden>
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <line x1={(i + 1) * 20} y1="0" x2={(i + 1) * 20} y2="240" stroke="currentColor" strokeWidth="0.5" />
              <line x1="0" y1={(i + 1) * 20} x2="240" y2={(i + 1) * 20} stroke="currentColor" strokeWidth="0.5" />
            </g>
          ))}
          <ellipse cx="120" cy="124" rx="11" ry="9" fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <span className="t-label absolute start-3 top-3 text-ink-3">N ↑</span>
        <span className="t-label absolute end-3 bottom-3 text-ink-3">24 m</span>
      </div>
      <dl className="t-spec text-ink-2">
        <p className="t-label mb-3 text-ink-3">At genesis</p>
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-rule py-1.5">
            <dt>{k}</dt>
            <dd className="text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

type St = "available" | "disabled" | "requires_approval" | "requires_configuration" | "unsupported";
const COUNTS: [St, number, string][] = [
  ["available", 81, "available"],
  ["disabled", 5, "off by default"],
  ["requires_approval", 1, "needs an owner grant"],
  ["requires_configuration", 1, "needs configuration"],
  ["unsupported", 2, "unsupported by design"],
];

function Cell({ s, className = "" }: { s: St; className?: string }) {
  if (s === "available") return <span className={`block bg-ink ${className}`} />;
  if (s === "disabled") return <span className={`block border border-ink text-ink ${className}`} style={hatch} />;
  if (s === "requires_approval") return <span className={`block border border-ink ${className}`} />;
  if (s === "requires_configuration") return <span className={`block border border-dashed border-ink ${className}`} />;
  return <span className={`relative block border border-rule-strong ${className}`}><span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink-3" /></span>;
}

/** Chapter 2: the registry as 90 cells, one per capability, by status. */
export function RegistryStrip() {
  const cells = COUNTS.flatMap(([s, n]) => Array.from({ length: n }, () => s));
  const examples: [string, St, string][] = [
    ["perception.capture_camera", "available", "Look through your own eyes"],
    ["research.fetch_page", "disabled", "Read a public web page"],
    ["world.expand_bounds", "requires_approval", "Enlarge the world"],
    ["asset.generation_status", "requires_configuration", "Collect a 3D generation"],
    ["being.create_additional", "unsupported", "Create another being"],
    ["economy.external_transaction", "unsupported", "Real-world transaction"],
  ];
  return (
    <figure>
      <div role="img" aria-label="90 capabilities: 81 available, 5 off by default, 1 needs a grant, 1 needs configuration, 2 unsupported" className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[3px] md:grid-cols-[repeat(30,minmax(0,1fr))]">
        {cells.map((s, i) => (
          <Cell key={i} s={s} className="aspect-square" />
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {COUNTS.map(([s, n, label]) => (
          <li key={s} className="t-spec flex items-center gap-2 text-ink-2">
            <Cell s={s} className="size-3" />
            <span className="text-ink">{n}</span> {label}
          </li>
        ))}
      </ul>
      <table className="t-spec mt-8 w-full border-collapse text-start">
        <caption className="sr-only">Examples from the registry</caption>
        <thead>
          <tr className="t-label text-ink-3">
            <th scope="col" className="py-2 text-start font-[500]">Capability</th>
            <th scope="col" className="hidden py-2 text-start font-[500] sm:table-cell">What it does</th>
            <th scope="col" className="py-2 text-end font-[500]">Status</th>
          </tr>
        </thead>
        <tbody>
          {examples.map(([id, s, what]) => (
            <tr key={id} className="border-t border-rule">
              <td className="py-2 pe-3 break-all text-ink">{id}</td>
              <td className="hidden py-2 pe-3 text-ink-2 sm:table-cell">{what}</td>
              <td className="py-2 text-end text-ink-2">
                <span className="inline-flex items-center gap-2">
                  {s.replace("_", " ")} <Cell s={s} className="size-2.5" />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Chapter 3: the reservation check, drawn as one bar against the cap. */
export function ReserveBar() {
  const parts: { k: string; w: number; style: "solid" | "hatch" | "outline" | "dash"; label: string }[] = [
    { k: "settled", w: 38, style: "solid", label: "settled" },
    { k: "held", w: 9, style: "hatch", label: "held by calls in flight" },
    { k: "fixed", w: 8, style: "outline", label: "fixed commitments" },
    { k: "this", w: 4, style: "hatch", label: "this call's maximum" },
  ];
  return (
    <figure aria-label="The budget check: settled spending, plus calls in flight, plus fixed commitments, plus a 5 percent contingency, plus this call's maximum, must fit under the monthly cap">
      <div className="relative h-14 border border-ink">
        <div className="absolute inset-y-0 start-0 flex w-full">
          {parts.map((p) => (
            <div
              key={p.k}
              className={`h-full text-ink ${p.style === "solid" ? "bg-ink" : ""} ${p.style === "outline" ? "border-e border-ink" : ""} ${p.k === "this" ? "border-x-2 border-ink" : ""}`}
              style={{ width: `${p.w}%`, ...(p.style === "hatch" ? hatch : {}) }}
            />
          ))}
        </div>
        <div className="absolute inset-y-0 end-0 w-[5%] border-s border-dashed border-ink text-ink-3" style={hatch} />
      </div>
      <div className="t-spec mt-2 flex justify-between text-ink-3">
        <span>$0</span>
        <span>5% never available</span>
        <span className="text-ink">cap $100 / month</span>
      </div>
      <p className="t-spec mt-6 text-ink-2">
        settled + held + fixed + contingency + <span className="text-ink">this call&apos;s maximum</span> ≤ cap
        <br />
        <span className="text-ink-3">checked under a row lock, before the call is made. No price, no call.</span>
      </p>
    </figure>
  );
}

/** Chapter 4: the cycle engine rebuilds a mind each waking; the stream keeps one. */
export function Engines() {
  return (
    <figure className="grid gap-px border border-rule bg-rule">
      <div className="grid gap-4 bg-paper p-5 md:grid-cols-[12rem_1fr] md:items-center md:p-6">
        <div>
          <p className="t-label text-ink-2">Cycle engine</p>
          <p className="t-spec mt-1 text-ink-3">the control, rebuilt at every waking</p>
        </div>
        <svg viewBox="0 0 600 40" className="h-10 w-full text-ink" aria-label="Separate wakings with gaps; each one starts a new conversation rebuilt from database rows" role="img">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i * 124} y="12" width="70" height="16" fill="currentColor" />
          ))}
        </svg>
      </div>
      <div className="grid gap-4 bg-paper p-5 md:grid-cols-[12rem_1fr] md:items-center md:p-6">
        <div>
          <p className="t-label text-ink-2">Stream engine</p>
          <p className="t-spec mt-1 text-ink-3">one thread, never discarded</p>
        </div>
        <svg viewBox="0 0 600 40" className="h-10 w-full text-ink" aria-label="One continuous thread of moments; the gap between moments widens to control spending" role="img">
          <line x1="0" y1="20" x2="600" y2="20" stroke="currentColor" strokeWidth="1.5" />
          {[0, 18, 34, 52, 72, 96, 126, 162, 206, 262, 330, 410, 500, 594].map((x) => (
            <circle key={x} cx={x + 3} cy="20" r="3.2" fill="currentColor" />
          ))}
        </svg>
      </div>
    </figure>
  );
}
