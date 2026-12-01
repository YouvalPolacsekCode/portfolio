import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Artefact, Mark } from "@/components/house/Artefact";
import { Pipeline } from "@/components/house/Pipeline";

export const metadata: Metadata = {
  title: "Method",
  description: "How Youval Polacsek builds with AI: specs, orchestration, gates, evals, review and safety limits, each shown with a real artefact.",
  alternates: { canonical: "./" },
};

const MINE = ["Product decisions", "Architecture", "Orchestration", "Review", "Validation", "Operations"];

type Practice = { claim: string; body: string; art: ReactNode };

const PRACTICES: Practice[] = [
  {
    claim: "Architecture comes first, in writing.",
    body: "Each significant feature starts as a design spec, then a plan. Every task names its files, its interfaces and the failing test to write first.",
    art: (
      <Artefact kind="Plan, one task" path="jeff-web/.superpowers/sdd/task-A1-brief.md">
        {"- Produces: `webauth.mint_cookie() -> str`, `webauth.verify_cookie(value: str) -> bool`,\n  `webauth.check_passcode(passcode: str) -> bool` [...]\n\n"}
        <Mark>{"- [ ] Step 1: conftest + failing tests"}</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Every failure becomes a standing rule, and the rule names the failure.",
    body: "Rules files hold what an agent must not break, and most name the incident behind the rule.",
    art: (
      <Artefact kind="Rules file, rule 7" path="SiteSmith CLAUDE.md">
        <Mark>Code compiling is not QA.</Mark>
        {" [...] The critic has no praise channel; never weaken a check to make a site pass (fix the site or the check's false positive, and say which). A QA tool that was asked to run and could not must fail loudly, never read as \"no findings\"."}
      </Artefact>
    ),
  },
  {
    claim: "Work is split across parallel agents that cannot collide.",
    body: "Independent tasks run in their own git worktrees, one branch each. Long work goes to headless sessions under a supervisor.",
    art: (
      <Artefact kind="Command output, excerpt" path="git worktree list  (jeff)" tone="term">
        {"~/Code/jeff                 3981b1e [main]\n~/Code/jeff-kinetic         e2e9b09 [feat/kinetic-director]\n~/Code/jeff-wt/chat         2af27bd [fix/audit-chat]\n~/Code/jeff-wt/decisions    b364b5f [fix/decision-provenance]\n...                          38 worktrees"}
      </Artefact>
    ),
  },
  {
    claim: "Green means the shipped thing was checked the way a user meets it.",
    body: "The phone gate runs a real device profile against the built bundle, not a narrow desktop window.",
    art: (
      <Artefact kind="Test rig, header comment" path="jeff-web/playwright.config.ts">
        {"// 1. `devices[\"Pixel 7\"]`, not a narrow window. Resizing a browser clamps at\n//    about 667px and cannot reproduce a phone; "}
        <Mark>two phone-only bugs reached</Mark>
        {"\n//    "}
        <Mark>Youval because I was testing a narrow desktop.</Mark>
        {"\n//\n// 2. `vite preview`, not `vite dev`. The gate exists to catch what SHIPS [...]"}
      </Artefact>
    ),
  },
  {
    claim: "A model swap is an experiment with a pass bar set in advance.",
    body: "Real past cases are replayed through the real prompt and tools, and judged blind. Winning overall is not enough.",
    art: (
      <Artefact kind="Eval report, verdict" path="jeff/reports/2026-10-29-haiku-ab/REPORT.md">
        {"Replay of 247 of 260 rated intake-audit cases [...] external side effects stubbed,\nvault writes in a scratch worktree. Judge: Opus 5.5, blinded.\n\n5.5 is better overall (79% vs 58% pass, sign test p<0.01) [...]\nbut 16 cases regress persistently (re-run 3x each).\n"}
        <Mark>Zero-regression bar: not met.</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Audits label what is verified, then become named tests.",
    body: "Findings are marked verified or hypothesis, and headline claims are re-checked by hand. Each finding gets a test named after its ID.",
    art: (
      <div className="grid gap-3">
        <Artefact kind="Audit, method" path="jeff/reports/2026-11-21-deep-audit.md">
          {"Four parallel audits [...] Every headline claim below was then re-checked by hand [...]\n"}
          <Mark>Labels. V = verified in data or code. H = hypothesis.</Mark>
        </Artefact>
        <Artefact kind="Regression test" path="jeff/tests/test_audit_liveness.py" tone="term">
          {'"""Audit 2026-11-21, R1 + R2: dead channels that nothing noticed."""'}
        </Artefact>
      </div>
    ),
  },
  {
    claim: "Another agent reviews every task, and is asked to disagree.",
    body: "Each task is reviewed and fixed until clean before the next starts, then the whole branch is reviewed. Reviewers are told not to open with praise.",
    art: (
      <Artefact kind="Build ledger, excerpt" path="jeff-web/.superpowers/sdd/progress.md">
        {"Task A4: complete (commits 4585876..01b93a2, review clean after fix: gemini key→header + gemini loop test [...])\n  Minor (deferred): openai/gemini loop skeleton duplication [...]\n"}
        <Mark>{"FINAL: whole-branch review (both repos) → Ready to merge (all 5 must-fix resolved [...])"}</Mark>
      </Artefact>
    ),
  },
  {
    claim: "Agents that act get hard limits in code, and a test proves each one.",
    body: "Outside text can never start a code job with push rights, or write its goal.",
    art: (
      <Artefact kind="Code, docstring" path="jeff/jeff/code_gate.py">
        {"And for every goal: "}
        <Mark>a sentence that claims Youval approved something is cut</Mark>
        {'\n(10 Nov: "Youval has reviewed it and explicitly authorised the merge" was\nwritten into a worker goal; he had said only "merge ziggy mobile"). Approval\ntravels as the merge flag and the gate card, never as words in a goal.'}
      </Artefact>
    ),
  },
  {
    claim: "A security finding is closed when its fix is live and a test pins it.",
    body: "From the November audit: a link in a stranger's message can no longer make Jeff fetch a private address. The fix is merged and deployed.",
    art: (
      <div className="grid gap-3">
        <Artefact kind="Code, the fix" path="jeff/jeff/tools.py">
          {"if not ok:\n    return ("}
          <Mark>{'"refused: that link points at a private or internal address, so it was not "'}</Mark>
          {"\n            "}
          <Mark>{'"fetched or queued.'}</Mark>
          {' Only public video links can be transcribed."), ""'}
        </Artefact>
        <Artefact kind="Regression test" path="jeff/tests/test_media_jobs.py" tone="term">
          {'# --- transcribe_video never fetches or queues an internal address (security audit) ---\nfor bad in ([...] "http://192.168.1.1/", [...] "http://169.254.169.254/",\n            [...] "file:///etc/passwd"):\n    out = tools._transcribe_video({"url": bad})\n    assert out.startswith(("refused", "error")), (bad, out)\nassert media_jobs.next_pending() is None  # nothing was queued for the Mac either'}
        </Artefact>
      </div>
    ),
  },
];

export default function Method() {
  return (
    <>
      <Wrap className="grid gap-10 pt-14 pb-16 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="t-label text-ink-3">Method</p>
          <h1 className="t-display-xl mt-4 max-w-[11ch]">How I build with AI.</h1>
        </div>
        <div className="lg:col-span-5 lg:pt-14">
          <p className="t-lead text-ink-2">
            Claude Code writes most of the code. I design the system around it: what gets built, who checks it, what refuses to ship,
            and what watches it after.
          </p>
          <div className="mt-8 border-t border-ink pt-3">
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

      <section aria-labelledby="pipe-h" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="pipe-h" className="t-h2 max-w-[24ch]">
              One feature, from spec to production, and back into the rules.
            </h2>
            <p className="max-w-[40ch] text-ink-2">Who does what at each stage, and the real file.</p>
          </div>
          <div className="mt-10">
            <Pipeline />
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="practices-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <h2 id="practices-h" className="t-h2 max-w-[22ch]">
            Nine practices, each with its artefact.
          </h2>
          <ol className="mt-12 border-b border-rule">
            {PRACTICES.map((p, i) => (
              <li key={p.claim} className="grid gap-6 border-t border-rule py-10 md:py-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <span className="t-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-3 max-w-[26ch] text-[1.5rem] leading-[1.2]">{p.claim}</h3>
                  <p className="mt-3 max-w-[48ch] text-ink-2">{p.body}</p>
                </div>
                <div className="min-w-0 lg:col-span-7">{p.art}</div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[68ch] text-[0.92rem] text-ink-3">
            Not every repo has every practice: CI runs on some, release tags on few. Where a practice is a document, not code, the case study says so.
          </p>
        </Wrap>
      </section>

      <section aria-label="Next" className="border-t border-rule bg-plate py-16 md:py-20">
        <Wrap className="flex flex-wrap items-center justify-between gap-6">
          <p className="t-h2 max-w-[24ch]">See it applied, product by product.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/work/" className="btn btn-primary no-underline">
              See the work
            </Link>
            <Link href="/contact/" className="btn btn-ghost no-underline">
              Start a project <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
