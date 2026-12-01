"use client";

import Link from "next/link";
import { ViewTransition, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { CLASSES, type Cls, type Product } from "@/lib/work";
import { Code, Glyph } from "@/components/brand/Marks";
import { Plate } from "@/components/media/Plate";
import { GUEST } from "@/lib/fonts";

/**
 * The Works Register: the studio's index, grouped by class.
 *
 * Desktop: rows never change height. Hover, focus or arrow keys swap a
 * sticky preview pane, so the list never moves under the cursor. The pane's
 * plate is a still of the case's own hero, and it morphs into that hero on
 * open (the only element that carries the view-transition name).
 * Touch: each row carries its plate below it; nothing is "active".
 */
export function Register({ items }: { items: Product[] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLAnchorElement | null)[]>([]);
  const classes = [...new Set(items.map((p) => p.code.cls))] as Cls[];
  const p = items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    rows.current[n]?.focus();
  };

  return (
    <div className="grid border-t border-ink lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        {classes.map((c) => (
          <section key={c} aria-labelledby={`cls-${c}`}>
            <h3 id={`cls-${c}`} className="t-label flex items-baseline gap-3 border-b border-rule py-3 text-ink-3">
              <span className="text-ink">{c}</span> {CLASSES[c]}
            </h3>
            <ul>
              {items.map((it, i) =>
                it.code.cls !== c ? null : (
                  <li key={it.slug} className="border-b border-rule">
                    <Link
                      ref={(el) => {
                        rows.current[i] = el;
                      }}
                      href={`/work/${it.slug}/`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onKeyDown={(e) => onKey(e, i)}
                      aria-describedby={`reg-${it.slug}`}
                      className="group block"
                    >
                      <div
                        className={`${GUEST[it.slug]} relative grid grid-cols-[3rem_1fr_auto] items-center gap-x-3 py-4 lg:h-[4.5rem] lg:py-0 lg:transition-colors ${
                          active === i ? "lg:bg-plate" : "lg:hover:bg-plate"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`absolute inset-y-0 start-0 hidden w-[3px] origin-top transition-transform duration-200 lg:block ${active === i ? "scale-y-100" : "scale-y-0"}`}
                          style={{ background: `var(--accent)` }}
                          data-product={it.slug}
                        />
                        <Code p={it} className="ps-3 text-ink-3" />
                        <span className="flex min-w-0 items-center gap-3">
                          <span data-product={it.slug} className="hidden md:inline" style={{ background: "transparent" }}>
                            <Glyph p={it} size={14} className="text-accent" />
                          </span>
                          <span className="font-guest truncate text-[1.5rem] leading-none tracking-[-0.01em] text-ink md:text-[1.7rem]">
                            {it.name}
                          </span>
                          <span id={`reg-${it.slug}`} className="hidden truncate text-[0.9rem] text-ink-3 xl:inline">
                            {it.kind}
                          </span>
                        </span>
                        <ArrowRight size={17} aria-hidden className="me-3 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                      </div>
                      {/* Touch: the plate travels with its row */}
                      <div className="pb-5 lg:hidden">
                        <Plate p={it} sizes="92vw" priority={i === 0} />
                        <p className="mt-3 text-[0.98rem] leading-snug text-ink-2">{it.line}</p>
                      </div>
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>

      {/* Desktop preview pane */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-20 pt-4">
          <Link href={`/work/${p.slug}/`} tabIndex={-1} aria-hidden className="block">
            <ViewTransition name={`plate-${p.slug}`} share="plate" default="none">
              <div className="overflow-hidden border border-rule">
                <Plate p={p} sizes="56vw" priority />
              </div>
            </ViewTransition>
          </Link>
          <div className="mt-4 grid grid-cols-[1fr_auto] items-start gap-6">
            <p className="max-w-[48ch] text-[1.02rem] leading-snug text-ink-2">{p.line}</p>
            <span className="t-label text-ink-3">{p.year}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
