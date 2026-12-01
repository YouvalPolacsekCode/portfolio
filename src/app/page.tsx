import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Register } from "@/components/home/Register";
import { WORK } from "@/lib/work";
import { CTA } from "@/lib/site";


export default function Home() {

  return (
    <>
      {/* The thirty-second layer: the claim, then straight into the works */}
      <Wrap className="grid gap-8 pt-12 pb-10 md:pt-16 lg:grid-cols-12 lg:items-end">
        <h1 className="max-w-[20ch] text-balance text-[clamp(2.4rem,4.6vw,4.3rem)] leading-[1] font-[520] tracking-[-0.04em] lg:col-span-8">
          Ten working products, <em className="font-[440] italic">one independent studio</em>.
        </h1>
        <div className="lg:col-span-4">
          <p className="max-w-[44ch] text-[1.05rem] leading-snug text-ink-2">
            Home hardware, AI agents, finance software, creative tools and developer tooling, each designed and built end to end
            by Youval Polacsek.
          </p>
          <Link href="/contact/" className="link mt-4 inline-flex items-center gap-2 font-[540]">
            {CTA.contact} <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </Wrap>

      {/* The register */}
      <section id="works" aria-labelledby="works-h" className="scroll-mt-14">
        <Wrap>
          <h2 id="works-h" className="sr-only">
            The works
          </h2>
          <Register items={WORK} />
        </Wrap>
      </section>

      {/* Method, about and the bench, in one band */}
      <section aria-label="More" className="mt-16 border-t border-rule md:mt-24">
        <Wrap className="grid gap-px bg-rule md:grid-cols-3">
          {[
            { h: "/method/", t: "Built with AI. Held by engineering.", b: "Agents write much of the code. The decisions, the review and the gates are mine." },
            { h: "/lab/", t: "The Bench.", b: "Eight experiments, and which product each one became." },
            { h: "/about/", t: "Who builds this.", b: "I lead a Customer Solutions Engineering team. The studio is my own." },
          ].map((x) => (
            <Link key={x.h} href={x.h} className="group flex flex-col bg-paper py-7 md:px-6 md:py-10 md:first:ps-0">
              <span className="t-h3">{x.t}</span>
              <span className="mt-2 text-ink-2">{x.b}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-[0.95rem] font-[540]">
                Open <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Wrap>
      </section>
    </>
  );
}
