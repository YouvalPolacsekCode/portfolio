"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Stage = {
  id: string;
  n: string;
  name: string;
  me: string;
  agents: string;
  path: string;
  excerpt: string[];
  note: string;
};

// Excerpts are quoted from the file named (trimmed) or, for spec and build,
// listed from that folder or command. Nothing is reworded.
const STAGES: Stage[] = [
  {
    id: "spec",
    n: "01",
    name: "Spec",
    me: "Decide what to build and why. Approve the design and its trade-offs.",
    agents: "Research the options and draft the spec.",
    path: "jeff-web/docs/superpowers/specs/2026-07-06-jeff-web-design.md",
    excerpt: ["docs/superpowers/specs/   12 design specs", "docs/superpowers/plans/   11 plans", "", "2026-07-06-jeff-web-design.md  →  plans/2026-07-06-jeff-web.md"],
    note: "A new agent session inherits the reasoning, not only the code.",
  },
  {
    id: "plan",
    n: "02",
    name: "Plan",
    me: "Cut the work into tasks with exact files, interfaces and a failing test each. Set the constraints every task obeys.",
    agents: "Turn the plan into one brief per task.",
    path: "jeff-web/.superpowers/sdd/global-constraints.md",
    excerpt: [
      "- Auth fails closed: unset `DASH_PASSCODE` → `/api/login` always 403,",
      "  every other `/api/*` route 401.",
      "- The A3 gate is never bypassed.",
      "- Commit after every green task.",
    ],
    note: "Every subagent gets the same constraints file.",
  },
  {
    id: "build",
    n: "03",
    name: "Parallel build",
    me: "Decide what can run in parallel and what must wait.",
    agents: "Fresh subagents, one git worktree and one branch per task, so no agent can overwrite another.",
    path: "git worktree list  (jeff, excerpt)",
    excerpt: [
      "~/Code/jeff                 3981b1e [main]",
      "~/Code/jeff-kinetic         e2e9b09 [feat/kinetic-director]",
      "~/Code/jeff-wt/chat         2af27bd [fix/audit-chat]",
      "~/Code/jeff-wt/cs           a128417 [fix/close-scope-noise]",
      "~/Code/jeff-wt/decisions    b364b5f [fix/decision-provenance]",
    ],
    note: "38 worktrees on this one repo at survey time.",
  },
  {
    id: "review",
    n: "04",
    name: "Review",
    me: "Read the review, rule on what must be fixed, and run the final whole-branch review.",
    agents: "A second agent reviews each task before the next one starts, and the task loops until it is clean.",
    path: "jeff-web/.superpowers/sdd/progress.md",
    excerpt: [
      "Task A2: complete (commits 861daf4..95cc99a, review clean after 1 fix)",
      "Task A5: complete (commits 01b93a2..6de6610, review clean after run_id-scope fix)",
      "FINAL: whole-branch review (both repos) → Ready to merge",
      "  (all 5 must-fix resolved: voice threadpool, openai max_completion_tokens,",
      "   passcode rotated+scrubbed, run lock, theme toggle)",
    ],
    note: "Minor issues are written down and deferred, not dropped.",
  },
  {
    id: "gates",
    n: "05",
    name: "Gates",
    me: "Choose what 'green' means: the shipped bundle, on a phone profile, not a narrow desktop window.",
    agents: "Run them. Skipping one is a deliberate act, said out loud.",
    path: "jeff-web/scripts/ship.sh",
    excerpt: [
      '[ "$(git rev-parse --git-common-dir)" = ".git" ] || { echo "refusing to deploy from a worktree"; exit 2; }',
      '[ -z "$(git status --porcelain)" ] || { echo "refusing to deploy a dirty tree"; exit 2; }',
      "npx tsc -b",
      "npx vitest run",
      "npm run build",
      "npx playwright test",
      "flyctl deploy --now",
    ],
    note: "set -euo pipefail: any red step stops the deploy.",
  },
  {
    id: "release",
    n: "06",
    name: "Release",
    me: "Merge, tag, and check the live system by hand.",
    agents: "Prepare the merge and the verification commands.",
    path: "jeff-web/.superpowers/sdd/progress.md",
    excerpt: [
      "Backend merged jeff-web-api→main (ff), tagged jeff-web-v1; frontend tagged v1.0.",
      "Both apps redeployed & live-verified (new passcode 200 / old 403 / old cookies 401 / ISO next_run).",
    ],
    note: "Tags are used here, not in most repos.",
  },
  {
    id: "operate",
    n: "07",
    name: "Operate",
    me: "Set the limits: one session at a time, a watchdog, a strike rule, a heartbeat on the Desk.",
    agents: "Headless Claude Code sessions do the long work inside those limits.",
    path: "SiteSmith scripts/supervisor/run.sh",
    excerpt: [
      "# A session shorter than 4 minutes made nothing (a real demo takes 10+): that is a",
      "# strike for its project. A project with 3 strikes in a row is skipped until someone",
      "# looks at it (founder, 2026-10-25: one blocked demo restarted ~250 times overnight",
      "# and used up the Claude plan).",
      'STALL="${SUPERVISOR_STALL_SEC:-600}"',
    ],
    note: "A session whose log is silent for 10 minutes is killed and counted.",
  },
  {
    id: "rules",
    n: "08",
    name: "Failures become rules",
    me: "Turn each incident into a standing rule or a test, and write down why.",
    agents: "Read the rules at the start of every session.",
    path: "jeff-web/docs/parchment-handoff.md  →  scripts/ship.sh",
    excerpt: [
      "2. `flyctl deploy` ships the working tree, not the commit. Deploying from a",
      "   clean git worktree once took production down [...]",
      "",
      "# Ship jeff-web: every gate, then flyctl. Ships the WORKING TREE, so it refuses",
      "# a dirty tree and a worktree (docs/parchment-handoff.md, trap 2).",
    ],
    note: "The loop closes: the next spec starts with this rule in place.",
  },
];

