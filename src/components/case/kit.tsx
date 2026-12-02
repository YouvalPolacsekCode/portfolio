import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Code, Glyph } from "@/components/brand/Marks";
import { Plate } from "@/components/media/Plate";
import { GUEST } from "@/lib/fonts";
import { CTA } from "@/lib/site";
import { serviceById } from "@/lib/services";
import { WORK, nextOf, prevOf, type Product } from "@/lib/work";
import { ActiveIntoView, CaseKeys, SpecDrawer, SpecsButton } from "./interactive";

/**
 * The product world. Re-points the house tokens to the product's field,
 * loads its guest face, adds the sibling strip, keyboard navigation and the
 * spec drawer, and closes with the ledger and the next work.
 */
export function World({ p, children, ledger }: { p: Product; children: ReactNode; ledger?: ReactNode }) {
  return (
    <div data-product={p.slug} className={`${GUEST[p.slug]} min-h-screen`}>
      <Siblings p={p} />
      <article aria-labelledby="case-title">{children}</article>
      <Ledger p={p}>{ledger}</Ledger>
      <CaseKeys prev={`/work/${prevOf(p.slug).slug}/`} next={`/work/${nextOf(p.slug).slug}/`} />
      <SpecDrawer p={p} />
    </div>
  );
}

/** Thin strip of every code, the current one marked: where you are in the register. */
function Siblings({ p }: { p: Product }) {
  return (
    <nav aria-label="All works" className="border-b border-rule">
      <Wrap className="flex items-center gap-3 py-2">
        <div className="scroll-x flex flex-1 items-center gap-1 [mask-image:linear-gradient(to_right,black_85%,transparent)] lg:[mask-image:none]">
        {WORK.map((w) => (
          <Link
            key={w.slug}
            id={w.slug === p.slug ? "sib-current" : undefined}
            href={`/work/${w.slug}/`}
            aria-current={w.slug === p.slug ? "page" : undefined}
            title={w.name}
            className={`inline-flex shrink-0 items-center gap-1.5 px-2 py-1 transition-colors ${
              w.slug === p.slug ? "bg-ink text-paper" : "text-ink-3 hover:text-ink"
            }`}
          >
            <Code p={w} />
          </Link>
        ))}
        </div>
        <span className="t-label hidden shrink-0 ps-4 text-ink-3 [@media(hover:hover)]:lg:inline">
          ← → works · S specs · Esc index
        </span>
        <SpecsButton className="shrink-0 [@media(hover:hover)]:lg:hidden" />
        <ActiveIntoView id="sib-current" />
      </Wrap>
    </nav>
  );
}

/** Code, glyph and name in the guest face. The name flies from the register. */
export function Lockup({ p, size = "xl", className = "" }: { p: Product; size?: "xl" | "lg"; className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 text-ink-2">
        <Code p={p} />
        <Glyph p={p} size={16} className="text-accent" />
        <span className="t-label">{p.kind}</span>
      </div>
      <ViewTransition name={`name-${p.slug}`} share="morph" default="none">
        <h1
          id="case-title"
          className={`font-guest mt-4 leading-[0.95] tracking-[-0.02em] ${
            size === "xl" ? "text-[clamp(3.2rem,8vw,7.5rem)]" : "text-[clamp(2.6rem,5.5vw,5rem)]"
          }`}
        >
          {p.name}
        </h1>
      </ViewTransition>
    </div>
  );
}

/** The hero claim, the one action, and an honest reading time. */
export function Claim({ p, className = "", action = "Try it" }: { p: Product; className?: string; action?: string | null }) {
  return (
    <div className={className}>
      <p className="t-lead max-w-[42ch] text-ink">{p.claim}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        {action && (
          <a href="#demo" className="btn btn-primary">
            {action}
          </a>
        )}
        {p.link && (
          <a href={p.link.href} className="link inline-flex items-center gap-1 text-ink-2" rel="noopener">
            {p.link.label} <ArrowUpRight size={13} aria-hidden />
          </a>
        )}
        <span className="t-label text-ink-3">{p.read} min read</span>
      </div>
      <p className="mt-6 max-w-[42ch] border-t border-rule pt-3 text-[0.95rem] text-ink-2">
        <span className="t-label me-2 text-ink-3">Shows</span>
        {p.shows}
      </p>
    </div>
  );
}

/** Wraps the hero visual so the register plate morphs into it. */
export function PlateMorph({ p, children, className = "" }: { p: Product; children: ReactNode; className?: string }) {
  return (
    <ViewTransition name={`plate-${p.slug}`} share="plate" default="none">
      <div data-plate-hero className={className}>
        {children}
      </div>
    </ViewTransition>
  );
}

/** The 30-second layer: the problem, how it works, proof. */
export function Skim({ p }: { p: Product }) {
  const cells: [string, string][] = [
    ["The problem", p.skim.problem],
    ["How it works", p.skim.move],
    ["Proof", p.skim.proof],
  ];
  return (
    <section aria-label="In thirty seconds" className="border-y border-rule">
      <Wrap className="grid md:grid-cols-3">
        {cells.map(([k, v], i) => (
          <div key={k} className={`py-6 md:py-8 ${i ? "border-t border-rule md:border-t-0 md:border-s md:ps-8" : ""} ${i < 2 ? "md:pe-8" : ""}`}>
            <p className="t-label text-ink-3">{k}</p>
            <p className="mt-2 text-[1.05rem] leading-snug text-ink">{v}</p>
          </div>
        ))}
      </Wrap>
    </section>
  );
}

