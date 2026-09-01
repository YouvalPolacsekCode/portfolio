import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Section, Kicker, H2, H3, Note } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How I work: pain to system to ship to break to learn to fix, and an honest account of where AI sits in that.",
};

const STEPS = [
  {
    word: "Pain",
    line: "Something in the real world is annoying enough that I notice it twice.",
    body: "Not a market gap. An actual irritation with a date on it. The air conditioner switching off while I was in the room. Buying a third bag of rice because nothing tracks what is in the house. Wanting an assistant with real access and not trusting anything I could buy with it.",
  },
  {
    word: "System",
    line: "I design the thing before I write it, and the design is usually a constraint.",
    body: "The good decisions on this site are all restrictions. One master image instead of composited rooms. Home Assistant as an engine that the customer never sees. A gate in the tool wrapper instead of a paragraph in the prompt. Constraints are what stop a project from becoming infinite.",
  },
  {
    word: "Ship",
    line: "It goes to a real user, which is frequently a person I live with.",
    body: "Nothing counts until it is running somewhere I cannot quietly patch it. That is a meaningfully different bar from working on my machine, and it is where most of what I have learned came from.",
  },
  {
    word: "Break",
    line: "It fails in a way I did not design for, usually in front of somebody.",
    body: "The lights go out mid-shower. Leave Home fires while I am on the sofa. A force-pushed tag locks a customer hub out of ever receiving another update. This step is not optional and pretending otherwise is how you get a portfolio full of things that were never stressed.",
  },
  {
    word: "Learn",
    line: "I find the actual cause, which is rarely the first plausible one.",
    body: "The most useful skill I have built is refusing an explanation that merely fits. Three IR captures supported a hypothesis that was wrong. It took thirty-six captures off real hardware to find out the power bit was the low bit of a doubled temperature.",
  },
  {
    word: "Fix",
    line: "The fix goes in, and so does the thing that stops the class of bug.",
    body: "A test that fails if a background service is started somewhere production will never reach it. A rule at the top of the repository written in language I would not use about a mistake I had not made. The individual bug is cheap; the class is what costs you.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <Section className="pb-0 md:pb-0">
        <Wrap size="text">
          <Reveal>
            <Kicker>Approach</Kicker>
            <h1 className="display mt-5 text-[2.5rem] md:text-[3.5rem]">
              Pain, system, ship, break, learn, fix.
            </h1>
            <p className="lede mt-6">
              This is not a methodology I adopted. It is what the last thirteen
              months actually looked like, in order, every time.
            </p>
          </Reveal>
        </Wrap>
      </Section>

      {/* the six steps, as a numbered editorial rail */}
      <Section>
        <Wrap size="text">
          <ol className="grid gap-12">
            {STEPS.map((s, i) => (
              <Reveal key={s.word} delay={i * 0.04}>
                <li className="grid gap-4 border-t border-rule-strong pt-7 md:grid-cols-[130px_1fr] md:gap-8">
                  <div>
                    <p className="display text-[1.5rem]">{s.word}</p>
                  </div>
                  <div>
                    <p className="text-[1.0625rem] leading-relaxed text-ink">
                      {s.line}
                    </p>
                    <p className="mt-3 text-[1rem] leading-[1.7] text-muted">
                      {s.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Wrap>
      </Section>

      {/* ───────────────── on AI, at length ───────────────── */}
      <Section band>
        <Wrap size="text">
          <Reveal>
            <H2>Where AI actually sits in this</H2>
            <div className="prose-ed mt-6">
              <p>
                I build with AI assistance, primarily Claude Code, and most of
                the characters in these repositories were typed by a model. I am
                not going to bury that, because anyone who works this way can
                tell within five minutes and because it is not the interesting
                part.
              </p>
              <p>
                Here is the honest division of labour. The model is very good at
                producing a working implementation of a thing I have described
                precisely. It is fast, it knows APIs I do not, and it will write
                the tedious ninety percent without complaint.
              </p>
              <p>
                It is not good at knowing that the thing I described is the
                wrong thing. It cannot tell me that my presence sensor needs to
                be a state machine rather than a boolean, because that only
                becomes obvious when someone you live with is standing in a dark
                shower. It will happily implement the confident, wrong
                hypothesis about the power bit, because the hypothesis fit the
                evidence I gave it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <H3>What I actually do</H3>
                <ul className="mt-4 grid gap-3">
                  {[
                    "Decide what to build, and more often what not to build.",
                    "Choose the architecture, and defend the constraint that makes it work.",
                    "Notice when something is quietly wrong in production.",
                    "Chase a cause past the first explanation that fits.",
                    "Own the release discipline, because that is where other people get hurt.",
                  ].map((t) => (
                    <li
                      key={t}
                      className="border-t border-rule pt-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <H3>What I would not claim</H3>
                <ul className="mt-4 grid gap-3">
                  {[
                    "That I could write a pulse-pair IR decoder from memory on a whiteboard.",
                    "That I have formal computer science training, because I do not.",
                    "That every line in 979 commits has passed under my eyes.",
                    "That Jeff is secure, rather than bounded in the places I have checked.",
                  ].map((t) => (
                    <li
                      key={t}
                      className="border-t border-rule pt-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <Note label="The test I hold myself to">
              If I cannot explain why a piece of my own system is built the way
              it is, then I did not build it, I accepted it. Telling those two
              apart is the entire reason Defensible exists.
            </Note>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── learning method ───────────────── */}
      <Section>
        <Wrap size="text">
          <Reveal>
            <H2>How I close the gaps</H2>
            <div className="prose-ed mt-6">
              <p>
                The failure mode of learning from tutorials is that you learn
                the parts someone else found interesting. The failure mode of
                learning from your own bugs is that you only learn the bugs you
                happened to hit.
              </p>
              <p>
                Defensible is my attempt at the middle. I audit a system I
                already shipped, find where it is weak, name the general property
                that explains the weakness, fix the real code, and then force
                myself to argue for the fix in writing with no multiple choice
                to hide behind.
              </p>
              <p>
                It has already paid for itself once. The trust boundary module
                turned up a live hole in Jeff that I would not have gone looking
                for, because the tool that caused it was tiered as harmless and
                the tiering was reasonable right up until you ask which file it
                is allowed to write to.
              </p>
            </div>

            <Link
              href="/defensible"
              className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-accent"
            >
              The curriculum, in full
              <ArrowRight aria-hidden size={15} weight="bold" />
            </Link>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}
