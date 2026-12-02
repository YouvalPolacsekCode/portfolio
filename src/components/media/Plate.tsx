import type { Product } from "@/lib/work";
import { GUEST } from "@/lib/fonts";
import { Glyph, Hallmark } from "@/components/brand/Marks";
import { mediaSize } from "./Media";
import manifest from "@/lib/media.json";
import { asset } from "@/lib/site";

/**
 * The register plate: one art-directed picture per product, always the same
 * 16:10 box in the product's own field colour. Screens are shown whole,
 * phones stand in pairs, and products without captures are set in type. The
 * hallmark is stamped in the corner, the way a maker marks a piece.
 */
export function Plate({
  p,
  priority = false,
  sizes = "50vw",
  className = "",
  art = false,
}: {
  p: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Use the art-directed plate even where a hero still exists. */
  art?: boolean;
}) {
  const pl = p.plate;
  // A still of the case's own hero (scripts/plates.mjs). When it exists it is
  // the plate, so the register preview and the hero are the same picture.
  const hero = `plates/${p.slug}`;
  if (!art && hero in manifest) {
    return (
      <div data-product={p.slug} className={`relative aspect-[16/10] overflow-hidden ${className}`}>
        <Img k={hero} alt={p.coverAlt} sizes={sizes} priority={priority} className="absolute inset-0 h-full w-full object-contain object-center" />
      </div>
    );
  }
  return (
    <div data-product={p.slug} className={`${GUEST[p.slug]} relative aspect-[16/10] overflow-hidden ${className}`}>
      <div aria-hidden className="absolute inset-0" style={{ background: "color-mix(in oklab, var(--accent) 16%, var(--paper))" }} />
      {pl.kind === "screen" && (
        <div className="absolute inset-[7%] flex items-center justify-center">
          <Img k={pl.key} alt={p.coverAlt} sizes={sizes} priority={priority} className="max-h-full w-auto max-w-full border border-rule-strong" />
        </div>
      )}
      {pl.kind === "phones" && (
        <div className="absolute inset-x-[10%] top-[8%] bottom-0 flex items-start justify-center gap-[5%]">
          {pl.keys.map((k, i) => (
            <div key={k} className={`h-[112%] border border-rule-strong bg-[#111] p-[0.6%] ${i === 1 ? "mt-[6%]" : ""}`} style={{ aspectRatio: "390 / 844" }}>
              <Img k={k} alt={i === 0 ? p.coverAlt : ""} sizes="20vw" priority={priority && i === 0} className="h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
      )}
      {pl.kind === "type" && (
        <div className="absolute inset-0 flex flex-col justify-between p-[6%]">
          <Glyph p={p} size={44} className="text-accent" />
          <p className="font-guest text-[clamp(2.4rem,7vw,6rem)] leading-[0.9] tracking-[-0.02em] text-ink" role="img" aria-label={p.coverAlt}>
            {p.name}
          </p>
        </div>
      )}
      <span aria-hidden className="absolute end-[3%] bottom-[4%] text-ink"><Hallmark size={22} /></span>
    </div>
  );
}

function Img({ k, alt, sizes, priority, className }: { k: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const e = mediaSize(k);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/media/${k}-${e.widths.at(-1)}.webp`)}
      srcSet={e.widths.map((w) => `${asset(`/media/${k}-${w}.webp`)} ${w}w`).join(", ")}
      sizes={sizes}
      width={e.w}
      height={e.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`relative block ${className}`}
    />
  );
}
