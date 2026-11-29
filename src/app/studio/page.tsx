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
  {
    t: "The model explains. Code decides.",
    b: "In every AI product here, money, permissions and facts go through deterministic code the model cannot talk its way around. Revach quotes its engine instead of doing arithmetic. Jeff's approval gate sits in a function wrapper the model never sees.",
  },
  {
    t: "Unknown stays unknown.",
    b: "When data is stale or missing, the product says so. Keel returns a risk metric as empty with a reason rather than a guess. SiteSmith will not publish a claim without a source.",
  },
  {
    t: "Hebrew is a first language, not a locale.",
    b: "Right-to-left layout, Hebrew speech recognition, captions and copy checked by a dedicated gate. Most products here are bilingual from the first commit.",
  },
  {
    t: "Quiet failure is a failure.",
    b: "Heartbeats, canaries and dead-man switches, because a loop that stopped and a loop with nothing to do look the same from the outside.",
  },
  {
    t: "Write it down.",
    b: "Decision records, audits and status documents that say what is verified and what is not. They are the reason a one-person studio can keep seven products straight.",
  },
];

export default function Studio() {
  return (
    <>
      <Wrap className="grid gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="t-display-xl max-w-[12ch]">One person, the whole product.</h1>
        </div>
        <div className="prose-cat lg:col-span-5 lg:pt-4">
          <p>
            I am Youval Polacsek. I design and build products end to end: the research, the interface, the backend, the
            hardware integration, the deploy and the monitoring that tells me when something broke at 4am.
          </p>
          <p>
            By day I work as a solutions engineer at a B2B software company, which means watching closely where software fails
            real customers. The products on this site are my own, built in the rest of the time. Several now run every day in
            homes, including mine.
          </p>
          <p>
            I build with AI coding agents as part of the team. I own what they can&apos;t: the product decisions, the architecture,
            the review, the tests that hold them to account, and running the result in production.
          </p>
          <p>
            <strong>I take on a small number of outside projects</strong>, and I am open to partnerships and product roles.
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
            <p>
              Projects usually start small: frame the problem and put a working
              prototype in your hands quickly. From there we decide together whether to build it out.
            </p>
            <p>
              You get the source, the decision records and a product that is tested and monitored. Hebrew and English both work
              from day one if your users need them.
            </p>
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
