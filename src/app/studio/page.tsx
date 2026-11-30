import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Band } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "How Youval Polacsek works: one person across product, design, engineering and operations, with a written record of every decision.",
  alternates: { canonical: "./" },
};

const PRINCIPLES = [
  { t: "The model explains. Code decides.", b: "Money, permissions and facts go through tested code the model can't talk its way around." },
  { t: "Unknown stays unknown.", b: "When data is missing, the product says so instead of guessing." },
  { t: "Two languages from day one.", b: "English and Hebrew, left-to-right and right-to-left, from the first commit." },
  { t: "Quiet failure is a failure.", b: "Heartbeats and canaries, because a stopped loop and an idle one look the same." },
  { t: "Write it down.", b: "Every decision and failure recorded. It's how one person keeps eight products straight." },
]

export default function Studio() {
  return (
    <>
      <Wrap className="grid gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="t-display-xl max-w-[12ch]">One person, the whole product.</h1>
        </div>
        <div className="prose-cat lg:col-span-5 lg:pt-4">
          <p>
            I&apos;m Youval Polacsek. I design and build products end to end, from the interface to the deploy to the alert at 4am.
          </p>
          <p>
            By day I&apos;m a solutions engineer at a B2B software company. These products are my own. I build with AI coding agents
            and own the decisions, the architecture, the review and the running.
          </p>
          <p>
            <strong>I take on a few outside projects</strong>, and I&apos;m open to partnerships and product roles.
          </p>
        </div>
      </Wrap>

      <Band tone="plate" label="Principles">
        <Wrap>
          <h2 className="t-h2">How the work is held together</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.03} className={i === 0 ? "md:col-span-2 md:max-w-[70ch]" : ""}>
                <h3 className={i === 0 ? "t-display max-w-[18ch]" : "t-h3"}>{p.t}</h3>
                <p className="mt-4 max-w-[58ch] text-ink-2">{p.b}</p>
              </Reveal>
            ))}
          </ol>
        </Wrap>
      </Band>

      <Band label="Working together">
        <Wrap className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="t-h2">Working together</h2>
          </div>
          <div className="prose-cat md:col-span-6 md:col-start-7">
            <p>Projects start small: a working prototype in your hands quickly, then we decide together whether to build it out.</p>
            <Link href="/contact/" className="btn btn-primary mt-8 no-underline">
              {CTA.contact}
            </Link>
            <p className="mt-6">
              <Link href="/work/" className="link inline-flex items-center gap-2">
                Or look at the work first <ArrowRight size={14} aria-hidden />
              </Link>
            </p>
          </div>
        </Wrap>
      </Band>
    </>
  );
}
