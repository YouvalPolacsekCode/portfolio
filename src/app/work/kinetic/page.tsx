import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CaseRoot, CaseHeader, DemoStage, Proof } from "@/components/case/Case";
import { Wrap } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Phone, Screen, Shot } from "@/components/media/Media";
import { KineticDemo } from "@/components/demos/kinetic/KineticDemo";
import { bySlug } from "@/lib/work";

const p = bySlug("kinetic");
export const metadata: Metadata = {
  title: p.name,
  description: p.line,
  alternates: { canonical: "./" },
};

function Head({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12">
      <h2 id={id} className="t-h2 max-w-[18ch] lg:col-span-5">
        {title}
      </h2>
      {children && (
        <div className="prose-cat lg:col-span-6 lg:col-start-7">{children}</div>
      )}
    </Reveal>
  );
}

/** One still in the range: the capture and the signature's name. */
function Still({
  k,
  name,
  alt,
  className = "",
  sizes,
  crop,
}: {
  k: string;
  name: string;
  alt: string;
  className?: string;
  sizes: string;
  crop?: string;
}) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden border border-rule ${crop ?? ""}`}>
        <Shot
          k={k}
          alt={alt}
          sizes={sizes}
          className={crop ? "h-full" : ""}
          position={crop ? "50% 72%" : undefined}
        />
      </div>
      <figcaption className="mt-2.5 text-[0.9rem] text-ink-2">
        {name}
      </figcaption>
    </figure>
  );
}

const RANGE = [
  {
    k: "kinetic/desktop-ransom-comic",
    name: "Magazine letters, then a comic panel",
    alt: "The house flat white in cut-out magazine letters, circled, then the cardamom bun in red comic lettering",
    span: "md:col-span-7",
  },
  {
    k: "kinetic/desktop-typewriter-warn",
    name: "Warn: typewriter, a figure the size of the screen",
    alt: "A yellow warning stage: No, circled, and 06:12 set huge",
    span: "md:col-span-5",
  },
  {
    k: "kinetic/desktop-matrix",
    name: "Matrix rain",
    alt: "About 90 minutes for the main halls, resolved out of green falling glyphs, 90 circled",
    span: "md:col-span-4",
  },
  {
    k: "kinetic/desktop-arc",
    name: "Odometer: the figure rolls in",
    alt: "About 90 minutes for the main halls on sand, 90 circled, the next line on an arch",
    span: "md:col-span-4",
  },
  {
    k: "kinetic/desktop-night-bam",
    name: "Calm night, then a comic hand",
    alt: "Not on this one, in serif on navy, then animals stay ashore in comic lettering with a BAM badge",
    span: "md:col-span-4",
  },
];

const SURFACES = [
  {
    name: "Jeff's brain",
    line: "My assistant's memory, answering what needs me today.",
    k: "kinetic/desktop-brain-boom",
    alt: "Three things, circled by hand on yellow, and the supplier call at 14:00",
    icon: <IconJ />,
  },
  {
    name: "Ziggy Expert",
    line: "Knows the whole business: the kit, the setup, the edge cases.",
    k: "kinetic/desktop-expert-comic",
    alt: "Yes, in comic lettering, then Everything runs in the house, underlined",
    icon: <IconZ />,
  },
  {
    name: "Oracle",
    line: "A general model with the web. Ask it anything.",
    k: "kinetic/desktop-oracle-serif",
    alt: "Sunlight scatters off the air, set in a serif, the last line underlined",
    icon: <IconO />,
  },
];

const PHONES = [
  {
    k: "kinetic/mobile-splitflap",
    alt: "A split-flap board on a phone: doors open at 08:30",
  },
  {
    k: "kinetic/mobile-ransom-comic",
    alt: "Magazine letters and comic lettering on a phone",
  },
  {
    k: "kinetic/mobile-matrix",
    alt: "Matrix rain on a phone: about 90 minutes",
  },
];

const HOW = [
  {
    n: "01",
    t: "The director",
    d: "A model, or a fast heuristic, reads the answer for its point and art-directs it: one lead, one mark, one signature it has earned.",
  },
  {
    n: "02",
    t: "The engine",
    d: "Turns that plan into type on the page: grammar, layout, motion. Hebrew and English are equals; the page mirrors for Hebrew.",
  },
  {
    n: "03",
    t: "The voice",
    d: "Cartesia speaks the answer and returns when each word is said, so each word lands as you hear it.",
  },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <Screen
            video="kinetic/desktop-signatures"
            alt="Four answers in four styles: magazine letters into a comic panel, a split-flap board, matrix rain, and a yellow warning"
          />
        }
      />

      <section
        className="border-t border-rule py-16 md:py-24"
        aria-labelledby="range-h"
      >
        <Wrap>
          <Head id="range-h" title="Every answer gets its own hand.">
            <p>
              Its grammar holds 21 signatures, from split-flap boards to cut-out
              letters. The director picks at most one per answer, never the same
              twice in a row, and only when the words earn it.
            </p>
          </Head>
          <div className="mt-12 grid gap-x-5 gap-y-8 md:grid-cols-12">
            <Still
              k="kinetic/desktop-splitflap"
              name="Split-flap board"
              alt="A station board of flipping tiles: doors open at 08:30, the time circled in gold"
              className="md:col-span-12"
              crop="aspect-[16/8] md:aspect-[16/6]"
              sizes="(min-width:1440px) 1312px, 100vw"
            />
            {RANGE.map((s) => (
              <Still
                key={s.k}
                k={s.k}
                name={s.name}
                alt={s.alt}
                className={s.span}
                sizes="(min-width:768px) 50vw, 100vw"
              />
            ))}
          </div>
        </Wrap>
      </section>

      <section
        className="border-t border-rule bg-plate py-16 md:py-24"
        aria-labelledby="surf-h"
      >
        <Wrap>
          <Head id="surf-h" title="Any brain plugs in with a key.">
            <p>
              A source opens at its own link,{" "}
              <code className="t-spec text-ink">/s/&lt;id&gt;#k=</code>, and
              installs as its own app with its own icon. Three are live.
            </p>
          </Head>
          <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-5">
            {SURFACES.map((s, k) => (
              <Reveal as="li" key={s.name} delay={k * 0.06}>
                <div className="overflow-hidden border border-rule">
                  <Shot
                    k={s.k}
                    alt={s.alt}
                    sizes="(min-width:768px) 33vw, 100vw"
                  />
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 text-ink">{s.icon}</span>
                  <div>
                    <h3 className="t-h3">{s.name}</h3>
                    <p className="mt-1 text-ink-2">{s.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Wrap>
      </section>

      <section
        className="border-t border-rule py-16 md:py-24"
        aria-labelledby="phone-h"
      >
        <Wrap className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="phone-h" className="t-h2 max-w-[14ch]">
              Made for the phone in your hand.
            </h2>
            <p className="prose-cat mt-6">
              Meant for guides on a walk and businesses at the counter: ask, and
              the answer plays as it is spoken.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
            <Phone
              video="kinetic/mobile-signatures"
              alt="On a phone: a comic panel, magazine letters, then matrix rain"
              sizes="(min-width:1024px) 16vw, 45vw"
            />
            {PHONES.map((ph, k) => (
              <Phone
                key={ph.k}
                k={ph.k}
                alt={ph.alt}
                sizes="(min-width:1024px) 16vw, 45vw"
                className={k % 2 === 0 ? "sm:mt-10" : ""}
              />
            ))}
          </div>
        </Wrap>
      </section>

      <section
        className="border-t border-rule py-16 md:py-24"
        aria-labelledby="how-h"
      >
        <Wrap>
          <Reveal>
            <h2 id="how-h" className="t-h2">
              How an answer is set.
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-px border border-rule bg-rule md:grid-cols-3">
            {HOW.map((h) => (
              <li key={h.n} className="bg-paper p-6 md:p-8">
                <span className="num text-[2.4rem] leading-none font-[520] tracking-[-0.03em] text-accent">
                  {h.n}
                </span>
                <h3 className="t-h3 mt-6">{h.t}</h3>
                <p className="mt-2 text-ink-2">{h.d}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <DemoStage
        title="Ask it something."
        intro={<>Pick a question. Then have the same answer directed again.</>}
      >
        <KineticDemo />
      </DemoStage>

      <Proof
        p={p}
        note="Counts from the repository: lines of web/src and api/kinetic, test cases, and git rev-list. 33 commits between 4 and 6 September."
      />
    </CaseRoot>
  );
}

/* The three sources' marks, redrawn in the page's ink and accent. */
function IconO() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      <circle
        cx="14"
        cy="14"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle cx="14" cy="14" r="3" fill="var(--accent)" />
    </svg>
  );
}
function IconZ() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      <path
        d="M 6 7 H 22 L 6 21 H 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path d="M 6 7 H 22" fill="none" stroke="var(--accent)" strokeWidth="3" />
    </svg>
  );
}
function IconJ() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      <path
        d="M 12 6 H 21"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
      />
      <path
        d="M 17 6 V 17 A 4.5 4.5 0 0 1 8 17 V 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
