"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { Desktop, DeviceMobile, FilmStrip } from "@phosphor-icons/react";
import { Shot } from "@/components/media/Media";
import { Loop } from "@/components/media/Loop";
import { DESIGNS, CAPTION } from "./designs";

type View = "desktop" | "phone" | "motion";

const VIEWS: { id: View; label: string; Icon: typeof Desktop }[] = [
  { id: "desktop", label: "Desktop", Icon: Desktop },
  { id: "phone", label: "Phone", Icon: DeviceMobile },
  { id: "motion", label: "Recording", Icon: FilmStrip },
];

/**
 * Flip between the eight sample designs and between a desktop and a phone
 * frame. Full-page captures scroll inside the frame; where a recording of the
 * page in motion exists, it plays in the third view.
 */
export function SiteViewer() {
  const [i, setI] = useState(0);
  const [view, setView] = useState<View>("desktop");
  const d = DESIGNS[i];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scroller });
  const effective: View = view === "motion" && !d.loop ? "desktop" : view;

  // A new design or frame starts at the top of the page.
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [i, effective]);

  const pick = (n: number) => {
    const k = (n + DESIGNS.length) % DESIGNS.length;
    setI(k);
    tabs.current[k]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowDown" || k === "ArrowRight") pick(i + 1);
    else if (k === "ArrowUp" || k === "ArrowLeft") pick(i - 1);
    else if (k === "Home") pick(0);
    else if (k === "End") pick(DESIGNS.length - 1);
    else return;
    e.preventDefault();
  };

  const full = effective === "desktop" ? d.fullDesktop !== false : true;
  const img =
    effective === "phone" ? `sitesmith/${d.slug}/mobile-full` : full ? `sitesmith/${d.slug}/desktop-full` : `sitesmith/${d.slug}/desktop-fold`;
  const alt = `${d.trade} in ${d.town}, ${effective === "phone" ? "phone" : "desktop"} view${effective === "motion" ? "" : ", full page"}`;

  return (
    <div className="grid gap-px border border-rule bg-rule lg:grid-cols-12">
      {/* Index of designs */}
      <div className="min-w-0 bg-paper lg:col-span-4">
        <div
          role="tablist"
          aria-label="Sample designs"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="scroll-x flex lg:block lg:overflow-visible"
        >
          {DESIGNS.map((x, n) => {
            const on = n === i;
            return (
              <button
                key={x.slug}
                ref={(el) => {
                  tabs.current[n] = el;
                }}
                role="tab"
                id={`ss-tab-${x.slug}`}
                aria-selected={on}
                aria-controls="ss-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setI(n)}
                className={`group relative flex w-[11.5rem] shrink-0 items-baseline gap-3 border-e border-rule px-4 py-3.5 text-start transition-colors lg:w-full lg:border-e-0 lg:border-b lg:last:border-b-0 ${
                  on ? "bg-raised" : "hover:bg-raised"
                }`}
              >
                <span aria-hidden className={`absolute inset-y-0 start-0 w-[3px] ${on ? "bg-accent" : "bg-transparent"}`} />
                <span className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block font-[540] leading-tight text-ink">{x.trade}</span>
                  <span className="mt-0.5 block text-[0.85rem] text-ink-2">{x.town}</span>
                </span>
                {x.loop && (
                  <FilmStrip size={14} aria-label="has a recording" className="ms-auto shrink-0 self-center text-ink-3" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage */}
      <div
        id="ss-panel"
        role="tabpanel"
        aria-labelledby={`ss-tab-${d.slug}`}
        className="min-w-0 bg-plate p-4 md:p-6 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Frame" className="flex border border-rule-strong">
            {VIEWS.map(({ id, label, Icon }) => {
              const disabled = id === "motion" && !d.loop;
              const on = effective === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  disabled={disabled}
                  onClick={() => setView(id)}
                  title={disabled ? "No recording for this design" : undefined}
                  className={`inline-flex h-10 items-center gap-2 border-e border-rule-strong px-3 text-[0.9rem] font-[520] last:border-e-0 transition-colors disabled:cursor-not-allowed disabled:text-ink-3 disabled:line-through ${
                    on ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-raised"
                  }`}
                >
                  <Icon size={16} aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
          <p className="t-spec text-ink-3">
            {effective === "motion" ? "8 s recording, real motion" : full ? "Scroll inside the frame" : "Fold only"}
          </p>
        </div>

        <div className="mt-4 flex justify-center">
          {effective === "phone" ? (
            <div className="w-full max-w-[300px] border border-rule-strong bg-night p-[6px]">
              <Frame scroller={scroller} progress={scrollYProgress} k={img} alt={alt} ratio="390/844" id={`${d.slug}-p`} sizes="300px" />
            </div>
          ) : (
            <div className="frame w-full">
              <div className="flex h-6 items-center gap-1.5 border-b border-rule px-2.5" aria-hidden>
                <span className="size-2 bg-rule-strong" />
                <span className="size-2 bg-rule-strong" />
                <span className="size-2 bg-rule-strong" />
              </div>
              {effective === "motion" ? (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.div
                      key={d.slug}
                      className="absolute inset-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <Loop
                        src={`sitesmith/${d.slug}/scroll`}
                        label={`Recording of the ${d.trade.toLowerCase()} sample design in motion`}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : (
                <Frame scroller={scroller} progress={scrollYProgress} k={img} alt={alt} ratio="16/10" id={`${d.slug}-d-${full}`} sizes="(min-width:1024px) 58vw, 100vw" />
              )}
            </div>
          )}
        </div>

        <div aria-live="polite" className="mt-5 grid gap-x-8 gap-y-2 md:grid-cols-[auto_1fr]">
          <p className="flex items-baseline gap-3">
            <span lang="he" dir="rtl" className="text-[1.35rem] font-[560] text-ink">
              {d.he}
            </span>
          </p>
          <p className="text-ink-2">
            <span className="font-[540] text-ink">
              {d.trade}, {d.town}.
            </span>{" "}
            {d.idea}
          </p>
        </div>
        <p className="t-spec mt-3 text-ink-3">{CAPTION}</p>
      </div>
    </div>
  );
}

function Frame({
  scroller,
  progress,
  k,
  alt,
  ratio,
  id,
  sizes,
}: {
  scroller: React.RefObject<HTMLDivElement | null>;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  k: string;
  alt: string;
  ratio: string;
  id: string;
  sizes: string;
}) {
  return (
    <div className="relative">
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <div
        ref={scroller}
        tabIndex={0}
        aria-label={`${alt}. Scrollable.`}
        className="relative overflow-y-auto overscroll-contain bg-paper"
        style={{ aspectRatio: ratio }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={id + k}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Shot k={k} alt={alt} sizes={sizes} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
