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
        <ul className="grid content-center" aria-label="Channels it reads">
          {CHANNELS.map((c) => (
            <li key={c} className="flex h-11 items-center justify-between gap-3 border-t border-rule first:border-t-0">
              <span className="text-[1rem] text-ink">{c}</span>
              <span aria-hidden className="size-1.5 bg-ink-3" />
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
          <ul className="t-spec grid gap-1.5 px-4 py-4">
            {TREE.map((d) => (
              <li key={d.dir} className="grid grid-cols-[7rem_1fr] gap-2">
                <span className={d.locked ? "text-accent" : "text-ink"}>{d.dir}</span>
                <span className="text-ink-3">
                  {d.files.join("  ")}
                  {d.locked && <span className="text-accent"> · no tool can write</span>}
                </span>
              </li>
            ))}
          </ul>
          <p className="t-spec border-t border-rule px-4 py-2.5 text-ink-2">git pull → run → git commit</p>
        </div>
      </div>
      <figcaption className="t-spec mt-4 text-ink-3">
        Fig. 1 · Channels in, one memory. File names are fictional; the folders are the real layout.
      </figcaption>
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
    <div className={`border bg-paper p-5 ${accent ? "border-accent" : "border-rule-strong"}`}>
      <p className="font-guest text-[1.5rem] leading-tight text-ink">{title}</p>
      <p className="t-label mt-1 text-ink-3">{sub}</p>
      {children}
    </div>
  );
}

/** Fly holds the brain and the gate; the home box pulls jobs and never listens to the internet. */
export function HomeBox() {
  return (
    <figure>
      <div className="grid items-center gap-4 md:grid-cols-[1fr_9rem_1fr]">
        <Node title="Jeff" sub="Always on, in the cloud">
          <ul className="mt-4 grid gap-1.5 text-[0.95rem] text-ink-2">
            <li>The brain and the gate</li>
            <li>Queues a job when you ask for an errand</li>
            <li>Posts the result back into the chat</li>
          </ul>
        </Node>
        <div className="flex flex-col items-center gap-2 py-2 text-center" aria-hidden>
          <span className="t-label text-ink-3">polls for jobs</span>
          <span className="flex w-full items-center">
            <span className="text-accent">◂</span>
            <span className="h-px flex-1 bg-accent" />
          </span>
          <span className="t-label text-ink-3">over HTTP</span>
        </div>
        <Node title="The home box" sub="Tailnet only, no inbound port" accent>
          <ul className="mt-4 grid gap-1.5 text-[0.95rem] text-ink-2">
            <li>Browser worker: a real browser, paused for any SMS code</li>
            <li>Logins filled from a sealed vault the model never sees</li>
            <li>Code worker: Claude Code in a clone, opens a pull request</li>
          </ul>
        </Node>
      </div>
      <figcaption className="t-spec mt-4 text-ink-3">Fig. 3 · The house asks the cloud for work.</figcaption>
    </figure>
  );
}
