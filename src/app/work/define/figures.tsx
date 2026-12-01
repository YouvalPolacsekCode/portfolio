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
        <ol className="order-2 hidden content-end gap-4 py-6 md:order-1 md:grid md:pe-8" aria-label="How a room is built">
          {["The floor rises", "The walls grow", "Furniture settles"].map((s, i) => (
            <li key={s} className="df-rise grid grid-cols-[2rem_1fr] items-baseline border-t border-rule pt-3" style={{ animationDelay: `${600 + i * 200}ms` }}>
              <span className="t-spec text-ink-3">0{i + 1}</span>
              <span className="font-guest text-[1.25rem] leading-tight text-ink">{s}</span>
            </li>
          ))}
        </ol>

        {/* the stage */}
        <div className="order-1 mx-auto w-full max-w-[290px] md:order-2 md:max-w-none">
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
        <div className="order-3 hidden content-end gap-5 py-6 md:grid md:ps-8">
          <dl className="grid gap-4">
            {[
              ["Room slots", "12, on one fixed plan"],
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
      <figcaption className="t-spec mt-3 text-ink-3 md:mt-4">
        AI-generated home, processed by his Blender scripts.
      </figcaption>
    </figure>
  );
}

function Step({ n, title, children, className = "" }: { n: string; title: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`df-rise ${className}`}>
      <div className="overflow-hidden border border-rule-strong bg-plate">{children}</div>
      <figcaption className="mt-3 hidden lg:block">
        <p className="flex items-baseline gap-2">
          <span className="t-spec hidden text-ink-3 lg:inline">{n}</span>
          <span className="font-guest text-[1.2rem] leading-tight text-ink">{title}</span>
        </p>
      </figcaption>
    </figure>
  );
}

/** D2 and D3: one master image, hand-cut pieces, then geometry derived from the same boxes. */
export function OneImage() {
  return (
    <div className="grid items-end gap-8 lg:grid-cols-[0.8fr_0.8fr_1.6fr]">
      <Step n="01" title="Master render" className="hidden lg:block">
        <Shot k="define/source-art/master-render-1536x2048" alt="The AI-generated top-down master render of the apartment" sizes="20vw" fit="contain" />
      </Step>
      <Step n="02" title="Cut into 12" className="hidden lg:block [animation-delay:150ms]">
        <Shot k="define/source-art/piece-living-alpha" alt="One hand-cut alpha piece of the master render: the living room alone" sizes="20vw" fit="contain" className="scale-[1.7]" />
      </Step>
      <Step n="03" title="Rebuilt in 3D" className="[animation-delay:300ms]">
        <Shot k="define/screens/en-desktop-10-hub-full" alt="All eleven indoor rooms and the balcony assembled in real-time 3D" sizes="(min-width:1024px) 40vw, 100vw" />
      </Step>
    </div>
  );
}
