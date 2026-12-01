import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, PlateMorph, Skim, Claim2, Note, Decision, Evidence, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Shot } from "@/components/media/Media";
import { KineticDemo } from "@/components/demos/kinetic/KineticDemo";
import { Specimen } from "@/components/demos/kinetic/Specimen";
import { ALL_TITLES } from "@/components/demos/kinetic/sheet";
import { bySlug } from "@/lib/work";
import { Director } from "./figures";

const p = bySlug("kinetic");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

/** Doctrine, keys, Hebrew A/B: the director chapter already says what the validator proves. */
const proof = [p.evidence[1], p.evidence[2], p.evidence[3]];

const SURFACES = [
  { name: "Jeff's brain", k: "kinetic/desktop-brain-boom", alt: "Three things, circled by hand on yellow, and the supplier call at 14:00" },
  { name: "Ziggy Expert", k: "kinetic/desktop-expert-comic", alt: "Yes, in comic lettering, then Everything runs in the house, underlined" },
  { name: "Oracle", k: "kinetic/desktop-oracle-serif", alt: "Sunlight scatters off the air, set in a serif, the last line underlined" },
];

const head = "font-guest max-w-[20ch] text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] font-[700] tracking-[-0.03em]";

function Mark({ className = "bg-accent outline outline-1 outline-ink" }: { className?: string }) {
  return <span aria-hidden className={`mb-3 block size-2 md:mb-4 ${className}`} />;
}

function Grammar() {
  return (
    <>
      <p className="t-label text-ink-3">The 21 in the grammar</p>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {ALL_TITLES.map((t) => (
          <li key={t.title} className={t.never ? "text-ink-3 line-through decoration-2" : "text-ink"}>
            {t.title}
            {t.never && <span className="t-label ms-1.5 no-underline">never</span>}
          </li>
        ))}
      </ul>
    </>
  );
}

function Section({ id, title, note, children, className = "" }: { id: string; title: ReactNode; note: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-8 md:py-24 ${className}`}>
      <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Mark />
          <Claim2 id={id} className={head}>
            {title}
          </Claim2>
          {note}
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">{children}</div>
      </Wrap>
    </section>
  );
}

export default function Page() {
  return (
    <World p={p} ledger="Live with three brains. Still open: no cost cap on the oracle, phone voice sync unconfirmed.">
      {/* Hero: a specimen sheet of signatures */}
      <header className="pt-8 pb-8 md:pt-14 md:pb-24">
        <Wrap>
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <Lockup p={p} className="lg:col-span-6 [&_h1]:font-[800] [&_h1]:tracking-[-0.045em]" />
            <Claim p={p} className="lg:col-span-6 lg:col-start-7" />
          </div>
          <PlateMorph p={p} className="mt-7 md:mt-14">
            <Specimen />
          </PlateMorph>
        </Wrap>
      </header>

      <Skim p={p} />

      <Stage title="Ask it something.">
        <KineticDemo />
      </Stage>

      <Section
        id="ch-director"
        className="bg-plate"
        title="It styles the words. It never changes them."
        note={
          <Note title="How the director works">
            <Grammar />
            <Decision
              decision="The validator repairs the plan so no word is ever lost."
              alternatives="Trust the model's plan as given."
              why="Unknown verbs fall back to a fade, words no beat enters get a fade appended, and completeness ignores case, punctuation and vowel points."
              tradeoff="A model plan can be refused; the heuristic plays instead."
              source="web/src/kinetic/grammar/validate.ts, validate.test.ts"
            />
            <Decision
              decision="One written doctrine, and taste vetoes in code."
              alternatives="Let the model art-direct freely; keep verdicts in a document."
              why="Three sizes, one accent, one earned moment, at most one signature per answer. Word sphere and Magnifying glass are refused even when proposed."
              tradeoff="Less variety per answer; a vetoed hand needs a code change."
              source="docs/2026-09-05-kinetic-design-doctrine.md · director/signatures.ts"
            />
            <Decision
              decision="Challenge: an answer rendered twice."
              alternatives="Strip any narration that matches a phrase list."
              why="A pattern matched רגע inside ברגע. Now a leading round is dropped only if it is 40 words or fewer and matches whole phrases."
              tradeoff="Some narration can survive. Better than losing a real answer."
              source="docs/handover-2026-09-05-kinetic.md"
            />
            <Decision
              decision="Its own repo, with brain keys kept on the relay."
              alternatives="Keep it inside Jeff's web app."
              why="One surface already ran three brains; each now installs as its own app, and anyone can paste a chat endpoint."
              tradeoff="One more app to deploy. On phones, filters and backdrop blur are off so the board does not freeze."
              source="docs/2026-09-05-kinetic-project-design.md · commits f29544c, 17ea747"
            />
          </Note>
        }
      >
        <Director />
      </Section>

      {/* Wide screens only: phones already meet all three brains in the demo. */}
      <section aria-labelledby="ch-brains" className="hidden border-t border-rule py-24 md:block">
        <Wrap>
          <Mark />
          <Claim2 id="ch-brains" className={head}>
            Any brain plugs in with a key.
          </Claim2>
          <ul className="mt-12 grid grid-cols-3 gap-5">
            {SURFACES.map((x) => (
              <li key={x.name}>
                <div className="overflow-hidden border border-ink">
                  <Shot k={x.k} alt={x.alt} sizes="33vw" />
                </div>
                <p className="font-guest mt-3 text-[1.3rem] font-[700]">{x.name}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section aria-labelledby="ch-hebrew" className="border-t border-rule bg-ink py-8 text-paper md:py-24">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Mark className="bg-accent" />
            <h2 id="ch-hebrew" className={head}>
              Hebrew and English are equals, down to the voice.
            </h2>
            <details className="group mt-6 border-t border-paper/25">
              <summary className="t-label flex cursor-pointer list-none items-center gap-2 py-3 text-paper/80 hover:text-paper [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="inline-block transition-transform group-open:rotate-90">
                  ▸
                </span>
                How it reads
              </summary>
              <div className="grid gap-4 pb-6 text-[0.98rem] text-paper/80">
                <p>Hebrew mirrors the page, takes emphasis by weight, never by spacing, and is spoken without vowel points.</p>
                <p>
                  Pointed, <span lang="he" dir="rtl" className="font-he">מִכָּל</span>: the voice took the vowels but not the dagesh, and read mi-kal.
                  Unpointed, <span lang="he" dir="rtl" className="font-he">מכל</span>, became the default after an A/B toggle; words it still misreads are
                  fixed by a per-word dictionary.
                </p>
              </div>
            </details>
          </div>
          <p lang="he" dir="rtl" className="font-he text-[clamp(4.5rem,11vw,9rem)] leading-none lg:col-span-6 lg:col-start-7 lg:self-center">
            יום <span className="font-[700] text-accent">שקט</span>.
          </p>
        </Wrap>
      </section>

      <Evidence p={p} items={proof} />
    </World>
  );
}
