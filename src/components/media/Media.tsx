import manifest from "@/lib/media.json";
import { asset } from "@/lib/site";
import { Loop } from "./Loop";

type Entry = { w: number; h: number; widths: number[] };
const M = manifest as Record<string, Entry>;

export function mediaSize(key: string) {
  const e = M[key];
  if (!e) throw new Error(`media: unknown key "${key}". Run node scripts/media.mjs`);
  return e;
}

/**
 * A responsive still from public/media. Intrinsic size comes from the
 * manifest, so the box is reserved before the bytes arrive (CLS 0).
 */
export function Shot({
  k,
  alt,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
  className = "",
  fit = "cover",
  position,
}: {
  k: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  fit?: "cover" | "contain";
  position?: string;
}) {
  const e = mediaSize(k);
  const srcSet = e.widths.map((w) => `${asset(`/media/${k}-${w}.webp`)} ${w}w`).join(", ");
  const fallback = asset(`/media/${k}-${e.widths.at(-1)}.webp`);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={e.w}
      height={e.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={`block h-auto w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

/** A phone screen in a thin hardware-like bezel. */
export function Phone({
  k,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 22vw, 70vw",
  video,
  poster,
}: {
  k?: string;
  alt: string;
  className?: string;
  sizes?: string;
  video?: string;
  poster?: string;
}) {
  return (
    <figure className={`relative mx-auto w-full max-w-[320px] ${className}`}>
      <div className="rounded-none border border-rule-strong bg-[#111] p-[6px]">
        <div className="relative aspect-[390/844] overflow-hidden bg-plate">
          {video ? (
            <Loop src={video} poster={poster} label={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
          ) : (
            k && <Shot k={k} alt={alt} sizes={sizes} className="absolute inset-0 h-full object-top" />
          )}
        </div>
      </div>
    </figure>
  );
}

/** A desktop capture with a hairline frame and a quiet title bar. */
export function Screen({
  k,
  alt,
  sizes,
  priority,
  className = "",
  video,
  poster,
  ratio = "1440/900",
}: {
  k?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  video?: string;
  poster?: string;
  ratio?: string;
}) {
  return (
    <figure className={`frame overflow-hidden ${className}`}>
      <div className="flex h-6 items-center gap-1.5 border-b border-rule px-2.5" aria-hidden>
        <span className="size-2 bg-rule-strong" />
        <span className="size-2 bg-rule-strong" />
        <span className="size-2 bg-rule-strong" />
      </div>
      <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
        {video ? (
          <Loop src={video} poster={poster} label={alt} className="absolute inset-0 h-full w-full object-cover object-top" />
        ) : (
          k && <Shot k={k} alt={alt} sizes={sizes} priority={priority} className="absolute inset-0 h-full object-top" />
        )}
      </div>
    </figure>
  );
}
