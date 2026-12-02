import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Code } from "@/components/brand/Marks";
import { SERVICES, ENGAGEMENTS, PROCESS } from "@/lib/services";
import { bySlug } from "@/lib/work";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Hire Youval Polacsek for end-to-end product development, web and mobile apps, AI agents and automation, API integrations and internal systems, and rapid MVPs.",
  alternates: { canonical: "./" },
};

export default function Services() {
  return (
    <>
      <Wrap className="grid gap-6 pt-12 pb-10 md:pt-20 md:pb-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="t-label text-ink-3">Services</p>
          <h1 className="t-display-xl mt-4 max-w-[16ch]">What I build for clients.</h1>
        </div>
        <div className="lg:col-span-4">
          <p className="t-lead max-w-[40ch] text-ink-2">
            You work directly with the person who designs, builds and ships it. No hand-offs, no account layer.
          </p>
          <Link href="/contact/" className="btn btn-primary mt-6">
            {CTA.contact} <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </Wrap>

      {/* The five services, each with the work that proves it */}
      <ol className="border-t border-ink">
        {SERVICES.map((s, i) => (
          <li key={s.id} id={s.id} className="scroll-mt-16 border-b border-rule">
            <Wrap className="grid gap-4 py-8 md:py-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="num t-label text-ink-3">0{i + 1}</p>
                <h2 className="t-h2 mt-2 max-w-[18ch]">{s.name}</h2>
                <p className="mt-3 max-w-[46ch] text-ink-2">{s.line}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                <div>
                  <h3 className="t-label text-ink-3">You get</h3>
                  <ul className="mt-2 grid gap-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5 text-ink">
                        <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-ink-3" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="t-label text-ink-3">See it working</h3>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 sm:grid sm:gap-1">
                    {s.proof.map((slug) => {
                      const p = bySlug(slug);
                      return (
                        <li key={slug}>
                          <Link href={`/work/${slug}/`} className="group flex items-baseline gap-3 py-0.5">
                            <Code p={p} className="hidden w-9 shrink-0 text-ink-3 sm:inline-flex" />
                            <span className="font-[540] text-ink group-hover:underline">{p.name}</span>
                            <span className="hidden truncate text-[0.9rem] text-ink-3 xl:inline">{p.kind}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Wrap>
          </li>
        ))}
      </ol>

      {/* How we would work */}
      <section aria-labelledby="eng-h" className="bg-plate py-12 md:py-20">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="eng-h" className="t-h2">
              Ways to work together.
            </h2>
            <dl className="mt-6 grid gap-4">
              {ENGAGEMENTS.map((e) => (
                <div key={e.k} className="border-t border-rule pt-3">
                  <dt className="font-[560] text-ink">{e.k}</dt>
                  <dd className="mt-1 text-ink-2">{e.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h2">How a project runs.</h2>
            <ol className="mt-6 grid gap-4">
              {PROCESS.map((x, i) => (
                <li key={x.k} className="grid grid-cols-[2.5rem_1fr] border-t border-rule pt-3">
                  <span className="num t-label pt-1 text-ink-3">{i + 1}</span>
                  <span>
                    <span className="block font-[560] text-ink">{x.k}</span>
                    <span className="mt-1 block text-ink-2">{x.v}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[0.95rem] text-ink-2">
              Behind each step is the same <Link href="/method/" className="link">AI-assisted method</Link> I use on my own products: written specs, review, tests
              and hard limits.
            </p>
          </div>
        </Wrap>
      </section>

    </>
  );
}
