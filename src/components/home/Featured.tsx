import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Code } from "@/components/brand/Marks";
import { Plate } from "@/components/media/Plate";
import { GUEST } from "@/lib/fonts";
import type { Product } from "@/lib/work";

/**
 * The three lead works. The first runs wide; the other two share a row.
 * Each card says what the product is, then what it proves about the builder.
 */
export function Featured({ items }: { items: Product[] }) {
  const [lead, ...rest] = items;
  return (
    <div className="grid gap-px bg-rule md:grid-cols-2">
      <Card p={lead} wide />
      {rest.map((p) => (
        <Card key={p.slug} p={p} />
      ))}
    </div>
  );
}

function Card({ p, wide = false }: { p: Product; wide?: boolean }) {
  return (
    <Link
      href={`/work/${p.slug}/`}
      data-product={p.slug}
      className={`${GUEST[p.slug]} group grid bg-paper ${wide ? "md:col-span-2 lg:grid-cols-12 lg:items-center lg:gap-10" : ""}`}
    >
      <div className={`overflow-hidden ${wide ? "lg:col-span-7" : ""}`}>
        <Plate p={p} art sizes={wide ? "(min-width:1024px) 56vw, 100vw" : "(min-width:768px) 46vw, 100vw"} className="transition-transform duration-500 group-hover:scale-[1.015]" />
      </div>
      <div className={`px-5 py-6 md:px-7 md:py-8 ${wide ? "lg:col-span-5 lg:ps-0 lg:pe-10" : ""}`}>
        <p className="t-label flex items-center gap-3 text-ink-3">
          <Code p={p} /> {p.kind}
        </p>
        <h3 className={`font-guest mt-3 leading-[0.95] tracking-[-0.02em] text-ink ${wide ? "text-[clamp(2.4rem,5vw,4.5rem)]" : "text-[clamp(2.2rem,3.6vw,3.2rem)]"}`}>{p.name}</h3>
        <p className="mt-3 max-w-[44ch] text-[1.05rem] leading-snug text-ink">{p.line}</p>
        <p className="mt-3 text-[0.95rem] text-ink-2">
          <span className="t-label me-2 text-ink-3">Shows</span>
          {p.shows}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-[540] text-ink">
          Read the case <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
