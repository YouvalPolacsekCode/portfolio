"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { Shot } from "@/components/media/Media";
import { DESIGNS, type Design } from "./designs";
import "./sitesmith.css";

const GATES = ["Facts", "Hebrew", "Render"];

/**
 * Hero: a street of shopfronts. Each sample design stands behind a shutter
 * that rolls up, with the gates every real demo must pass stamped on the
 * kerb. One shutter stays down: a draft the factual gate stopped.
 */
export function Street() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 520), behavior: "smooth" });
  };
  const [lead, ...rest] = DESIGNS;
  // A short street: the viewer below shows every design.
  const shops: (Design | "stop")[] = [lead, rest[0], "stop", ...rest.slice(1, 3)];

  return (
    <div>
      <div
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label="Street of sample designs. Scroll sideways."
        // Arrow keys scroll the street; keep them from also changing the case.
        onKeyDown={(e) => (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.stopPropagation()}
        className="scroll-x snap-x snap-mandatory scroll-ps-[max(clamp(20px,4vw,64px),calc((100vw-1440px)/2+64px))] focus-visible:outline-offset-[-4px]"
      >
        <ul className="flex w-max items-end gap-4 px-[max(clamp(20px,4vw,64px),calc((100vw-1440px)/2+64px))] pb-0 md:gap-6">
          {shops.map((d, n) =>
            d === "stop" ? (
              <Stop key="stop" n={n} />
            ) : (
              <Shop key={d.slug} d={d} n={n} lead={n === 0} />
            ),
          )}
        </ul>
      </div>
      {/* The kerb and rail the shopfronts slide along. */}
      <div aria-hidden className="relative h-3 border-t-2 border-ink/80">
        <div className="absolute inset-x-0 top-1 h-px bg-rule-strong" />
      </div>
      <div className="mx-auto flex max-w-[1440px] items-center justify-end gap-2 px-[clamp(20px,4vw,64px)] pt-3">
        <button type="button" onClick={() => move(-1)} aria-label="Back along the street" className="grid size-10 place-items-center border border-rule-strong text-ink hover:border-ink">
          <ArrowLeft size={16} aria-hidden />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Further along the street" className="grid size-10 place-items-center border border-rule-strong text-ink hover:border-ink">
          <ArrowRight size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}

function Fascia({ title, he, sub }: { title: string; he?: string; sub: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border border-b-0 border-rule-strong bg-plate px-3 py-2">
      <p className="font-guest truncate text-[1.05rem] leading-none text-ink md:text-[1.2rem]">{title}</p>
      <p className="t-label shrink-0 text-[0.75rem] text-ink-3">
        {he && (
          <span lang="he" dir="rtl" className="mr-2 font-he text-[0.8rem] normal-case text-ink-2">
            {he}
          </span>
        )}
        {sub}
      </p>
    </div>
  );
}

function Stamp({ children, i, tone = "cream" }: { children: React.ReactNode; i: number; tone?: "cream" | "stop" }) {
  const r = [-2, 1.5, -1][i % 3];
  return (
    <span
      className={`ss-stamp font-guest inline-block px-2 py-1 text-[0.75rem] leading-none tracking-[0.06em] uppercase ${
        tone === "stop" ? "bg-accent text-[#14110F]" : "border-2 border-ink/85 text-ink"
      }`}
      style={{ "--r": `${r}deg`, "--d": `${700 + i * 120}ms` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

function Shop({ d, n, lead }: { d: Design; n: number; lead: boolean }) {
  return (
    <li className={`snap-start ${lead ? "w-[min(78vw,700px)]" : "w-[min(72vw,430px)]"}`}>
      <Fascia title={d.trade} he={d.he} sub={d.town} />
      <div className="relative aspect-[16/10] overflow-hidden border border-rule-strong bg-plate">
        <Shot
          k={`sitesmith/${d.slug}/desktop-fold`}
          alt={`Sample design for a fictional ${d.trade.toLowerCase()} in ${d.town}`}
          sizes={lead ? "(min-width:768px) 700px, 84vw" : "(min-width:768px) 430px, 72vw"}
          priority={n < 2}
          className="absolute inset-0 h-full"
        />
        <span aria-hidden className="ss-shutter absolute inset-0" style={{ "--d": `${n * 110}ms` } as React.CSSProperties} />
      </div>
      <div className="flex items-center gap-2 py-3">
        {GATES.map((g, i) => (
          <Stamp key={g} i={i + n}>
            {g}
          </Stamp>
        ))}
      </div>
    </li>
  );
}

function Stop({ n }: { n: number }) {
  return (
    <li className="w-[min(72vw,430px)] snap-start">
      <Fascia title="Tyre shop, draft" sub="Holon" />
      <div className="ss-slats relative aspect-[16/10] overflow-hidden border border-rule-strong">
        <div className="absolute inset-x-[8%] top-[18%] bg-[#F7F1E3] p-4 text-[#14110F] md:p-5">
          <p lang="he" dir="rtl" className="text-[1.15rem] leading-snug font-[600]">
            הפנצ׳רייה הכי טובה בחולון.
          </p>
          <p className="mt-1 text-[0.85rem] text-[#4A4436]">&ldquo;The best tyre shop in Holon.&rdquo;</p>
          <p className="t-spec mt-3 text-[0.75rem] text-[#4A4436]">Superlative with no verified claim behind it.</p>
        </div>
        <span
          className="ss-stamp font-guest absolute end-[7%] bottom-[10%] border-4 border-accent bg-accent px-4 py-2 text-[1.6rem] leading-none tracking-[0.08em] text-[#14110F] uppercase"
          style={{ "--r": "-7deg", "--d": `${900 + n * 60}ms` } as React.CSSProperties}
        >
          Stop
        </span>
      </div>
      <div className="flex items-center gap-2 py-3">
        <Stamp i={0} tone="stop">
          Facts
        </Stamp>
        <span className="t-label text-ink-3">Shutter stays down</span>
      </div>
    </li>
  );
}
