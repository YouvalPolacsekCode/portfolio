import type { Metadata } from "next";
import {
  Wrap,
  Section,
  Kicker,
  H2,
  H3,
  StatRow,
  VideoSlot,
  Code,
  Note,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { AutonomyGate } from "@/components/interactive/AutonomyGate";
import { JeffLoop } from "@/components/diagrams/JeffLoop";
import { byId } from "@/lib/projects";

const p = byId("jeff");

export const metadata: Metadata = {
  title: "Jeff",
  description:
    "An always-on AI chief of staff with a structural autonomy gate: read and write freely, but never reach a real person without a human tap.",
};

export default function JeffPage() {
  return (
    <div style={{ ["--accent" as string]: "var(--jeff)" }}>
      <Section className="pb-0 md:pb-0">
        <Wrap>
          <Reveal>
            <Kicker>Case study {p.index}</Kicker>
            <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">Jeff</h1>
            <p className="lede mt-5 max-w-[48ch]">
              An agent that runs three times a day against my real inbox,
              calendar, Notion and GitHub, and physically cannot send an email
              on its own.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <StatRow stats={p.stats} />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── problem ───────────────────── */}
      <Section>
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <H2 className="max-w-[22ch]">
              A useful assistant needs credentials. That is the whole problem.
            </H2>
            <div className="prose-ed mt-6">
              <p>
                Anything genuinely useful here needs to read my mail, see my
                calendar, and know what is in my notes. The moment it has that,
                it can also mail my colleagues, book time with strangers, and
                post in public, and the only thing standing between those two
                facts is usually a paragraph in a system prompt.
              </p>
              <p>
                A paragraph is not a boundary. It is a request. Every piece of
                text the agent reads during a run is written by somebody else,
                and any of it can contain a sentence aimed at that paragraph.
              </p>
              <p>
                <strong>
                  So the boundary lives in a function wrapper instead of in a
                  prompt.
                </strong>{" "}
                Whether an action can execute is decided by the tier on its
                registry entry, before the callable is reached, in code the
                model does not participate in.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-rule bg-band p-6">
              <p className="kicker">What runs, unattended</p>
              <ul className="mt-5 grid gap-5">
                {[
                  [
                    "07:30",
                    "Morning brief",
                    "Sweeps mail, calendar and Notion since yesterday, files what it found, writes the brief.",
                  ],
                  [
                    "18:00",
                    "Evening wrap",
                    "Quick sweep, updates now.md, writes done, open and on deck.",
                  ],
                  [
                    "02:00",
                    "Brain tending",
                    "Drains the inbox folder, creates missing entities, merges duplicates, refreshes indexes, flags what has gone stale.",
                  ],
                ].map(([time, name, what]) => (
                  <li key={name} className="grid gap-1">
                    <div className="flex items-baseline gap-3">
                      <span className="num text-[0.8125rem] text-accent">
                        {time}
                      </span>
                      <span className="text-[0.9375rem] font-medium text-ink">
                        {name}
                      </span>
                    </div>
                    <p className="text-[0.9375rem] leading-relaxed text-muted">
                      {what}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-rule-strong pt-4 text-[0.8125rem] leading-relaxed text-faint">
                All three on Asia/Jerusalem time, on Fly.io, against a brain
                vault that is a real git repository of 167 markdown notes.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── the gate ───────────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[24ch]">
              The gate is a wrapper, not an instruction
            </H2>
            <div className="prose-ed mt-6">
              <p>
                Every tool in the registry carries a tier. A1 reads. A2 writes,
                but only into my own vault, which is in git and therefore
                reversible. A3 is anything that reaches a real person, spends
                money, or posts in public.
              </p>
              <p>
                When the agent calls a tool, it does not call the tool. It calls
                a wrapper. The wrapper checks the tier, and for A3 it returns
                before the real function is ever touched.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <Code filename="jeff/jeff_agent.py" lang="python">{`_GATED = {"A3", "A4"}

def _gate(agent_key: str, name: str, tier: str, fn, on_progress=None):
    """Wrap one dispatch callable with tier-gating + crash isolation.
    A1/A2 run the real callable; A3/A4 are drafted + queued (with an
    \`enact\` payload so approving actually executes them), never run here."""

    def wrapped(args: dict) -> str:
        ...
        if tier in _GATED:
            action = _humanize(name, args)
            governance.record_approval_request(
                agent_key, tier, action, enact={"tool": name, "args": args})
            return (f"DRAFTED - queued for Youval's approval (tier {tier}); "
                    "not executed. Continue with the rest of your work.")

        result = fn(args)          # <- only reached by A1 and A2
        return result`}</Code>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <AutonomyGate />
          </Reveal>

          <Reveal delay={0.05} className="mt-12">
            <JeffLoop />
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <Note label="Why the draft has to read like a real email">
              An approval queue only works if approving is cheap and
              understanding is instant. A queued action that renders as a JSON
              blob gets rubber-stamped, which converts the gate back into a
              formality. So each draft is humanised into the thing it will
              actually be, and carries a machine-readable{" "}
              <span className="font-mono">enact</span> payload separately, so
              the tap runs exactly what was shown.
            </Note>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── trust boundaries ───────────────────── */}
      <Section>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[26ch]">
              Seventeen ways text I did not write reaches the prompt
            </H2>
            <div className="prose-ed mt-6">
              <p>
                This one came out of auditing my own system for the curriculum.
                I sat down to count the paths by which content authored by
                someone else ends up inside a Jeff prompt, expecting four or
                five. I found seventeen.
              </p>
              <p>
                Mail bodies, including spam and trash. WhatsApp messages.
                Meeting transcripts. Notion pages a colleague edited. GitHub
                issue bodies. Calendar invitations, which is the one that stuck
                with me, because{" "}
                <strong>
                  anyone on earth who knows my address can put text into my
                  agent&rsquo;s context by sending an invite.
                </strong>{" "}
                Then PDF text, OCR output, Whisper transcripts, webhook
                payloads.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <H3>The finding that actually mattered</H3>
                <div className="prose-ed mt-4">
                  <p>
                    Three files in the vault get loaded into the system prompt on
                    every single run:{" "}
                    <span className="font-mono text-[0.9375rem]">
                      jeff/soul.md
                    </span>
                    ,{" "}
                    <span className="font-mono text-[0.9375rem]">
                      jeff/autonomy.md
                    </span>{" "}
                    and{" "}
                    <span className="font-mono text-[0.9375rem]">
                      jeff/capture.md
                    </span>
                    .
                  </p>
                  <p>
                    And{" "}
                    <span className="font-mono text-[0.9375rem]">
                      vault_write
                    </span>{" "}
                    is A2, because writing to my own notes is supposed to be
                    harmless, and it had no restriction on which path it could
                    target.
                  </p>
                  <p>
                    <strong>
                      An instruction that reaches the agent once and gets filed
                      into one of those three files is no longer a one-run
                      problem. It is in the system prompt from then on.
                    </strong>{" "}
                    The tier was right about the blast radius of a normal note
                    and completely wrong about the blast radius of those three.
                  </p>
                </div>
              </div>

              <div>
                <H3>What that changed</H3>
                <div className="prose-ed mt-4">
                  <p>
                    The lesson generalises past this bug, and it is the reason
                    the curriculum exists at all: a tier that is assigned to a
                    verb is only as good as the assumption that the verb has one
                    blast radius. Write is not one verb. Writing a meeting note
                    and writing the file that defines the agent&rsquo;s own
                    behaviour are different actions wearing the same name.
                  </p>
                  <p>
                    The same shape shows up in{" "}
                    <span className="font-mono text-[0.9375rem]">
                      vault_delete
                    </span>
                    ,{" "}
                    <span className="font-mono text-[0.9375rem]">
                      vault_move
                    </span>{" "}
                    and{" "}
                    <span className="font-mono text-[0.9375rem]">
                      resolve_approval
                    </span>
                    . That last one is the sharpest: a tool that resolves
                    approvals, reachable from injected text, at a tier that does
                    not require a tap.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── close ───────────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <H2>What I would say in an interview</H2>
                <div className="prose-ed mt-6">
                  <p>
                    That I would not claim Jeff is secure. I would claim it has
                    a boundary that is enforced somewhere a model cannot argue
                    with, and that I know where the remaining holes are, because
                    I went looking for them and wrote them down.
                  </p>
                  <p>
                    That the design decision I am most confident about is the
                    cheapest one: putting the gate in the tool wrapper rather
                    than the prompt. It cost about forty lines and it is the
                    only reason I am willing to give this thing my real
                    credentials.
                  </p>
                  <p>
                    That the finding I am least comfortable with is still open.
                    Path restrictions on vault_write are the obvious fix and
                    they are not written yet.
                  </p>
                </div>
              </div>

              <div>
                <VideoSlot
                  title="A morning brief, live"
                  note="Watching a scheduled run go out, land in the vault, and queue something for approval."
                />
                <div className="mt-8">
                  <p className="kicker">Stack</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-rule-strong px-3 py-1 font-mono text-[0.75rem] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-[0.8125rem] leading-relaxed text-faint">
                    Jeff runs against my own mail and notes, so there are no
                    screenshots of it on this page. The diagram and the code are
                    the real thing; the interface is not mine to publish.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </div>
  );
}
