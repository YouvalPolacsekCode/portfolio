import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, PlateMorph, Skim, Claim2, Note, Decision, Evidence, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { DayDemo } from "@/components/demos/jeff/DayDemo";
import { bySlug } from "@/lib/work";
import { Terminal } from "./Terminal";
import { Memory } from "./figures";

const p = bySlug("jeff");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({ id, title, children, className = "" }: { id: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-8 md:py-24 ${className}`}>
      <Wrap>
        <Claim2 className="font-guest max-w-[22ch] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] font-[400] tracking-[-0.015em]">
          <span id={id}>{title}</span>
        </Claim2>
        {children}
      </Wrap>
    </section>
  );
}

export default function Page() {
  return (
    <World p={p} ledger="In daily use by its one owner, on Fly and a small box at home.">
      {/* Hero: split terminal. The day coming in, the drafts held. */}
      <header className="pt-6 pb-8 md:pt-10 md:pb-24">
        <Wrap>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Lockup p={p} />
              <p className="font-guest mt-4 hidden text-[clamp(1.2rem,1.6vw,1.45rem)] leading-snug text-ink-2 italic md:block">
                &ldquo;Like an assistant with the full context of my life.&rdquo;
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Claim p={p} />
            </div>
          </div>
          <PlateMorph p={p} className="mt-6 md:mt-10">
            <Terminal />
          </PlateMorph>
        </Wrap>
      </header>

      <Skim p={p} />

      <Stage title="A day with Jeff.">
        <DayDemo />
        <Note>
          <Decision
            decision="The autonomy gate lives in the tool wrapper, not the prompt."
            alternatives="Prompt instructions; or token-in-URL approve links, which is how it started."
            why="Text the model reads can't change what the wrapper allows. Only 9 of 84 tools can reach the outside, and each drafts a card instead of running."
            tradeoff="The owner has to tap. Always relaxes this for one tool and one target only, with a revocable receipt."
            source="jeff/jeff_agent.py _gate; docs/ARCHITECTURE.md §7"
          />
          <Decision
            decision="A card must prove its facts against the source, and fails closed."
            alternatives="Trust the model's summary; or flag doubtful cards for review."
            why="An audit of 284 intake decisions found about one triage card in five was false or invented."
            tradeoff="A card is refused whenever the check can't read its source."
            source="jeff/grounding.py; docs/research/2026-10-22-intake-audit.md (aggregates only)"
          />
          <Decision
            decision="Errands and code jobs run on a box at home that polls the cloud. Nothing dials into the house."
            alternatives="The cloud pushes jobs to the box."
            why="No inbound exposure of a residential machine. The box listens only on the tailnet, and logins come from a sealed vault the model never sees."
            tradeoff="A job waits up to one polling interval before it starts."
            source="jeffbox/browser-worker/agent.py; jeff/browser_jobs.py; jeff/code_jobs.py"
          />
        </Note>
      </Stage>

      <Chapter id="ch-memory" title="Everything that reaches me lands in one memory.">
        <div className="mt-6 md:mt-12">
          <Memory />
        </div>
        <Note>
          <Decision
            decision="Memory is markdown in a private git repo, not a database."
            alternatives="A vector database or Postgres with row-level security, weighed for a multi-user future."
            why="A person can read, diff and revert it, and GitHub being down never blocks a run: the local commit is the durable moment."
            tradeoff="Search walks files. SQLite full-text and vector search are deferred until it hurts."
            source="README; docs/product/2026-11-01-architecture.md, Decision 2"
          />
          <Decision
            decision="Its constitution can't be rewritten by anything it reads."
            alternatives="Treat soul.md, autonomy.md and capture.md as ordinary notes."
            why="A self-audit listed 17 untrusted inputs. One was a path where a planted instruction could reach the system prompt."
            tradeoff="Changing Jeff's own rules is a deliberate human edit, never a tool call."
            source="docs/ARCHITECTURE.md §6; jeff/tools.py _PROTECTED"
          />
        </Note>
      </Chapter>

      <Evidence p={p} items={p.evidence.filter((e) => /Canary strings|model swap/.test(e.claim))} />
    </World>
  );
}
