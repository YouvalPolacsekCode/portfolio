import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Register } from "@/components/home/Register";
import { Code } from "@/components/brand/Marks";
import { WORK } from "@/lib/work";
import { LAB, labCode } from "@/lib/lab";
import { CTA } from "@/lib/site";

const PRACTICES = [
  { t: "Architecture before code", b: "Specs and decision records first, so agents build against a plan, not a prompt." },
  { t: "Agents in parallel, reviewed", b: "Isolated worktrees, one task per agent, a review per task before anything merges." },
  { t: "Gates that refuse to ship", b: "Device tests, replays and audits that fail the build instead of trusting the output." },
];

export default function Home() {
  const latest = [...LAB].sort((a, b) => b.n - a.n).slice(0, 3);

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

      {/* Method */}
      <section aria-labelledby="method-h" className="mt-24 border-t border-rule bg-plate py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="method-h" className="t-display max-w-[13ch]">
              Built with AI. Held by engineering.
            </h2>
            <p className="mt-6 max-w-[42ch] text-ink-2">
              Agents write much of the code. The product decisions, the architecture, the review and the gates that catch them are
              mine.
            </p>
            <Link href="/method/" className="link mt-8 inline-flex items-center gap-2 font-[540]">
              How I build <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
          <ol className="grid gap-px bg-rule lg:col-span-7">
            {PRACTICES.map((m, i) => (
              <Reveal as="li" key={m.t} delay={i * 0.04} className="grid gap-2 bg-plate py-6 sm:grid-cols-[3rem_1fr]">
                <span className="t-label pt-1 text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="t-h3 block">{m.t}</span>
                  <span className="mt-2 block text-ink-2">{m.b}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Who */}
      <section aria-labelledby="who-h" className="border-t border-rule py-20 md:py-28">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <h2 id="who-h" className="t-h2 max-w-[18ch] lg:col-span-5">
            The person behind the works.
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-lead text-ink-2">
              I lead a Customer Solutions Engineering team at a global B2B marketing-technology company, where the work is enterprise
              integrations and technical strategy. The studio is where I take ideas from concept to tested, running systems.
            </p>
            <Link href="/about/" className="link mt-6 inline-flex items-center gap-2 font-[540]">
              About <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Wrap>
      </section>

      {/* The Bench */}
      {latest.length > 0 && (
        <section aria-labelledby="lab-h" className="border-t border-rule py-20 md:py-28">
          <Wrap>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 id="lab-h" className="t-h2 max-w-[24ch]">
                From the bench: experiments, and where they went.
              </h2>
              <Link href="/lab/" className="link inline-flex items-center gap-2">
                The Bench <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            <ul className="mt-10 grid gap-px bg-rule md:grid-cols-3">
              {latest.map((e) => {
                const to = e.to && WORK.find((p) => p.slug === e.to);
                return (
                  <li key={e.n} className="bg-paper">
                    <Link href={`/lab/#${labCode(e)}`} className="group flex h-full flex-col p-6">
                      <span className="t-label text-ink-3">
                        {labCode(e)} · {e.date}
                      </span>
                      <span className="t-h3 mt-4">{e.name}</span>
                      <span className="mt-2 text-ink-2">{e.question}</span>
                      <span className="t-label mt-auto flex items-center gap-2 pt-6 text-ink-3">
                        {e.status === "graduated" && to ? (
                          <>
                            Graduated to <Code p={to} className="text-ink" /> {to.name}
                          </>
                        ) : (
                          e.status
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Wrap>
        </section>
      )}
    </>
  );
}
