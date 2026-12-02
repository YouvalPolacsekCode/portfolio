import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Portrait } from "@/components/site/Portrait";
import { GUEST } from "@/lib/fonts";
import { CTA, ME } from "@/lib/site";
import { bySlug, type Slug } from "@/lib/work";

export const metadata: Metadata = {
  title: "About",
  description: "Youval Polacsek bridges product vision and technical execution: solutions engineering, product management, technical account management and engineering team leadership.",
  alternates: { canonical: "./" },
};

const DISCIPLINES = [
  { t: "Solutions engineering", b: "Fitting a product into a customer's real systems, and proving it works there." },
  { t: "Product management", b: "Deciding what to build, for whom, and what to leave out." },
  { t: "Technical account management", b: "Keeping complex enterprise customers running, and turning their needs into roadmap." },
  { t: "Engineering team leadership", b: "Leading a Customer Solutions Engineering team through enterprise integrations and technical strategy." },
];

// One layer of the job, and the work on this site that shows it.
const BRIDGE: { k: string; b: string; slug: Slug }[] = [
  { k: "Product vision", b: "A business model where the customer sees the finished website before paying.", slug: "sitesmith" },
  { k: "Design", b: "Answers performed as typography, a different style for every reply.", slug: "kinetic" },
  { k: "Architecture", b: "A budget that locks before an AI call can overspend, tested under concurrency.", slug: "eon" },
  { k: "Execution", b: "Hardware in homes, updated through a test home first, with automatic rollback.", slug: "ziggy" },
];

// The guest display faces, one per product (src/lib/fonts.ts).
const GUESTS: [Slug, string][] = [
  ["ziggy", "Rubik"],
  ["define", "Bellefair"],
  ["jeff", "Newsreader"],
  ["eon", "EB Garamond"],
  ["kinetic", "Bricolage Grotesque"],
  ["reelix", "Heebo"],
  ["sitesmith", "Suez One"],
  ["revach", "Frank Ruhl Libre"],
  ["keel", "Martian Mono"],
  ["macterm", "JetBrains Mono"],
];

export default function About() {
  return (
    <>
      <Wrap className="grid gap-8 pt-12 pb-12 md:pt-20 md:pb-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Portrait className="mb-6 w-28 sm:w-36 lg:hidden" sizes="144px" priority />
          <p className="t-label text-ink-3">About</p>
          <h1 className="t-display-xl mt-4 max-w-[12ch]">{ME.name}.</h1>
          <p className="t-lead mt-6 max-w-[40ch] text-ink md:mt-8">
            I bridge product vision and technical execution: I take ambitious ideas from concept to tested, production-ready systems.
          </p>
          <div className="prose-cat mt-6 md:mt-8">
            <p>
              My career has run through the places where products meet the people who use them: solutions engineering, product management and technical
              account management.
            </p>
            <p>
              Today I lead a Customer Solutions Engineering team at a global B2B marketing technology SaaS company, driving complex enterprise integrations,
              technical strategy and cross-functional execution.
            </p>
            <p>
              Outside that role I design, architect, build and deploy complete products on my own: AI agents, developer tools, financial software, creative
              engines and home hardware. <Link href="/work/">Ten of them</Link> are on this site.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/services/" className="btn btn-primary no-underline">
              {CTA.services} <ArrowRight size={14} aria-hidden />
            </Link>
            <Link href="/method/" className="link">
              How I build with AI
            </Link>
          </div>
        </div>
        <aside className="grid content-start gap-5 lg:col-span-4 lg:col-start-9 lg:pt-4" aria-label="Photo and links">
          <Portrait className="hidden lg:block" sizes="360px" />
          <dl className="grid min-w-0 content-start gap-3">
            <div className="border-t border-rule pt-3">
              <dt className="t-label text-ink-3">Based in</dt>
              <dd className="mt-1">{ME.location}. English and Hebrew.</dd>
            </div>
            <div className="border-t border-rule pt-3">
              <dt className="t-label text-ink-3">Elsewhere</dt>
              <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                {ME.linkedin && (
                  <a href={ME.linkedin} className="link inline-flex items-center gap-1" rel="me">
                    LinkedIn <ArrowUpRight size={13} aria-hidden />
                  </a>
                )}
                <a href={ME.github} className="link inline-flex items-center gap-1" rel="me">
                  GitHub <ArrowUpRight size={13} aria-hidden />
                </a>
                <a href={`mailto:${ME.email}`} className="link">
                  Email
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </Wrap>

      <section aria-labelledby="career-h" className="border-t border-rule py-10 md:py-20">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 id="career-h" className="t-h2 max-w-[14ch] lg:col-span-4">
            Four disciplines, one job.
          </h2>
          <ul className="grid gap-px bg-rule sm:grid-cols-2 lg:col-span-8">
            {DISCIPLINES.map((x) => (
              <li key={x.t} className="bg-paper py-4 sm:p-5">
                <h3 className="text-[1.1rem] font-[560]">{x.t}</h3>
                <p className="mt-1 text-ink-2">{x.b}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section aria-labelledby="bridge-h" className="border-t border-rule bg-plate py-10 md:py-20">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="bridge-h" className="t-h2 max-w-[16ch]">
              From the idea to the running system.
            </h2>
            <p className="mt-3 max-w-[36ch] text-ink-2">Each layer, and a work on this site that shows it.</p>
          </div>
          <ol className="lg:col-span-8">
            {BRIDGE.map((x) => {
              const w = bySlug(x.slug);
              return (
                <li key={x.k} className="border-t border-rule">
                  <Link href={`/work/${x.slug}/`} className="group grid gap-1 py-4 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-6">
                    <span className="font-[560] text-ink">{x.k}</span>
                    <span className="text-ink-2">{x.b}</span>
                    <span className="inline-flex items-center gap-2 text-[0.95rem] font-[540] text-ink">
                      {w.name} <ArrowRight size={13} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </Wrap>
      </section>


      <section aria-labelledby="colophon-h" className="hidden border-t border-rule py-10 md:block md:py-24">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="colophon-h" className="t-label text-ink">
              Colophon
            </h2>
            <p className="mt-3 max-w-[34ch] text-ink-2 md:mt-4">Three house faces. Each product brings one guest face, used only inside its world.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:col-span-8">
            <dl className="grid content-start gap-4">
              <div className="border-t border-rule pt-3">
                <dt className="t-label text-ink-3">House</dt>
                <dd className="mt-2 grid gap-1.5">
                  <span className="text-[1.25rem] tracking-[-0.01em]">Switzer</span>
                  <span className="font-mono text-[1.05rem]">IBM Plex Mono</span>
                  <span className="font-he text-[1.1rem]">
                    IBM Plex Sans Hebrew{" "}
                    <span lang="he" dir="rtl">
                      יובל
                    </span>
                  </span>
                </dd>
              </div>
              <div className="border-t border-rule pt-3">
                <dt className="t-label text-ink-3">Built with</dt>
                <dd className="mt-2">Next.js, React, Tailwind CSS, Motion and Phosphor icons. Hosted on GitHub Pages.</dd>
              </div>
            </dl>
            <div className="hidden border-t border-rule pt-3 md:block">
              <p className="t-label text-ink-3">Guests</p>
              <ul className="mt-2 grid gap-1.5">
                {GUESTS.map(([slug, face]) => (
                  <li key={slug} className="flex items-baseline justify-between gap-4">
                    <span className={`${GUEST[slug]} font-guest text-[1.15rem]`}>{face}</span>
                    <Link href={`/work/${slug}/`} className="t-label text-ink-3 hover:text-ink">
                      {bySlug(slug).name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}
