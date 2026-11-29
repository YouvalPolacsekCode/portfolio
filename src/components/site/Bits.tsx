import type { ReactNode } from "react";

/** Page container: 1440 max, fluid margins. */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] ${className}`}>{children}</div>;
}

/** A full-width band separated from the previous one by a single rule. */
export function Band({
  children,
  className = "",
  id,
  tone = "paper",
  label,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "plate";
  label?: string;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`border-t border-rule ${tone === "plate" ? "bg-plate" : ""} py-20 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`t-label text-ink-2 ${className}`}>{children}</p>;
}

export function Status({ label, live }: { label: string; live: boolean }) {
  return (
    <span className="t-label inline-flex items-center gap-2 text-ink-2">
      <span aria-hidden className={`size-1.5 ${live ? "bg-live" : "bg-ink-3"}`} />
      {label}
    </span>
  );
}

/** Mono key/value spec rows, Teenage Engineering style, grouped not ruled. */
export function SpecGrid({ rows, className = "" }: { rows: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="border-t border-rule pt-3">
          <dt className="t-label text-ink-3">{k}</dt>
          <dd className="mt-1.5 text-[0.95rem] leading-snug text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Figures({ items, className = "" }: { items: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-px bg-rule lg:grid-cols-4 ${className}`}>
      {items.map((f) => (
        <div key={f.label} className="bg-paper p-5 md:p-6">
          <dt className="sr-only">{f.label}</dt>
          <dd>
            <span className="num block text-[clamp(1.9rem,3.4vw,3rem)] leading-none font-[520] tracking-[-0.035em] text-ink">
              {f.value}
            </span>
            <span className="mt-3 block text-[0.9rem] leading-snug text-ink-2">{f.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Caption under a figure: plain and functional. */
export function Caption({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <figcaption className={`t-spec mt-3 text-ink-3 ${className}`}>{children}</figcaption>;
}

/** The marker used on every synthetic-data surface. */
export function DemoBadge({ children = "Demo data. Every figure is fictional." }: { children?: ReactNode }) {
  return (
    <span className="t-label inline-flex items-center gap-2 border border-ink px-2 py-1 text-ink">
      <span aria-hidden className="size-1.5 bg-signal" />
      {children}
    </span>
  );
}
