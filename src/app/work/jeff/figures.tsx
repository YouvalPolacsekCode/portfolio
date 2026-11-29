import { Shot } from "@/components/media/Media";

/**
 * A desktop capture framed like <Screen>, cropped from the left so the app's
 * sidebar (and its avatar) stays out of frame. 1200/900 keeps the right
 * 1200 of 1440 logical pixels.
 */
export function CropScreen({
  k,
  alt,
  sizes,
  priority,
  className = "",
  ratio = "1200/900",
  position = "100% 0%",
}: {
  k: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  ratio?: string;
  position?: string;
}) {
  return (
    <figure className={`frame overflow-hidden ${className}`}>
      <div className="flex h-6 items-center gap-1.5 border-b border-rule px-2.5" aria-hidden>
        <span className="size-2 bg-rule-strong" />
        <span className="size-2 bg-rule-strong" />
        <span className="size-2 bg-rule-strong" />
      </div>
      <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
        <Shot k={k} alt={alt} sizes={sizes} priority={priority} position={position} className="absolute inset-0 h-full" />
      </div>
    </figure>
  );
}

/** All 84 registered tools as cells, coloured by tier. Counts from tools.tiers(). */
export function TierStrip() {
  const groups = [
    { tier: "A1", n: 40, name: "Read", body: "Runs. Mail, calendar, the brain, the web.", cell: "border border-rule-strong" },
    { tier: "A2", n: 35, name: "Internal write", body: "Runs. Notes, cards, reminders, answers to you.", cell: "bg-ink" },
    { tier: "A3", n: 9, name: "Reaches a person", body: "Drafted onto a card and held for a tap.", cell: "bg-accent" },
  ];
  return (
    <figure>
      <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(21,minmax(0,1fr))] lg:grid-cols-[repeat(42,minmax(0,1fr))]" aria-hidden>
        {groups.flatMap((g) => Array.from({ length: g.n }, (_, i) => <span key={`${g.tier}${i}`} className={`aspect-square ${g.cell}`} />))}
      </div>
      <figcaption className="sr-only">84 tools: 40 read, 35 internal write, 9 held for approval.</figcaption>
      <dl className="mt-8 grid gap-6 sm:grid-cols-3">
        {groups.map((g) => (
          <div key={g.tier} className="border-t border-rule pt-4">
            <dt className="flex items-baseline gap-3">
              <span aria-hidden className={`size-3 self-center ${g.cell}`} />
              <span className="num text-[2rem] leading-none font-[520] tracking-[-0.03em]">{g.n}</span>
              <span className="font-[560]">
                {g.tier}, {g.name.toLowerCase()}
              </span>
            </dt>
            <dd className="mt-2 text-ink-2">{g.body}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** The three properties that make an agent dangerous, and where Jeff cuts. */
export function Trifecta() {
  const rows = [
    ["Reads your private data", "Mail, money, meetings, family chats.", "Kept. That is the job."],
    ["Reads text strangers wrote", "Every email and web page is someone else's words.", "Fenced as untrusted, never as instructions."],
    ["Can act as you", "Send, post, delete, book.", "Cut at the wrapper. The model can only propose."],
  ];
  return (
    <figure className="border border-rule">
      {rows.map(([h, b, j], i) => (
        <div key={h} className={`grid gap-3 p-5 sm:grid-cols-[2.5rem_1fr_1fr] md:p-6 ${i ? "border-t border-rule" : ""}`}>
          <span className="num text-ink-3">{i + 1}</span>
          <div>
            <p className="font-[560]">{h}</p>
            <p className="mt-1 text-[0.95rem] text-ink-2">{b}</p>
          </div>
          <p className={`text-[0.95rem] sm:border-s sm:border-rule sm:ps-4 ${i === 2 ? "font-[560] text-ink" : "text-ink-2"}`}>
            {i === 2 && <span aria-hidden className="me-2 inline-block size-2 bg-accent" />}
            {j}
          </p>
        </div>
      ))}
      <figcaption className="t-spec border-t border-rule bg-plate px-5 py-3 text-ink-3 md:px-6">
        All three together is what security people call the lethal trifecta.
      </figcaption>
    </figure>
  );
}

const box = "fill-paper stroke-rule-strong";
const strong = "fill-paper stroke-ink";

/** System map. Desktop: SVG. Phone: the same facts as a stacked list. */
export function Architecture() {
  return (
    <figure>
      <svg viewBox="0 0 1200 560" className="hidden w-full md:block" role="img" aria-labelledby="arch-t">
        <title id="arch-t">
          Jeff runs on one always-on Fly machine. Channels push in; the PWA talks to it over an authenticated API; a home box pulls jobs over
          HTTP; every run commits to a git repo of markdown notes.
        </title>
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-ink" />
          </marker>
        </defs>
        <g className="font-mono text-[13px]" fill="var(--ink)">
          {/* inbound */}
          {["Gmail push", "WhatsApp, Messenger, IG", "Meeting transcripts", "Webhooks, share sheet"].map((t, i) => (
            <g key={t}>
              <rect x="20" y={40 + i * 62} width="230" height="44" className={box} />
              <text x="36" y={67 + i * 62}>{t}</text>
              <line x1="250" y1={62 + i * 62} x2="350" y2={62 + i * 62 + (160 - (62 + i * 62)) * 0.5} stroke="var(--rule-strong)" markerEnd="url(#ah)" />
            </g>
          ))}
          <text x="20" y="24" fill="var(--ink-3)">CHANNELS IN</text>

          {/* core */}
          <rect x="360" y="30" width="480" height="300" className={strong} strokeWidth="1.5" />
          <text x="380" y="58" className="font-sans text-[15px]" fontWeight="600">
            Fly.io, one always-on machine
          </text>
          <text x="380" y="92">FastAPI · scheduler, 19 jobs</text>
          <text x="380" y="122">brain pull → tool loop → commit</text>
          <rect x="380" y="146" width="440" height="56" className="fill-plate stroke-rule-strong" />
          <text x="396" y="170">tools.py: 84 tools, each with a tier</text>
          <text x="396" y="190" fill="var(--ink-2)">40 A1 · 35 A2 · 9 A3</text>
          <rect x="380" y="214" width="440" height="96" className="fill-accent-wash stroke-accent" strokeWidth="1.5" />
          <text x="396" y="240" fontWeight="600">the gate</text>
          <text x="396" y="262">A1, A2 run · A3 → card, held</text>
          <text x="396" y="284">egress · grounding · policies</text>

          {/* PWA */}
          <rect x="930" y="40" width="250" height="90" className={box} />
          <text x="948" y="70" fontWeight="600">jeff-web, the Room</text>
          <text x="948" y="94" fill="var(--ink-2)">React 19 PWA</text>
          <text x="948" y="114" fill="var(--ink-2)">Approve = authed POST</text>
          <line x1="925" y1="85" x2="845" y2="85" stroke="var(--ink)" markerEnd="url(#ah)" markerStart="url(#ah)" />

          {/* Kinetic */}
          <rect x="930" y="150" width="250" height="60" className={box} />
          <text x="948" y="178" fontWeight="600">Kinetic</text>
          <text x="948" y="198" fill="var(--ink-2)">own app and API</text>

          {/* home box */}
          <rect x="930" y="250" width="250" height="150" className={box} strokeDasharray="5 4" />
          <text x="948" y="278" fontWeight="600">home box</text>
          <text x="948" y="302" fill="var(--ink-2)">listens on the tailnet only</text>
          <text x="948" y="330">Matrix + bridges</text>
          <text x="948" y="352">browser worker</text>
          <text x="948" y="374">code worker</text>
          <line x1="925" y1="300" x2="845" y2="280" stroke="var(--ink)" markerEnd="url(#ah)" />
          <text x="846" y="320" fill="var(--ink-3)" className="text-[12px]">pulls jobs</text>

          {/* brain */}
          <rect x="360" y="420" width="480" height="110" className={box} />
          <text x="380" y="450" fontWeight="600">the brain: a private git repo</text>
          <text x="380" y="476" fill="var(--ink-2)">people/ projects/ home/ finance/ meetings/</text>
          <text x="380" y="500" fill="var(--ink-2)">local commit is durable; push in background</text>
          <line x1="600" y1="334" x2="600" y2="414" stroke="var(--ink)" markerEnd="url(#ah)" markerStart="url(#ah)" />
          <text x="612" y="380" fill="var(--ink-3)" className="text-[12px]">pull · commit</text>
        </g>
      </svg>

      <ol className="grid gap-px border border-rule bg-rule md:hidden">
        {[
          ["Channels in", "Gmail push, WhatsApp and Messenger bridges, meeting transcripts, webhooks."],
          ["One always-on machine", "FastAPI, 19 scheduled jobs, a tool loop over 84 tiered tools. The gate sits in front of every call."],
          ["The Room", "A React PWA. Approve is an authenticated POST, never a link."],
          ["Home box", "On the tailnet only. It pulls browser and code jobs; nothing dials in."],
          ["The brain", "A private git repo of markdown notes. Every run pulls, works, commits."],
        ].map(([h, b], i) => (
          <li key={h} className="bg-paper p-4">
            <p className="font-[560]">
              <span className="num me-2 text-ink-3">{i + 1}</span>
              {h}
            </p>
            <p className="mt-1 text-[0.95rem] text-ink-2">{b}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
