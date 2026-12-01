import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Loop } from "@/components/media/Loop";
import { Shot } from "@/components/media/Media";

/* Figures for the Define Your Home case. Facts from research/decisions-define.md. */

export const DUSK = "#2B3A55";
const LIVE = "https://ziggy-home.com/define";

/** Architectural motion, in CSS: things rise from a floor line, staggered. */
export function RiseStyles() {
  return (
    <style>{`
      @keyframes df-rise { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
      @keyframes df-grow { from { transform: scaleY(0) } to { transform: scaleY(1) } }
      .df-rise { animation: df-rise 600ms cubic-bezier(0.2,0.8,0.2,1) both }
      .df-grow { transform-origin: bottom; animation: df-grow 600ms cubic-bezier(0.2,0.8,0.2,1) both }
      @media (prefers-reduced-motion: reduce) { .df-rise, .df-grow { animation: none } }
    `}</style>
  );
}

/**
 * The hero: a device stage where the device is a dollhouse. The real build
 * assembling, cropped to its 3D canvas, set in a dusk window on a walnut
 * plinth, with architectural dimension notes.
 */
export function Dollhouse() {
  return (
    <figure>
      <div className="relative grid gap-px md:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)]">
        {/* left notes */}
        <ol className="order-2 grid content-end gap-4 py-6 md:order-1 md:pe-8" aria-label="How a room is built">
          {["The floor rises", "The walls grow", "Furniture settles"].map((s, i) => (
            <li key={s} className="df-rise grid grid-cols-[2rem_1fr] items-baseline border-t border-rule pt-3" style={{ animationDelay: `${600 + i * 200}ms` }}>
              <span className="t-spec text-ink-3">0{i + 1}</span>
              <span className="font-guest text-[1.25rem] leading-tight text-ink">{s}</span>
            </li>
          ))}
        </ol>

        {/* the stage */}
        <div className="order-1 md:order-2">
          <div className="relative px-[7%] pt-[7%]" style={{ background: DUSK }}>
            <p className="t-label absolute top-3 left-4 text-[#EFE6DA]/75">Dusk · the real build</p>
            <div className="df-rise relative aspect-[555/600] overflow-hidden bg-[#F4EEE6]" style={{ animationDelay: "150ms" }}>
              <Loop
                src="define/video/define-assemble"
                poster="/media/define/video/define-assemble-late-1280.webp"
                label="Six rooms added and configured one by one while the apartment assembles in 3D, at three times speed"
                className="absolute top-[-11.7%] left-[-102.5%] h-auto w-[230.6%] max-w-none"
              />
            </div>
          </div>
          {/* walnut plinth */}
          <div aria-hidden className="df-grow h-3 bg-accent" />
          <div aria-hidden className="mx-[4%] h-1.5 bg-accent-ink" />
        </div>

        {/* right notes */}
        <div className="order-3 grid content-end gap-5 py-6 md:ps-8">
          <dl className="grid gap-4">
            {[
              ["Room slots", "12, on one fixed plan"],
              ["Scale", "1 px ≈ 1.085 cm, from the living room"],
              ["Speed", "3× in this loop"],
            ].map(([k, v], i) => (
              <div key={k} className="df-rise border-t border-rule pt-3" style={{ animationDelay: `${900 + i * 200}ms` }}>
                <dt className="t-label text-ink-3">{k}</dt>
                <dd className="mt-1 text-[0.95rem] leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={LIVE} rel="noopener" className="btn btn-primary w-full justify-between">
            Build yours, live <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
      <figcaption className="t-spec mt-4 text-ink-3">
        Fig. 01 · A synthetic home: AI-generated render and furniture, processed by his Blender scripts.
      </figcaption>
    </figure>
  );
}

function Units({ used, of }: { used: number; of: number }) {
  return (
    <span className="inline-flex gap-1" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={`size-3.5 border ${i < used ? "border-ink bg-ink" : "border-ink-3"}`} />
      ))}
    </span>
  );
}

