import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { VideoCamera } from "@phosphor-icons/react/dist/ssr";
import type { Stat } from "@/lib/projects";

/* ---------------------------------------------------------------- layout */

export function Wrap({
  children,
  className = "",
  size = "wide",
}: {
  children: ReactNode;
  className?: string;
  size?: "wide" | "text";
}) {
  const max = size === "text" ? "max-w-[820px]" : "max-w-[1400px]";
  return (
    <div className={`mx-auto ${max} px-5 md:px-8 ${className}`}>{children}</div>
  );
}

export function Section({
  children,
  className = "",
  band = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  band?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${band ? "bg-band" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ type */

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker">{children}</p>;
}

export function H2({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`display text-[2rem] md:text-[2.75rem] ${className}`}>
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="display text-[1.375rem] md:text-[1.625rem]">{children}</h3>
  );
}

/* ----------------------------------------------------------------- stats */

/**
 * Numbers get plain layout and a hairline above, not a card. At this density
 * a box around each figure would add weight without adding hierarchy.
 */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="border-t border-rule-strong pt-4">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="num block text-[2rem] leading-none text-ink md:text-[2.5rem]">
              {s.value}
            </span>
            <span className="mt-2 block text-[0.8125rem] text-muted">
              {s.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* --------------------------------------------------------------- figures */

export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden border border-rule bg-raised">
        <Image
          src={asset(src)}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------ video slot */

/**
 * Reserved slot for a recorded walkthrough. Deliberately sized at 16:9 so
 * dropping an iframe in later causes no layout shift.
 */
export function VideoSlot({
  title,
  note,
}: {
  title: string;
  note: string;
}) {
  return (
    <div className="border border-dashed border-rule-strong bg-raised">
      <div className="flex aspect-video flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-wash text-accent">
          <VideoCamera aria-hidden size={22} weight="regular" />
        </span>
        <div>
          <p className="display text-lg text-ink">{title}</p>
          <p className="mt-1.5 max-w-sm text-[0.875rem] leading-relaxed text-muted">
            {note}
          </p>
        </div>
        <p className="kicker">Walkthrough coming soon</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ code */

export function Code({
  children,
  filename,
  lang = "python",
}: {
  children: string;
  filename?: string;
  lang?: string;
}) {
  return (
    <div className="border border-rule bg-raised">
      {filename && (
        <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
          <span className="font-mono text-[0.75rem] text-muted">{filename}</span>
          <span className="kicker">{lang}</span>
        </div>
      )}
      <pre className="scroll-x p-4 text-[0.8125rem] leading-[1.7]">
        <code className="font-mono text-ink">{children}</code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------- callouts */

export function Note({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <aside className="border-l-2 border-accent bg-accent-wash px-5 py-4">
      <p className="kicker">{label}</p>
      <div className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
        {children}
      </div>
    </aside>
  );
}