/** A chapter headline is a claim. Visual and layout are the page's choice. */
export function Claim2({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={`t-h2 max-w-[24ch] text-ink ${className}`}>
      {children}
    </h2>
  );
}

/** The deep layer: closed by default. */
export function Note({ title = "Engineering note", minutes, children }: { title?: string; minutes?: number; children: ReactNode }) {
  return (
    <details className="group mt-6 border-t border-rule">
      <summary className="t-label flex cursor-pointer list-none items-center gap-2 py-3 text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
          ▸
        </span>
        {title}
        {minutes ? <span className="text-ink-3">· {minutes} min</span> : null}
      </summary>
      <div className="prose-cat pb-6 text-[1rem]">{children}</div>
    </details>
  );
}

/** One product decision, as recorded: what, against what, why, at what cost. */
export function Decision({
  decision,
  alternatives,
  why,
  tradeoff,
  source,
}: {
  decision: string;
  alternatives: string;
  why: string;
  tradeoff: string;
  source?: string;
}) {
  const rows: [string, string][] = [
    ["Considered", alternatives],
    ["Why", why],
    ["Trade-off", tradeoff],
  ];
  return (
    <div className="border-t border-rule py-5">
      <p className="text-[1.05rem] font-[540] text-ink">{decision}</p>
      <dl className="mt-3 grid gap-2">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-x-4 sm:grid-cols-[7rem_1fr]">
            <dt className="t-label pt-1 text-ink-3">{k}</dt>
            <dd className="text-[0.95rem] leading-snug text-ink-2">{v}</dd>
          </div>
        ))}
      </dl>
      {source && <p className="t-spec mt-3 text-ink-3">{source}</p>}
    </div>
  );
}

/** Statements that would fail a test or a reader's check if untrue. Three, short. */
export function Evidence({ p, title = "Proof", items }: { p: Product; title?: string; items?: Product["evidence"] }) {
  const list = (items ?? p.evidence).slice(0, 3);
  return (
    <section aria-labelledby="evidence-h" className="border-t border-rule py-12 md:py-20">
      <Wrap className="grid gap-6 md:grid-cols-12">
        <h2 id="evidence-h" className="t-h2 md:col-span-3">
          {title}
        </h2>
        <ol className="md:col-span-9">
          {list.map((e) => (
            <li key={e.claim} className="border-t border-rule py-4 first:border-t-0 first:pt-0 md:first:border-t md:first:pt-4">
              <p className="text-[1.02rem] leading-snug text-ink">{e.claim}</p>
              <p className="t-spec mt-1.5 break-words text-ink-3">{e.source}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/** Demo stage, in the product's plate colour. */
export function Stage({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id="demo" aria-labelledby="demo-h" className="scroll-mt-14 border-t border-rule bg-plate py-16 md:py-24">
      <Wrap>
        <h2 id="demo-h" className="t-display max-w-[18ch]">
          {title}
        </h2>
        {intro && <div className="t-lead mt-4 max-w-[56ch] text-ink-2">{intro}</div>}
        <div className="mt-10">{children}</div>
      </Wrap>
    </section>
  );
}

function Ledger({ p, children }: { p: Product; children?: ReactNode }) {
  const n = nextOf(p.slug);
  const prev = prevOf(p.slug);
  return (
    <footer className="border-t border-rule">
      {children && (
        <Wrap className="py-6">
          <p className="text-[0.95rem] text-ink-2">{children}</p>
        </Wrap>
      )}
      <div className="border-t border-rule bg-plate">
        <Wrap className="grid gap-5 py-8 md:grid-cols-12 md:items-center md:py-12">
          <div className="md:col-span-7">
            <p className="t-h3 text-ink">Need something like {p.name}?</p>
            <p className="mt-2 text-ink-2">
              I build this kind of work for clients:{" "}
              {p.services.map((id, i) => (
                <span key={id}>
                  {i ? (i === p.services.length - 1 ? " and " : ", ") : ""}
                  <Link href={`/services/#${id}`} className="link">
                    {serviceById(id).short}
                  </Link>
                </span>
              ))}
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-5 md:justify-end">
            <Link href="/contact/" className="btn btn-primary">
              {CTA.contact}
            </Link>
            <Link href={`/work/${prev.slug}/`} className="inline-flex items-center gap-2 text-ink-2 hover:text-ink">
              <ArrowLeft size={14} aria-hidden /> {prev.name}
            </Link>
          </div>
        </Wrap>
      </div>
      <div data-product={n.slug} className={`${GUEST[n.slug]} border-t border-rule`}>
        <Link href={`/work/${n.slug}/`} className="group block">
          <Wrap className="grid items-center gap-8 py-8 md:grid-cols-12 md:py-20">
            <div className="md:col-span-5">
              <p className="t-label flex items-center gap-3 text-ink-3">
                Next <Code p={n} />
              </p>
              <p className="font-guest mt-3 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">{n.name}</p>
              <p className="mt-3 max-w-[40ch] text-ink-2">{n.line}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-[540] text-ink">
                Open <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <div className="hidden overflow-hidden border border-rule md:col-span-7 md:block">
              <Plate p={n} sizes="56vw" className="transition-transform duration-500 group-hover:scale-[1.01]" />
            </div>
          </Wrap>
        </Link>
      </div>
    </footer>
  );
}
