import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, PlateMorph, Skim, Claim2, Note, Decision, Evidence, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Phone, Shot } from "@/components/media/Media";
import { KineticDemo } from "@/components/demos/kinetic/KineticDemo";
import { Specimen } from "@/components/demos/kinetic/Specimen";
import { ALL_TITLES } from "@/components/demos/kinetic/sheet";
import { bySlug } from "@/lib/work";
import { Director } from "./figures";

const p = bySlug("kinetic");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Head({ n, id, children }: { n: number; id: string; children: ReactNode }) {
  return (
    <>
      <p className="t-label flex items-center gap-2 text-ink-3">
        <span aria-hidden className="inline-block size-2 bg-accent outline outline-1 outline-ink" />
        Chapter {n}
      </p>
      <Claim2 className="font-guest mt-4 max-w-[20ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-[0.98] font-[700] tracking-[-0.03em]">
        <span id={id}>{children}</span>
      </Claim2>
    </>
  );
}

function Para({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-[52ch] text-[1.125rem] leading-[1.6] text-ink-2 ${className}`}>{children}</p>;
}

/** A capture with its signature named, specimen style. */
function Still({ k, n, name, alt, className = "", sizes }: { k: string; n: string; name: string; alt: string; className?: string; sizes: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden border border-ink">
        <Shot k={k} alt={alt} sizes={sizes} />
      </div>
      <figcaption className="mt-2 flex items-baseline gap-2">
        <span className="t-label num text-ink-3">{n}</span>
        <span className="text-[0.92rem] text-ink">{name}</span>
      </figcaption>
    </figure>
  );
}

const SURFACES = [
  { name: "Jeff's brain", line: "My assistant's memory, answering what needs me today.", k: "kinetic/desktop-brain-boom", alt: "Three things, circled by hand on yellow, and the supplier call at 14:00" },
  { name: "Ziggy Expert", line: "Knows the whole business: the kit, the setup, the edge cases.", k: "kinetic/desktop-expert-comic", alt: "Yes, in comic lettering, then Everything runs in the house, underlined" },
  { name: "Oracle", line: "A general model with the web. Ask it anything.", k: "kinetic/desktop-oracle-serif", alt: "Sunlight scatters off the air, set in a serif, the last line underlined" },
];

export default function Page() {
  return (
    <World
      p={p}
      ledger="Live, with three brains connected. Still open: the oracle has no rate limit or cost cap yet, and voice sync is unconfirmed on real phones."
    >
      {/* Hero: a specimen sheet of signatures */}
      <header className="pt-10 pb-16 md:pt-14 md:pb-24">
        <Wrap>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Lockup p={p} className="lg:col-span-6 [&_h1]:font-[800] [&_h1]:tracking-[-0.045em]" />
            <Claim p={p} className="lg:col-span-6 lg:col-start-7" />
          </div>
          <PlateMorph p={p} className="mt-10 md:mt-14">
            <Specimen />
          </PlateMorph>
          <p className="t-spec mt-3 text-ink-3">
            Fig. 0 · Hover a hand to replay it, choose one to set it large. Redrawn from the product&apos;s signatures.
          </p>
        </Wrap>
      </header>

      <Skim p={p} />

      <section aria-labelledby="ch-range" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Head n={1} id="ch-range">
                Every answer gets its own hand, and only when the words earn it.
              </Head>
            </div>
            <Para className="lg:col-span-4 lg:col-start-9 lg:self-end">
              The grammar holds 21 signatures. The director picks at most one per answer, from the shape of the words: a time gets a board, a shout
              gets a comic panel.
            </Para>
          </div>
          <div className="mt-12 grid gap-x-5 gap-y-8 md:grid-cols-12">
            <Still
              k="kinetic/desktop-splitflap"
              n="A"
              name="Split-flap board"
              alt="A station board of flipping tiles: doors open at 08:30, the time circled"
              className="md:col-span-8"
              sizes="(min-width:768px) 66vw, 100vw"
            />
            <Still
              k="kinetic/desktop-typewriter-warn"
              n="B"
              name="Warn mood: typewriter, a screen-sized figure"
              alt="A yellow warning stage: No, circled, and 06:12 set huge"
              className="md:col-span-4 md:mt-24"
              sizes="(min-width:768px) 33vw, 100vw"
            />
            <Still
              k="kinetic/desktop-ransom-comic"
              n="C"
              name="Magazine letters, then a comic panel"
              alt="The house flat white in cut-out magazine letters, then the cardamom bun in comic lettering"
              className="md:col-span-5"
              sizes="(min-width:768px) 42vw, 100vw"
            />
            <Still
              k="kinetic/desktop-matrix"
              n="D"
              name="Matrix rain"
              alt="About 90 minutes for the main halls, resolved out of falling glyphs"
              className="md:col-span-4 md:mt-12"
              sizes="(min-width:768px) 33vw, 100vw"
            />
            <Still
              k="kinetic/desktop-night-bam"
              n="E"
              name="Calm night, then a comic hand"
              alt="Not on this one, in serif on navy, then animals stay ashore in comic lettering"
              className="md:col-span-3 md:mt-28"
              sizes="(min-width:768px) 25vw, 100vw"
            />
          </div>
          <div className="mt-12 border-t border-ink pt-4">
            <p className="t-label text-ink-3">The 21 in the grammar</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.95rem]">
              {ALL_TITLES.map((t) => (
                <li key={t.title} className={t.never ? "text-ink-3 line-through decoration-2" : "text-ink"}>
                  {t.title}
                  {t.never && <span className="t-label ms-1.5 no-underline">never</span>}
                </li>
              ))}
            </ul>
          </div>
          <Note title="Design note" minutes={2}>
            <Decision
              decision="A written doctrine governs both the code and the model's brief."
              alternatives="Let the model art-direct freely, or pick a random effect per answer."
              why="One thesis, three sizes, one accent on one thing, one earned moment, and a restraint check that rejects amateur tells."
              tradeoff="Less variety per answer by design: at most one signature each. The variety lives across answers."
              source="docs/2026-09-05-kinetic-design-doctrine.md"
            />
            <Decision
              decision="Taste vetoes are code, not notes."
              alternatives="Keep reviewed verdicts in a document the model may or may not follow."
              why="The owner reviewed the signatures one by one. Word sphere and Magnifying glass were marked never, and they are refused even when the model proposes them."
              tradeoff="A vetoed hand can't come back without a code change."
              source="web/src/kinetic/director/signatures.ts (NEVER); director/llm.ts"
            />
          </Note>
        </Wrap>
      </section>

      <section aria-labelledby="ch-director" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <Head n={2} id="ch-director">
            The director decides how words behave, never what they say.
          </Head>
          <Para className="mt-8">
            The brain writes the answer first. A model, or a fast heuristic, turns it into a typographic plan, and a validator checks the plan word
            by word before anything plays.
          </Para>
          <div className="mt-12">
            <Director />
          </div>
          <Note minutes={2}>
            <Decision
              decision="The validator repairs the plan so no word is ever lost."
              alternatives="Trust the model's plan as given."
              why="An answer surface that drops words is wrong, however pretty it is. Unknown verbs fall back to a fade, words no beat enters get a fade appended, and completeness is checked ignoring case, punctuation and vowel points."
              tradeoff="A model plan can be refused, and then the heuristic plays instead."
              source="web/src/kinetic/grammar/validate.ts, validate.test.ts"
            />
            <Decision
              decision="Challenge: an answer rendered twice."
              alternatives="Strip any narration that matches a phrase list."
              why="A narration pattern matched רגע inside ברגע. Now a leading round is dropped only if it is 40 words or fewer and matches whole narration phrases, on both server and client."
              tradeoff="Some narration can survive and play. That is better than losing a real answer."
              source="docs/handover-2026-09-05-kinetic.md"
            />
          </Note>
        </Wrap>
      </section>

      <section aria-labelledby="ch-brains" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Head n={3} id="ch-brains">
                Any brain plugs in with a key.
              </Head>
            </div>
            <Para className="lg:col-span-5 lg:col-start-8 lg:self-end">
              Each brain is a source with its own link, and installs as its own app. Anyone else can paste a chat endpoint.
            </Para>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-5 lg:col-span-9">
              {SURFACES.map((s) => (
                <li key={s.name}>
                  <div className="overflow-hidden border border-ink">
                    <Shot k={s.k} alt={s.alt} sizes="(min-width:1024px) 24vw, (min-width:640px) 33vw, 100vw" />
                  </div>
                  <h3 className="font-guest mt-4 text-[1.4rem] leading-tight font-[700]">{s.name}</h3>
                  <p className="mt-1 text-ink-2">{s.line}</p>
                </li>
              ))}
            </ul>
            <figure className="lg:col-span-3">
              <Phone
                video="kinetic/mobile-signatures"
                alt="On a phone: a comic panel, magazine letters, then matrix rain"
                sizes="(min-width:1024px) 20vw, 60vw"
                className="max-w-[240px]"
              />
              <figcaption className="t-spec mt-3 text-center text-ink-3">On the phone, as it is spoken.</figcaption>
            </figure>
          </div>
          <Note minutes={2}>
            <Decision
              decision="Its own repo and one deployable, with brain keys kept on the server."
              alternatives="Keep it inside Jeff's web app."
              why="The surface was already one thing running three brains; this made it a product. The relay holds the real keys."
              tradeoff="One more app to deploy, and Jeff had to accept a relay key beside its session login."
              source="docs/2026-09-05-kinetic-project-design.md"
            />
            <Decision
              decision="Challenge: the phone board froze."
              alternatives="Ship the desktop effects as they were."
              why="Filters are off on phones, there is no backdrop blur on touch, and fonts are warmed and cached before the first answer."
              tradeoff="Phones get a plainer frame of some signatures."
              source="commits f29544c, 17ea747"
            />
          </Note>
        </Wrap>
      </section>

      <section aria-labelledby="ch-hebrew" className="border-t border-rule bg-ink py-16 text-paper md:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-label flex items-center gap-2 text-paper/70">
              <span aria-hidden className="inline-block size-2 bg-accent" />
              Chapter 4
            </p>
            <h2 className="font-guest mt-4 max-w-[18ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-[0.98] font-[700] tracking-[-0.03em]">
              <span id="ch-hebrew">Hebrew and English are equals, down to the voice.</span>
            </h2>
            <p className="mt-8 max-w-[46ch] text-[1.125rem] leading-[1.6] text-paper/80">
              Hebrew mirrors the page, takes emphasis by weight, never by spacing, and is spoken without vowel points.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p lang="he" dir="rtl" className="font-he text-[clamp(4rem,11vw,9rem)] leading-none">
              יום <span className="font-[700] text-accent">שקט</span>.
            </p>
            <dl className="mt-12 grid gap-px bg-paper/20 sm:grid-cols-2">
              <div className="bg-ink py-4 sm:pe-6">
                <dt className="t-label text-paper/60">Pointed</dt>
                <dd lang="he" dir="rtl" className="font-he mt-2 text-start text-[2.4rem] leading-none">
                  מִכָּל
                </dd>
                <dd className="mt-3 text-[0.95rem] text-paper/80">The voice took the vowels but not the dagesh, and read mi-kal.</dd>
              </div>
              <div className="bg-ink py-4 sm:ps-6">
                <dt className="t-label text-accent">Unpointed, the default</dt>
                <dd lang="he" dir="rtl" className="font-he mt-2 text-start text-[2.4rem] leading-none">
                  מכל
                </dd>
                <dd className="mt-3 text-[0.95rem] text-paper/80">Chosen with an A/B toggle. Words it still misreads are fixed by a per-word dictionary.</dd>
              </div>
            </dl>
          </div>
        </Wrap>
      </section>

      <Stage title="Ask it something." intro={<>Pick a question. Then have the same answer directed again, in another hand.</>}>
        <KineticDemo />
      </Stage>

      <Evidence p={p} />
    </World>
  );
}
