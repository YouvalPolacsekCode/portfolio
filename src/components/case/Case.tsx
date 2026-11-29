import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Status, SpecGrid, Figures } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Plate } from "@/components/media/Plate";
import { nextOf, type Product } from "@/lib/work";

/** Root of every case study: sets the product accent exactly once. */
export function CaseRoot({ p, children }: { p: Product; children: ReactNode }) {
  return (
    <article style={{ ["--accent" as string]: p.accent, ["--accent-ink" as string]: p.accent }} aria-labelledby="case-title">
      {children}
      <NextUp p={p} />
    </article>
  );
}

export function CaseHeader({ p, media }: { p: Product; media: ReactNode }) {
  return (
    <header>
      <Wrap className="grid gap-8 pt-10 pb-10 md:pt-14 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="t-label text-ink-3">YP-{p.index}</span>
            <span aria-hidden className="h-[3px] w-10 bg-accent" />
            <Status {...p.status} />
          </div>
          <h1 id="case-title" className="t-display-xl mt-6">
            {p.name}
          </h1>
          {p.he && (
            <p lang="he" dir="rtl" className="mt-2 self-start text-2xl text-ink-3">
              {p.he}
            </p>
          )}
          <p className="t-lead mt-6 max-w-[34ch]">{p.line}</p>
          <p className="mt-4 max-w-[46ch] text-ink-2">{p.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#demo" className="btn btn-primary">
              Try the demo
            </a>
            {p.link && (
              <a href={p.link.href} className="btn btn-ghost" rel="noopener">
                {p.link.label} <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </div>
        </div>
        <div className="lg:col-span-7">{media}</div>
      </Wrap>
      <Wrap className="pb-16">
        <SpecGrid
          rows={[
            ["Kind", p.kind],
            ["Role", p.role],
            ["Platform", p.platform],
            ["Year", p.year],
          ]}
        />
      </Wrap>
    </header>
  );
}

/** A numbered build decision: the core storytelling unit. */
export function Chapter({
  id,
  title,
  children,
  aside,
  wide = false,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} className="border-t border-rule py-16 md:py-24">
      <Wrap className="grid gap-10 lg:grid-cols-12">
        <Reveal className={wide ? "lg:col-span-12" : "lg:col-span-5"}>
          <h2 className="t-h2 max-w-[22ch]">{title}</h2>
          <div className="prose-cat mt-6">{children}</div>
        </Reveal>
        {aside && <div className={wide ? "lg:col-span-12" : "lg:col-span-7"}>{aside}</div>}
      </Wrap>
    </section>
  );
}

/** Full-width demo stage. */
export function DemoStage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id="demo" className="scroll-mt-14 border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="demo-h">
      <Wrap>
        <div className="max-w-[62ch]">
          <h2 id="demo-h" className="t-display">
            {title}
          </h2>
          <div className="t-lead mt-5 text-ink-2">{intro}</div>
        </div>
        <div className="mt-12">{children}</div>
      </Wrap>
    </section>
  );
}

export function Proof({ p, note }: { p: Product; note?: ReactNode }) {
  return (
    <section className="border-t border-rule py-16 md:py-24" aria-labelledby="proof-h">
      <Wrap>
        <h2 id="proof-h" className="t-h2">
          By the numbers
        </h2>
        <Figures items={p.figures} className="mt-10 border border-rule" />
        {note && <p className="t-spec mt-4 max-w-[80ch] text-ink-3">{note}</p>}
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="t-label text-ink-3">Stack</p>
          </div>
          <ul className="flex flex-wrap gap-2 md:col-span-8">
            {p.stack.map((s) => (
              <li key={s} className="t-spec border border-rule-strong px-2.5 py-1 text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

function NextUp({ p }: { p: Product }) {
  const n = nextOf(p.slug);
  return (
    <section className="border-t border-rule" aria-label="Next product">
      <Link
        href={`/work/${n.slug}/`}
        className="group block"
        style={{ ["--accent" as string]: n.accent }}
      >
        <Wrap className="grid items-end gap-8 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-6">
            <p className="t-label text-ink-3">Next, YP-{n.index}</p>
            <p className="t-display mt-4 transition-colors group-hover:text-ink-2">{n.name}</p>
            <p className="mt-4 max-w-[40ch] text-ink-2">{n.line}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-[540]">
              Open <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
          <div className="overflow-hidden border border-rule md:col-span-6">
            <Plate p={n} sizes="50vw" className="transition-transform duration-500 group-hover:scale-[1.01]" />
          </div>
        </Wrap>
      </Link>
    </section>
  );
}
