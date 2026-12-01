import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { World, Lockup, Claim, PlateMorph, Skim, Claim2, Note, Decision, Evidence, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { DayDemo } from "@/components/demos/jeff/DayDemo";
import { bySlug } from "@/lib/work";
import { Terminal } from "./Terminal";
import { Tiers } from "./Tiers";
import { Device, HomeBox, Memory } from "./figures";

const p = bySlug("jeff");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({
  n,
  id,
  title,
  lede,
  children,
  className = "",
}: {
  n: number;
  id: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-16 md:py-24 ${className}`}>
      <Wrap>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label text-ink-3">Chapter {n}</p>
            <Claim2 className="font-guest mt-4 max-w-[22ch] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] font-[400] tracking-[-0.015em]">
              <span id={id}>{title}</span>
            </Claim2>
          </div>
          {lede && <Para className="lg:col-span-4 lg:col-start-9 lg:self-end">{lede}</Para>}
        </div>
        {children}
      </Wrap>
    </section>
  );
}

function Para({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-[56ch] text-[1.125rem] leading-[1.6] text-ink-2 ${className}`}>{children}</p>;
}

export default function Page() {
  return (
    <World p={p} ledger="In daily use by its one owner, running on Fly and on a small box at home.">
      {/* Hero: split terminal. The day coming in, the drafts held. */}
      <header className="pt-8 pb-16 md:pt-10 md:pb-24">
        <Wrap>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Lockup p={p} />
              <p className="font-guest mt-4 text-[clamp(1.2rem,1.6vw,1.45rem)] leading-snug text-ink-2 italic">
                &ldquo;Like an assistant with the full context of my life.&rdquo;
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Claim p={p} />
            </div>
          </div>
          <PlateMorph p={p} className="mt-8 md:mt-10">
            <Terminal />
          </PlateMorph>
          <p className="t-spec mt-3 text-ink-3">
            Fig. 0 · The split terminal. Try Approve or Hold. Nothing here sends anything.
          </p>
        </Wrap>
      </header>

      <Skim p={p} />

      <Chapter
        n={1}
        id="ch-memory"
        title="Everything that reaches me lands in one memory it can act on."
        lede="Mail, messages, meetings, the calendar and money alerts are read into one brain: who people are, what I promised, what is due. It is plain markdown in git, so I can read it, diff it and roll it back."
      >
        <div className="mt-12">
          <Memory />
        </div>
        <Note minutes={2}>
          <Decision
            decision="Memory is markdown in a private git repo, not a database."
            alternatives="A vector database or Postgres. Pooled Postgres with row-level security was weighed for a multi-user future and rejected for the beta."
            why="A person can read, diff and revert it, and GitHub being down never blocks a run: every run is git pull, work, git commit, and the local commit is the durable moment."
            tradeoff="Search walks files. SQLite full-text and vector search are deferred until it hurts. The multi-user decision is still marked proposed."
            source="README; docs/product/2026-11-01-architecture.md, Decision 2"
          />
          <Decision
            decision="Its constitution can't be rewritten by anything it reads."
            alternatives="Treat soul.md, autonomy.md and capture.md as ordinary notes."
            why="A self-audit listed 17 untrusted inputs. One (T14) was a path where an instruction planted in a note could become part of the system prompt."
            tradeoff="Changing Jeff's own rules is a deliberate human edit, never a tool call."
            source="docs/ARCHITECTURE.md §6; jeff/tools.py _PROTECTED"
          />
        </Note>
      </Chapter>

      <Chapter n={2} id="ch-day" title="It briefs me, drafts my replies and remembers what I said I would do." className="bg-plate">
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Para>
              Jeff writes the brief, prepares me before a meeting and drafts the reply, then holds it for me.
            </Para>
            <Note title="Product note" minutes={2}>
              <Decision
                decision="A card must prove its facts against the source, and fails closed."
                alternatives="Trust the model's summary; or flag doubtful cards for review."
                why="A read-only audit of 284 intake decisions over two months found invented facts, wrong identities and duplicates: about one triage card in five was false or invented."
                tradeoff="A card is refused whenever the check can't read its source or crashes. Hebrew is matched to English by consonant skeleton."
                source="jeff/grounding.py; docs/research/2026-10-22-intake-audit.md (aggregates only)"
              />
              <Decision
                decision="The cheaper model was chosen by replaying rated real cases."
                alternatives="Keep the older small model, or move triage to a larger one."
                why="Triage was about 45% of the bill, and the new small model costs a tenth per token. A replay of rated intake cases decided it, not a benchmark."
                tradeoff="The first round showed 16 persistent regressions, mostly over-acting. They cleared only after new intake rules; a comment that overstated no regression was corrected."
                source="jeff/model_catalog.py; commit 578c6c0"
              />
            </Note>
          </div>
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8 lg:col-span-7 lg:col-start-6">
            <Device
              k="jeff/web-mobile-today"
              alt="Today: six things wait on you, from a water heater fault to a duplicate charge, each drafted or flagged"
            />
            <Device
              k="jeff/web-mobile-chat-inline-approvals"
              alt="The morning answer in chat: three things, with a drafted email and a drafted WhatsApp held for a tap"
              className="mt-16"
            />
            <p className="t-spec col-span-2 text-ink-3">Fig. 2 · Today, and the morning answer in chat. Fictional data in the real app.</p>
          </div>
        </div>
      </Chapter>

      <Chapter
        n={3}
        id="ch-box"
        title="It runs errands and code jobs from a box at home, and the cloud never dials in."
        lede="Jeff in the cloud can't drive a home browser or a laptop, so a box at home pulls the jobs: returns, bookings, forms, a failing CI. It reports back into the same thread."
      >
        <div className="mt-12">
          <HomeBox />
        </div>
        <Note minutes={2}>
          <Decision
            decision="The home box polls the cloud for jobs. Nothing dials into the house."
            alternatives="The cloud pushes jobs to the box."
            why="No inbound exposure of a residential machine. The box listens only on the tailnet."
            tradeoff="A job waits up to one polling interval before it starts."
            source="jeffbox/browser-worker/agent.py; jeff/browser_jobs.py; jeff/code_jobs.py"
          />
          <Decision
            decision="Health is proven by a ping after real success, not by the absence of errors."
            alternatives="Alert on errors only."
            why="Six hours of provider outage looks exactly like six hours of nothing happening. Heartbeats fire only after verified success, and a 04:00 push canary must be acknowledged by the phone."
            tradeoff="More moving parts to watch the watchers. A run that errors advances nothing, so the next run picks up the same work."
            source="jeff/heartbeat.py; commit bb69fb4"
          />
        </Note>
      </Chapter>

      <section aria-labelledby="ch-gate" className="border-t border-rule py-16 md:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label text-ink-3">Chapter 4</p>
            <Claim2 className="font-guest mt-4 max-w-[20ch] text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05] font-[400] tracking-[-0.015em]">
              <span id="ch-gate">Anything that reaches a person waits for one tap.</span>
            </Claim2>
            <Para className="mt-8">
              Only 9 of Jeff&apos;s 84 tools can reach the outside. They draft a card instead of running, and Approve runs exactly what
              the card shows. No email it reads can talk it out of that.
            </Para>
            <div className="mt-10">
              <Tiers />
            </div>
            <Note minutes={3}>
              <Decision
                decision="The autonomy gate lives in the tool wrapper, not the prompt."
                alternatives="Prompt instructions; or token-in-URL approve links, which is how it started."
                why="Text the model reads can't change what the wrapper allows. The model can never supply a flag that changes gating."
                tradeoff="The owner has to tap. Always relaxes this for one tool and one target only, and every such run files a receipt that can be revoked."
                source="jeff/jeff_agent.py _gate; docs/ARCHITECTURE.md §7"
              />
              <Decision
                decision="Check what leaves, not only what comes in."
                alternatives="Filter inputs only."
                why="The tap does not help when the thing being sent looks fine. Canary strings in the brain block any message that would leak them; credential shapes are blocked too, at the gate and again at send."
                tradeoff="The recipient allowlist starts advisory, because a wrong list would silently break real sending."
                source="jeff/egress.py; tests/test_egress.py"
              />
              <Decision
                decision="Close the live holes before adding features."
                alternatives="Ship features and harden later."
                why="An audit found approve links carrying tokens and a skill-approval flag the model could set. The links were deleted, /run became an authenticated POST, the flag moved out of the model's reach, and a daily spend ceiling was added."
                tradeoff="Security work came before any new capability."
                source="docs/superpowers/plans/2026-09-05-phase0-live-security-fixes.md"
              />
            </Note>
          </div>
          <div className="flex justify-center lg:col-span-4 lg:col-start-9 lg:justify-end">
            <figure className="w-full max-w-[300px]">
              <Device
                k="jeff/web-mobile-approval-sheet"
                alt="A drafted email to a supplier, what Approve does, and Approve, Reject, Hold 24h and Always"
              />
              <figcaption className="t-spec mt-3 text-ink-3">Fig. 5 · The card. What Approve does, in one line, above the draft.</figcaption>
            </figure>
          </div>
        </Wrap>
      </section>

      <Stage title="A day with Jeff." intro="Step through one day.">
        <DayDemo />
      </Stage>

      <section aria-label="Kinetic" className="border-t border-rule py-10">
        <Wrap>
          <Link href="/work/kinetic/" className="group inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 text-ink-2 hover:text-ink">
            Jeff&apos;s answers can also play as moving type. That grew into its own product,
            <span className="inline-flex items-center gap-1.5 font-[560] text-ink">
              Kinetic <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </Wrap>
      </section>

      {/* The Approve gate is chapter 4 and the skim; keep only evidence that adds a fact. */}
      <Evidence p={{ ...p, evidence: p.evidence.filter((e) => !e.claim.startsWith("Nothing reaches a person")) }} />
    </World>
  );
}