export function Pipeline() {
  const [sel, setSel] = useState(4);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const s = STAGES[sel];

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const k = (sel + d + STAGES.length) % STAGES.length;
    setSel(k);
    // Two layouts render the same tabs; focus the one that is visible.
    const el = [refs.current[`d${k}`], refs.current[`m${k}`]].find((b) => b && b.offsetParent !== null);
    el?.focus();
  };

  const node = (k: number, extra = "", v: "d" | "m" = "d") => {
    const st = STAGES[k];
    const on = k === sel;
    return (
      <button
        key={`${v}${st.id}`}
        ref={(el) => {
          refs.current[`${v}${k}`] = el;
        }}
        type="button"
        role="tab"
        aria-selected={on}
        aria-controls="pipeline-panel"
        tabIndex={on ? 0 : -1}
        onClick={() => setSel(k)}
        className={`relative flex min-w-0 flex-col items-start border px-3 py-3 text-start transition-colors ${
          on ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper text-ink hover:border-ink"
        } ${extra}`}
      >
        <span className={`t-label ${on ? "text-paper/70" : "text-ink-3"}`}>{st.n}</span>
        <span className="mt-1 text-[0.98rem] leading-tight font-[560]">{st.name}</span>
      </button>
    );
  };

  return (
    <div>
      <div role="tablist" aria-label="Pipeline stages" onKeyDown={onKey} className="relative">
        {/* Desktop: a horizontal chain, the build fanned out into lanes, a return loop under it. */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-[1fr_1fr_1.4fr_1fr_1fr_1fr_1fr] items-center gap-0">
            {[0, 1, 2, 3, 4, 5, 6].map((k) => (
              <div key={k} className="flex items-center">
                {k === 2 ? (
                  <div className="grid w-full gap-1">
                    {node(2, "w-full")}
                    <div aria-hidden className="grid grid-cols-3 gap-1">
                      {["task", "task", "task"].map((t, i) => (
                        <span key={i} className={`t-label border border-dashed px-1.5 py-1 text-center ${sel === 2 ? "border-ink text-ink" : "border-rule-strong text-ink-3"}`}>
                          {t} {i + 1}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  node(k, "w-full")
                )}
                {k < 6 && (
                  <svg aria-hidden width="22" height="12" viewBox="0 0 22 12" className="shrink-0 text-ink-3">
                    <path d="M0 6h18M14 2l4 4-4 4" fill="none" stroke="currentColor" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <div className="relative mt-3 flex items-center">
            <svg aria-hidden className="absolute inset-x-0 -top-3 h-6 w-full text-ink-3" preserveAspectRatio="none" viewBox="0 0 100 24">
              <path d="M96 0v12H4V0" fill="none" stroke="currentColor" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="relative mx-auto mt-3">{node(7, "px-4")}</div>
          </div>
        </div>
        {/* Phone and tablet: the same chain, top to bottom. */}
        <ol className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:hidden">
          {STAGES.map((_, k) => (
            <li key={k} className="grid">
              {node(k, "w-full", "m")}
            </li>
          ))}
        </ol>
      </div>

      <div id="pipeline-panel" role="tabpanel" aria-live="polite" className="mt-6 grid gap-6 border border-rule bg-paper p-5 md:p-7 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="t-label text-ink-3">
            {s.n} · {s.name}
          </p>
          <dl className="mt-4 grid gap-4">
            <div className="border-t border-ink pt-3">
              <dt className="t-label text-ink">My part</dt>
              <dd className="mt-1.5 text-[1rem] text-ink">{s.me}</dd>
            </div>
            <div className="border-t border-rule pt-3">
              <dt className="t-label text-ink-3">The agents&apos; part</dt>
              <dd className="mt-1.5 text-[1rem] text-ink-2">{s.agents}</dd>
            </div>
          </dl>
        </div>
        <figure className="min-w-0 lg:col-span-7">
          <div className="border border-ink bg-ink text-paper">
            <p className="t-spec border-b border-paper/20 px-4 py-2 text-[0.72rem] break-all text-paper/70">{s.path}</p>
            <pre className="scroll-x px-4 py-4 font-mono text-[0.78rem] leading-[1.7]">{s.excerpt.join("\n")}</pre>
          </div>
          <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">{s.note}</figcaption>
        </figure>
      </div>
      <p className="t-label mt-3 text-ink-3">Click a stage, or use the arrow keys. Excerpts are quoted from the files named, trimmed.</p>
    </div>
  );
}