/** D1: when a pack is added, when it is only mentioned, and when it is refused. */
export function PackRule() {
  const rows: { pack: string; used: number; of: number; verdict: string; tone: "add" | "opt" }[] = [
    { pack: "Climate pack, 3 sensors", used: 2, of: 3, verdict: "Added", tone: "add" },
    { pack: "Climate pack, 3 sensors", used: 1, of: 3, verdict: "Mentioned as optional", tone: "opt" },
    { pack: "Lighting pack, 5 bulbs", used: 3, of: 5, verdict: "Added", tone: "add" },
    { pack: "Lighting pack, 5 bulbs", used: 2, of: 5, verdict: "Mentioned as optional", tone: "opt" },
  ];
  return (
    <figure className="border border-rule-strong bg-paper">
      <ul>
        {rows.map((r, i) => (
          <li key={i} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-rule px-4 py-3 xl:grid-cols-[1fr_auto_11rem] sm:px-5">
            <span className="text-[0.95rem] text-ink">{r.pack}</span>
            <span className="flex items-center gap-2">
              <Units used={r.used} of={r.of} />
              <span className="t-spec text-ink-3">
                {r.used} of {r.of} used
              </span>
            </span>
            <span className={`t-label col-span-2 xl:col-span-1 xl:text-end ${r.tone === "add" ? "text-ink" : "text-ink-3"}`}>{r.verdict}</span>
          </li>
        ))}
        <li className="grid gap-1 px-4 py-4 sm:px-5" style={{ background: DUSK }}>
          <span className="t-label text-[#EFE6DA]/75">Fixed, built-in lighting</span>
          <span className="text-[0.98rem] leading-snug text-[#EFE6DA]">
            &quot;Today&apos;s kit doesn&apos;t control it. We flag it, we don&apos;t invent it.&quot;
          </span>
        </li>
      </ul>
      <figcaption className="t-spec border-t border-rule px-4 py-3 text-ink-3 sm:px-5">
        Climate, plugs, doors: 2 of 3. Lighting: half.
      </figcaption>
    </figure>
  );
}

function Step({ n, title, note, children, className = "" }: { n: string; title: string; note: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`df-rise ${className}`}>
      <div className="overflow-hidden border border-rule-strong bg-plate">{children}</div>
      <figcaption className="mt-3">
        <p className="flex items-baseline gap-2">
          <span className="t-spec text-ink-3">{n}</span>
          <span className="font-guest text-[1.2rem] leading-tight text-ink">{title}</span>
        </p>
        <p className="t-spec mt-1 text-ink-3">{note}</p>
      </figcaption>
    </figure>
  );
}

/** D2 and D3: one master image, hand-cut pieces, then geometry derived from the same boxes. */
export function OneImage() {
  return (
    <div className="grid items-end gap-8 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.8fr_1.6fr]">
      <Step n="01" title="One master render" note="AI-generated">
        <Shot k="define/source-art/master-render-1536x2048" alt="The AI-generated top-down master render of the apartment" sizes="(min-width:1024px) 20vw, 50vw" fit="contain" />
      </Step>
      <Step n="02" title="Cut into 12 pieces" note="By hand, as alpha masks" className="[animation-delay:150ms]">
        <Shot k="define/source-art/piece-living-alpha" alt="One hand-cut alpha piece of the master render: the living room alone" sizes="(min-width:1024px) 20vw, 50vw" fit="contain" className="scale-[1.7]" />
      </Step>
      <Step n="03" title="Rebuilt as geometry" note="Walls, doors, tour and collision from the same boxes" className="sm:col-span-2 lg:col-span-1 [animation-delay:300ms]">
        <Shot k="define/screens/en-desktop-10-hub-full" alt="All eleven indoor rooms and the balcony assembled in real-time 3D" sizes="(min-width:1024px) 40vw, 100vw" />
      </Step>
    </div>
  );
}

/** D4: three floors of fallback, drawn as an elevation. Each is a version that used to be the default. */
export function Fallbacks() {
  const floors = [
    { v: "v3", t: "Real-time 3D", d: "With WebGL. The default." },
    { v: "v2", t: "The 2D puzzle", d: "No WebGL: one master image, revealed piece by piece." },
    { v: "v1", t: "The render library", d: "No piece files: the nearest pre-rendered home." },
  ];
  return (
    <figure>
      <ol className="border-x-[3px] border-t-[3px] border-ink">
        {floors.map((f, i) => (
          <li key={f.v} className="df-rise grid grid-cols-[3.5rem_1fr] border-b-[3px] border-ink bg-paper" style={{ animationDelay: `${(2 - i) * 200}ms` }}>
            <span className="t-spec flex items-center justify-center border-e border-rule text-ink-3">{f.v}</span>
            <div className="px-4 py-4">
              <p className="font-guest text-[1.3rem] leading-tight text-ink">{f.t}</p>
              <p className="mt-1 text-[0.92rem] leading-snug text-ink-2">{f.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <div aria-hidden className="h-3 bg-accent" />
      <figcaption className="t-spec mt-3 text-ink-3">Each version became the floor under the next one.</figcaption>
    </figure>
  );
}
