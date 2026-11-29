import type { Product } from "@/lib/work";
import { mediaSize } from "./Media";
import { asset } from "@/lib/site";

/**
 * The catalogue plate: one art-directed picture per product, always the same
 * 16:10 box on a tinted ground. Screens are shown whole (never edge-cropped),
 * phones stand in pairs. Used by the Rack, the work index and "Next" cards so
 * a product always looks the same wherever it appears.
 */
export function Plate({ p, priority = false, sizes = "50vw", className = "" }: { p: Product; priority?: boolean; sizes?: string; className?: string }) {
  const pl = p.plate;
  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden bg-accent-wash ${className}`}
      style={{ ["--accent" as string]: p.accent }}
    >
      {pl.kind === "screen" ? (
        <div className="absolute inset-[7%] flex items-center justify-center">
          <Img k={pl.key} alt={p.coverAlt} sizes={sizes} priority={priority} className="max-h-full w-auto max-w-full border border-rule-strong" />
        </div>
      ) : (
        <div className="absolute inset-x-[10%] top-[8%] bottom-0 flex items-start justify-center gap-[5%]">
          {pl.keys.map((k, i) => (
            <div key={k} className={`h-[112%] border border-rule-strong bg-ink p-[0.6%] ${i === 1 ? "mt-[6%]" : ""}`} style={{ aspectRatio: "390 / 844" }}>
              <Img k={k} alt={i === 0 ? p.coverAlt : ""} sizes="20vw" priority={priority && i === 0} className="h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
      )}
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
      className={`block ${className}`}
    />
  );
}
