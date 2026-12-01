import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Seal } from "@/components/house/Seal";
import { GUEST } from "@/lib/fonts";
import { CTA, ME } from "@/lib/site";
import { bySlug, type Slug } from "@/lib/work";

export const metadata: Metadata = {
  title: "About",
  description: "Youval Polacsek designs, architects, builds and deploys complete products, and by day leads a Customer Solutions Engineering team.",
  alternates: { canonical: "./" },
};

const TAKE_ON = [
  { t: "Freelance builds", b: "A product or tool built end to end, from the first decision to the running system." },
  { t: "Partnerships", b: "An idea that needs someone to own the build and the operation with you." },
  { t: "Product roles", b: "Work where product judgement and technical depth are the same job." },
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
      <Wrap className="grid gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-label text-ink-3">Youval Polacsek</p>
          <h1 className="t-display-xl mt-4 max-w-[10ch]">About.</h1>
          <div className="prose-cat mt-10">
            <p>I design, architect, build and deploy complete products, on my own.</p>
            <p>
              By day I lead a Customer Solutions Engineering team at a global B2B marketing-technology SaaS company: enterprise
              integrations, technical strategy, cross-functional execution.
            </p>
            <p>My background crosses disciplines: years in solutions engineering, product management and technical account management.</p>
            <p>
              The work sits between product vision and technical execution, from concept to a tested system in production. So far that
              means autonomous AI systems, developer tooling, financial technology, creative engines and hardware automation.
            </p>
          </div>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9 lg:pt-6" aria-label="Seal and whereabouts">
          <Seal size={220} />
          <dl className="mt-10 grid gap-4">
            <div className="border-t border-rule pt-3">
              <dt className="t-label text-ink-3">Based in</dt>
              <dd className="mt-1">
                {ME.location}. Works in English and Hebrew.
              </dd>
            </div>
            <div className="border-t border-rule pt-3">
              <dt className="t-label text-ink-3">Practice</dt>
              <dd className="mt-1">
                Independent. <Link href="/work/" className="link">The works</Link>, <Link href="/lab/" className="link">the bench</Link>{" "}
                and <Link href="/method/" className="link">the method</Link> are all mine.
              </dd>
            </div>
          </dl>
        </aside>
      </Wrap>

      <section aria-labelledby="take-h" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="take-h" className="t-h2 max-w-[14ch]">
              What I take on.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-6 md:grid-cols-3">
              {TAKE_ON.map((x) => (
                <li key={x.t}>
                  <div className="border-t border-ink pt-3">
                    <h3 className="text-[1.15rem] font-[560]">{x.t}</h3>
                    <p className="mt-2 text-ink-2">{x.b}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link href="/contact/" className="btn btn-primary no-underline">
                {CTA.contact} <ArrowRight size={14} aria-hidden />
              </Link>
              <a href={ME.github} className="link inline-flex items-center gap-1.5">
                GitHub <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="colophon-h" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="colophon-h" className="t-label text-ink">
              Colophon
            </h2>
            <p className="mt-4 max-w-[34ch] text-ink-2">
              The house is set in three faces. Each product brings one guest face of its own, used only inside its world.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2 lg:col-span-8">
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
            <div className="border-t border-rule pt-3">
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
