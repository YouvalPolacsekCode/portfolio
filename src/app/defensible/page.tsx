import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  Wrap,
  Section,
  Kicker,
  H2,
  H3,
  StatRow,
  Figure,
  VideoSlot,
  Note,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { ModuleIndex } from "@/components/interactive/ModuleIndex";
import { byId } from "@/lib/projects";

const p = byId("defensible");

export const metadata: Metadata = {
  title: "Defensible",
  description:
    "A seventeen-module curriculum built by auditing my own shipped systems, learning the underlying concept, fixing the real code, and then defending the decision.",
};

export default function DefensiblePage() {
  return (
    <div style={{ ["--accent" as string]: "var(--defensible)" }}>
      <Section className="pb-0 md:pb-0">
        <Wrap>
          <Reveal>
            <Kicker>Case study {p.index}</Kicker>
            <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">
              Defensible
            </h1>
            <p className="lede mt-5 max-w-[50ch]">
              Seventeen things I should be able to defend about systems I
              already shipped. Read, answer, get it wrong, write down what I
              missed.
            </p>
            <div className="mt-7">
              <a
                href="https://youvalpolacsekcode.github.io/defensible/"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-accent-ink transition-transform active:scale-[0.98]"
              >
                Open the curriculum
                <ArrowUpRight aria-hidden size={15} weight="bold" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <StatRow stats={p.stats} />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── why ───────────────── */}
      <Section>
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <H2 className="max-w-[22ch]">
              I could ship things I could not fully explain
            </H2>
            <div className="prose-ed mt-6">
              <p>
                Working the way I work, the gap between what you can build and
                what you can account for opens quietly. The code runs. The tests
                pass. Someone asks why you chose that, and you find you have an
                answer that sounds right rather than one you arrived at.
              </p>
              <p>
                That is fine until it is not, and the moment it stops being fine
                is a production incident or an interview, both of which are
                expensive places to discover it.
              </p>
              <p>
                <strong>
                  So this is not a course I took. It is a course I built out of
                  my own bugs.
                </strong>{" "}
                Each module starts from something that actually went wrong in
                Ziggy or in Jeff, names the underlying property, and ends by
                making me argue for the fix without notes.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Figure
              src="/shots/defensible-module.png"
              alt={p.coverAlt}
              width={1600}
              height={942}
              caption="Module 01. The five tabs are the shape of every module: the concept, the case from my own code, a question that catches a wrong mental model, an open prompt with no multiple choice, and the change that closed it."
            />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── the shape ───────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <H2>Five stages, in this order for a reason</H2>
          </Reveal>

          <div className="mt-12 grid gap-px bg-rule md:grid-cols-5">
            {[
              [
                "Concept",
                "The property, in one sentence, with a diagram. No code yet, so the idea has to stand on its own.",
              ],
              [
                "Case",
                "Where it bit me. Real file, real incident, real date. This is the part that makes it stick.",
              ],
              [
                "Check",
                "A question designed so that the plausible answer is the wrong one. Getting it right by accident is the failure mode.",
              ],
              [
                "Defend",
                "Open prompt, no options, model answer hidden until I have written mine. The only stage that cannot be passed by recognition.",
              ],
              [
                "Fix it",
                "The change that actually went into the repository, or the note saying it has not yet.",
              ],
            ].map(([name, what]) => (
              <div key={name} className="bg-band px-5 py-6">
                <p className="display text-[1.0625rem]">{name}</p>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
                  {what}
                </p>
              </div>
            ))}
          </div>

          <Reveal delay={0.05} className="mt-10">
            <Note label="The stage that does the work">
              Multiple choice measures recognition, and recognition is exactly
              the thing that was already fooling me. Defend has no options. I
              write the argument first, then reveal the model answer, and the
              distance between the two is the actual output of the module.
            </Note>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── index ───────────────── */}
      <Section>
        <Wrap>
          <Reveal>
            <H2 className="max-w-[20ch]">
              The whole curriculum, and where each module came from
            </H2>
            <p className="lede mt-5">
              Filter by system to see which of my own failures produced which
              lesson.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <ModuleIndex />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── worked example ───────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <Kicker>Worked example</Kicker>
            <H2 className="mt-5 max-w-[24ch]">
              Module 01 found a real hole in Jeff
            </H2>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <H3>What the module asked</H3>
                <div className="prose-ed mt-4">
                  <p>
                    Count every path by which text you did not write reaches
                    your prompt. Not the ones you designed. All of them.
                  </p>
                  <p>
                    I expected four or five. I found seventeen, and the one that
                    changed how I think about it was the calendar invitation,
                    because a stranger who knows my email address can place
                    arbitrary text into my agent&rsquo;s context without me ever
                    accepting anything.
                  </p>
                </div>

                <H3>What it turned up</H3>
                <div className="prose-ed mt-4">
                  <p>
                    Three vault files load into the system prompt on every run.
                    The tool that writes to the vault is tiered as safe, and had
                    no restriction on which path it writes to. So a single
                    injected instruction, filed once, becomes permanent.
                  </p>
                  <p>
                    That is not a subtle finding. I had simply never asked the
                    question in that order.
                  </p>
                </div>
              </div>

              <div>
                <Figure
                  src="/shots/defensible-index.png"
                  alt="The Defensible index, showing the progress counter at zero of seventeen and the module list beginning"
                  width={1600}
                  height={942}
                  caption="Progress is tracked but deliberately unimpressive. Seventeen modules, and being honest about how many are genuinely defended is the point of having a counter at all."
                />
                <div className="mt-8">
                  <VideoSlot
                    title="Walking a module"
                    note="Concept through Defend on module 01, including getting the check question wrong."
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── close ───────────────── */}
      <Section>
        <Wrap size="text">
          <Reveal>
            <H2>What I would say in an interview</H2>
            <div className="prose-ed mt-6">
              <p>
                That this is the honest answer to the obvious concern about
                someone who builds the way I do. The worry is not that I used a
                model to write the code. The worry is that I might not know
                which parts of it are load-bearing.
              </p>
              <p>
                This is what I did about that, before anybody asked me to. It is
                also the most useful thing on this site to interrogate, because
                every module names a specific failure in a specific file, and I
                cannot bluff any of them.
              </p>
              <p>
                <strong>
                  The counter says zero of seventeen defended, and I have left it
                  saying that.
                </strong>{" "}
                Marking them complete would defeat the purpose of a tool whose
                entire job is to tell me the truth about what I actually
                understand.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </div>
  );
}
