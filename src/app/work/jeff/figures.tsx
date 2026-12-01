import type { ReactNode } from "react";
import { Shot } from "@/components/media/Media";

/* Figures for the Jeff case. Facts from research/decisions-jeff.md. */

const CHANNELS = ["Gmail", "WhatsApp", "Messenger", "Instagram", "Calendar", "Meeting transcripts", "Bank alerts", "Notion"];

const TREE: { dir: string; files: string[]; locked?: boolean }[] = [
  { dir: "people/", files: ["omar.md", "noa.md", "sam.md"] },
  { dir: "projects/", files: ["studio-site.md"] },
  { dir: "home/", files: ["water-heater.md"] },
  { dir: "finance/", files: ["subscriptions.md"] },
  { dir: "meetings/", files: ["design-review.md"] },
  { dir: "decisions/", files: ["launch-day.md"] },
  { dir: "jeff/", files: ["soul.md", "autonomy.md", "capture.md"], locked: true },
];

/** Every channel converges into one memory: a private git repo of markdown. */
export function Memory() {
  const n = CHANNELS.length;
  return (
    <figure>
      <div className="grid items-stretch gap-6 md:grid-cols-[minmax(0,15rem)_minmax(4rem,1fr)_minmax(0,26rem)] md:gap-0">
        <ul className="flex flex-wrap content-center gap-1.5 md:grid md:gap-0" aria-label="Channels it reads">
          {CHANNELS.map((c) => (
            <li key={c} className="flex items-center justify-between gap-3 border border-rule px-2 py-1 md:h-11 md:border-0 md:border-t md:px-0 md:py-0 md:first:border-t-0">
              <span className="text-[0.9rem] text-ink md:text-[1rem]">{c}</span>
              <span aria-hidden className="hidden size-1.5 bg-ink-3 md:block" />
            </li>
          ))}
        </ul>
        <svg aria-hidden viewBox={`0 0 100 ${n * 44}`} preserveAspectRatio="none" className="hidden h-full w-full self-center md:block" style={{ height: n * 44 }}>
          {CHANNELS.map((c, i) => (
            <path
              key={c}
              d={`M0 ${22 + i * 44} C 55 ${22 + i * 44}, 45 ${(n * 44) / 2}, 100 ${(n * 44) / 2}`}
              fill="none"
              stroke="var(--rule-strong)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <div className="border border-rule-strong bg-plate">
          <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
            <span className="t-label text-ink-2">brain/</span>
            <span className="t-label text-ink-3">private git repo</span>
          </div>
          <ul className="t-spec grid grid-cols-2 gap-1.5 px-4 py-4 sm:grid-cols-1">
            {TREE.map((d) => (
              <li key={d.dir} className={`grid gap-x-2 sm:grid-cols-[7rem_1fr] ${d.locked ? "col-span-2 grid-cols-[auto_1fr] sm:col-span-1" : ""}`}>
                <span className={d.locked ? "text-accent" : "text-ink"}>{d.dir}</span>
                <span className="text-ink-3">
                  <span className="hidden sm:inline">{d.files.join("  ")}</span>
                  {d.locked && <span className="text-accent"><span className="hidden sm:inline"> · </span>no tool can write</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="t-spec border-t border-rule px-4 py-2.5 text-ink-2">git pull → run → git commit</p>
        </div>
      </div>
    </figure>
  );
}

/** A dark-bezel phone for the night field (the house Phone uses an ink bezel, which is bone here). */
export function Device({ k, alt, className = "", sizes = "(min-width:1024px) 22vw, 60vw" }: { k: string; alt: string; className?: string; sizes?: string }) {
  return (
    <div className={`w-full max-w-[300px] border border-rule-strong bg-plate p-[6px] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden">
        <Shot k={k} alt={alt} sizes={sizes} className="absolute inset-0 h-full object-top" />
      </div>
    </div>
  );
}

function Node({ title, sub, children, accent }: { title: string; sub: string; children?: ReactNode; accent?: boolean }) {
  return (
    <div className={`border bg-paper p-3 sm:p-5 ${accent ? "border-accent" : "border-rule-strong"}`}>
      <p className="font-guest text-[1.25rem] leading-tight text-ink sm:text-[1.5rem]">{title}</p>
      <p className="t-label mt-1 text-ink-3">{sub}</p>
      {children}
    </div>
  );
}

/** Fly holds the brain and the gate; the home box pulls jobs and never listens to the internet. */
export function HomeBox() {
  return (
    <figure>
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 md:grid-cols-[1fr_9rem_1fr] md:items-center md:gap-4">
        <Node title="Jeff" sub="Always on, in the cloud">
          <ul className="mt-3 grid gap-1.5 text-[0.9rem] leading-snug text-ink-2 sm:mt-4 sm:text-[0.95rem]">
            <li>The brain and the gate</li>
            <li>Posts results back to the chat</li>
          </ul>
        </Node>
        <div className="flex flex-col items-center justify-center gap-2 py-2 text-center" aria-hidden>
          <span className="t-label hidden text-ink-3 md:block">polls for jobs</span>
          <span className="flex w-5 items-center md:w-full">
            <span className="text-accent">◂</span>
            <span className="h-px flex-1 bg-accent" />
          </span>
        </div>
        <Node title="The home box" sub="Tailnet only, no inbound port" accent>
          <ul className="mt-3 grid gap-1.5 text-[0.9rem] leading-snug text-ink-2 sm:mt-4 sm:text-[0.95rem]">
            <li>A real browser for errands</li>
            <li>Claude Code for code jobs</li>
          </ul>
        </Node>
      </div>
    </figure>
  );
}
