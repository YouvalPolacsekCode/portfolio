"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import type { Product } from "@/lib/work";
import { Plate } from "@/components/media/Plate";

/**
 * The Rack: the catalogue index. Hovering, focusing or arrow-keying a row
 * swaps the preview plate, so a visitor can survey seven products without
 * leaving the first screen. On touch devices each row carries its own image.
 */
export function Rack({ items }: { items: Product[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const rows = useRef<(HTMLAnchorElement | null)[]>([]);
  const p = items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    rows.current[n]?.focus();
  };

  return (
    <div className="grid gap-px bg-rule lg:grid-cols-12" style={{ ["--accent" as string]: p.accent }}>
      {/* Preview plate */}
      <div className="relative hidden bg-plate lg:col-span-7 lg:block">
        <div className="flex h-full flex-col">
          <div className="relative min-h-[420px] flex-1 overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={p.slug}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              >
                <Plate p={p} sizes="50vw" priority={active === 0} className="h-full !aspect-auto" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-start justify-between gap-6 border-t border-rule bg-paper p-5">
            <p className="max-w-[52ch] text-[0.95rem] leading-snug text-ink-2">{p.summary}</p>
            <span aria-hidden className="mt-1 h-3 w-8 shrink-0 bg-accent" />
          </div>
        </div>
      </div>

      {/* Index */}
      <ol className="bg-paper lg:col-span-5" aria-label="Products">
        {items.map((it, i) => (
          <li key={it.slug} className="border-b border-rule last:border-b-0" style={{ ["--accent" as string]: it.accent }}>
            <Link
              ref={(el) => {
                rows.current[i] = el;
              }}
              href={`/work/${it.slug}/`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              aria-describedby={`rack-${it.slug}`}
              className={`group relative grid grid-cols-[3.2rem_1fr_auto] items-baseline gap-x-3 px-5 py-5 transition-colors duration-200 md:py-6 ${
                active === i ? "lg:bg-raised" : ""
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-y-0 start-0 w-[3px] bg-accent transition-transform duration-200 ${
                  active === i ? "lg:scale-y-100" : "scale-y-0"
                } origin-top`}
              />
              <span className="t-label text-ink-3">YP-{it.index}</span>
              <span>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-[1.6rem] leading-none font-[540] tracking-[-0.03em] md:text-[1.85rem]">{it.name}</span>
                  {it.he && (
                    <span lang="he" dir="rtl" className="text-[1.5rem] leading-none font-[400] text-ink-3 md:text-[1.7rem]">
                      {it.he}
                    </span>
                  )}
                </span>
                <span id={`rack-${it.slug}`} className="mt-2 block text-[0.92rem] text-ink-2">
                  {it.kind}
                </span>
              </span>
              <span className="flex items-center gap-3 self-center">
                <span className="t-label hidden text-ink-3 xl:inline">{it.status.label}</span>
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="text-ink-3 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink rtl:rotate-180"
                />
              </span>
              {/* Touch: the image travels with its row */}
              <span className="col-span-3 mt-4 block overflow-hidden border border-rule lg:hidden">
                <Plate p={it} sizes="(min-width: 640px) 80vw, 92vw" priority={i === 0} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
