import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Artefact, Mark } from "@/components/house/Artefact";
import { Pipeline } from "@/components/house/Pipeline";

export const metadata: Metadata = {
  title: "Method",
  description: "How Youval Polacsek builds with AI: specs, parallel agents, review, gates, evals and hard limits, each shown with a real artefact.",
  alternates: { canonical: "./" },
};

const MINE = ["Product decisions", "Architecture", "Agent orchestration", "Review", "Evaluation", "Production delivery"];

type Practice = { claim: string; art: ReactNode };

// Five practices the pipeline above does not already show. Each excerpt is quoted from the file named, trimmed.
const PRACTICES: Practice[] = [
  {
    claim: "Tests run the way a real user meets the product.",
    art: (
      <Artefact kind="Test rig, header comment" path="jeff-web/playwright.config.ts">
        {'// `devices["Pixel 7"]`, not a narrow window. [...] '}
        <Mark>two phone-only bugs reached Youval because I was testing a narrow desktop.</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Changing the AI model is an experiment, with the pass mark set first.",
    art: (
      <Artefact kind="Eval report, verdict" path="jeff/reports/2026-10-29-haiku-ab/REPORT.md">
        {"5.5 is better overall (79% vs 58% pass, sign test p<0.01) [...]\nbut 16 cases regress persistently (re-run 3x each).\n"}
        <Mark>Zero-regression bar: not met.</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Audits separate what is verified from guesses, then become tests.",
    art: (
      <Artefact kind="Audit, method" path="jeff/reports/2026-11-21-deep-audit.md">
        <Mark>Labels. V = verified in data or code. H = hypothesis.</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Agents that act get hard limits in code.",
    art: (
      <Artefact kind="Code, docstring" path="jeff/jeff/code_gate.py">
        {"And for every goal: "}
        <Mark>a sentence that claims Youval approved something is cut</Mark>
      </Artefact>
    ),
  },
  {
    claim: "A security fix counts once a test pins it.",
    art: (
      <Artefact kind="Regression test" path="jeff/tests/test_media_jobs.py" tone="term">
        {'for bad in ([...] "http://169.254.169.254/", [...]):\n    out = tools._transcribe_video({"url": bad})\n    assert out.startswith(("refused", "error")), (bad, out)'}
      </Artefact>
    ),
  },
];

export default function Method() {
  return (
    <>
      <Wrap className="grid gap-10 pt-12 pb-12 md:pt-20 md:pb-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-label text-ink-3">Method</p>
          <h1 className="t-display-xl mt-4 max-w-[11ch]">How I build with AI.</h1>
        </div>
        <div className="lg:col-span-5 lg:pt-14">
          <p className="t-lead text-ink-2">
            AI coding agents write much of the code. I engineer the system around them: specs, orchestration, review, evaluation, and what refuses to ship. Models are swappable parts, chosen by test.
          </p>
          <div className="mt-6 border-t border-ink pt-3">
            <p className="t-label text-ink">My part</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {MINE.map((m) => (
                <li key={m} className="t-label border border-rule-strong px-2 py-1 text-ink">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>

      <section aria-labelledby="pipe-h" className="border-t border-rule bg-plate py-12 md:py-24">
        <Wrap>
          <h2 id="pipe-h" className="t-h2 max-w-[24ch]">
            One feature, spec to production, and back into the rules.
          </h2>
          <div className="mt-8 md:mt-10">
            <Pipeline />
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="practices-h" className="border-t border-rule py-12 md:py-24">
        <Wrap>
          <h2 id="practices-h" className="t-h2 max-w-[22ch]">
            Five practices, each with its proof.
          </h2>
          <ol className="mt-8 border-b border-rule md:mt-12">
            {PRACTICES.map((p, i) => (
              <li key={p.claim} className="grid gap-3 border-t border-rule py-6 md:gap-4 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-5">
                  <span className="t-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-2 max-w-[24ch] text-[1.35rem] leading-[1.2] md:text-[1.5rem]">{p.claim}</h3>
                </div>
                <div className="min-w-0 lg:col-span-7">{p.art}</div>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-[68ch] text-[0.92rem] text-ink-3">Not every repo has every practice. Each case study says which.</p>
        </Wrap>
      </section>

      <section aria-label="Next" className="border-t border-rule bg-plate py-8 md:py-16">
        <Wrap className="flex flex-wrap items-center justify-between gap-5">
          <p className="t-h3 max-w-[24ch] text-[1.35rem] md:text-[1.75rem]">The same method, applied to your product.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact/" className="btn btn-primary no-underline">
              Start a project <ArrowRight size={14} aria-hidden />
            </Link>
            <Link href="/work/" className="link">
              See the work
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
