import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Screen, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { ReelDemo } from "@/components/demos/reelix/ReelDemo";
import { bySlug } from "@/lib/work";

const p = bySlug("reelix");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const UI = "3200/2000";

const FLOW: { k: string; d: string }[] = [
  { k: "Import", d: "Phone media, HEIC, HDR." },
  { k: "Analyse", d: "Blur, exposure, silence, beats. Locally, free." },
  { k: "Transcribe", d: "whisper.cpp with a Hebrew model." },
  { k: "Edit", d: "Claude, through 34 editing tools." },
  { k: "Render", d: "One ffmpeg graph, one caption overlay." },
  { k: "Inspect", d: "Loudness, peaks and black frames, on the file." },
];

const SHIP: string[] = [
  "FFmpeg built from 6 pinned, hash-checked sources.",
  "Sandboxed renderer, locked navigation, IPC sender checks.",
  "103 of 103 acceptance checks, 26 of 26 UI-drive checks.",
];

const CREDITS: { file: string; author: string; licence: string }[] = [
  { file: "Pour Over", author: "Lev Lazinskiy", licence: "CC BY-SA 4.0" },
  { file: "Servido tradicional de café etíope", author: "ProtoplasmaKid", licence: "CC BY 4.0" },
  { file: "Home-style aubergine, Xinjiang cuisine, Silk Road restaurant, London", author: "Jwslubbock", licence: "CC BY-SA 3.0" },
  { file: "Latte art flower 01", author: "Anna Frodesiak", licence: "CC0" },
  { file: "Milchkochen", author: "Lulumara", licence: "CC0" },
  { file: "Machine à café à l'hôtel de la Cloche; brochettes; Cancoillotte", author: "Benoît Prieur", licence: "CC0" },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <Screen
              k="reelix/ui-en/03-editor"
              ratio={UI}
              alt="Reelix timeline editor: overlay, video, text, caption and music tracks under a 9:16 preview, with the AI chat docked beside it"
              priority
              sizes="(min-width:1024px) 56vw, 100vw"
            />
            <Caption>The AI&apos;s cut, on a timeline you can also edit by hand.</Caption>
          </figure>
        }
      />

      <Chapter
        title="Short video for people who have never edited."
        aside={
          <figure>
            <Screen k="reelix/ui-en/01-home" ratio={UI} alt="Reelix start screen: a drop zone, a brief box with a Speak button, format chips and a Create video button" sizes="(min-width:1024px) 56vw, 100vw" />
            <Caption>Drop footage, say what you want, pick a format.</Caption>
          </figure>
        }
      >
        <p>
          Small businesses need vertical video every week. Editors are built for editors, and most AI tools stumble on
          Hebrew captions and speech.
        </p>
        <p>
          Reelix takes footage and one sentence, typed or spoken, in Hebrew or English, and returns a finished video in{" "}
          <strong>7 export formats</strong>.
        </p>
      </Chapter>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="own-h">
        <Wrap>
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <h2 id="own-h" className="t-h2 max-w-[20ch] lg:col-span-5">
              The AI may not touch what you changed.
            </h2>
            <div className="lg:col-span-7">
              <p className="prose-cat">
                Asked to &quot;make it more dynamic&quot;, the model re-cut clips the user had trimmed by hand. So the rule
                moved into code: hand edits are marked, and the AI&apos;s tools refuse them unless the user explicitly asks.
              </p>
              <blockquote className="mt-8 border-s-[3px] border-accent bg-accent-wash px-4 py-3">
                <p className="text-ink">&quot;I swapped the music for a faster, more energetic electronic track. I didn&apos;t touch any of your cuts.&quot;</p>
                <footer className="mt-1 text-[0.9rem] text-ink-3">The AI editor, after a music change.</footer>
              </blockquote>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="flow-h">
        <Wrap>
          <Reveal>
            <h2 id="flow-h" className="t-h2 max-w-[24ch]">
              Cheap eyes first, the model second.
            </h2>
          </Reveal>
          <ol className="mt-10 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-6">
            {FLOW.map((s, n) => (
              <li key={s.k} className={`relative p-4 md:p-5 ${s.k === "Edit" ? "bg-accent-wash" : "bg-paper"}`}>
                {s.k === "Edit" && <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-accent" />}
                <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</p>
                <p className="t-h3 mt-2">{s.k}</p>
                <p className="mt-2 text-[0.92rem] leading-snug text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <Chapter
        title="What you preview is what you export."
        aside={
          <figure>
            <div className="frame overflow-hidden">
              <Shot k="reelix/cafe-reel-shots" alt="Contact sheet of the first eight shots in the sample reel, each with its Hebrew caption" sizes="(min-width:1024px) 56vw, 100vw" className="aspect-[1644/362]" position="top" />
            </div>
            <div className="frame mt-px overflow-hidden">
              <Shot k="reelix/cafe-reel-wave" alt="Waveform of the reel's sound: music ducked under the narration, level throughout" sizes="(min-width:1024px) 56vw, 100vw" />
            </div>
            <Caption>Shots and sound of the sample reel.</Caption>
          </figure>
        }
      >
        <p>
          One React overlay draws captions in the preview and in the export, so right-to-left text can&apos;t drift
          between them. Captions follow every re-cut, and music ducks under the voice.
        </p>
      </Chapter>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="ship-h">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="ship-h" className="t-h2 max-w-[18ch]">
              Built as if it were already shipping.
            </h2>
            <ul className="mt-6 border-t border-rule">
              {SHIP.map((s) => (
                <li key={s} className="border-b border-rule py-3 text-ink-2">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <figure className="lg:col-span-7">
            <Screen k="reelix/ui-en/05-export" ratio={UI} alt="Export dialog with vertical, 4:5, square and 16:9 sizes and a quality choice" sizes="(min-width:1024px) 56vw, 100vw" />
            <Caption>Export: pick several sizes at once.</Caption>
          </figure>
        </Wrap>
      </section>

      <DemoStage title="Before and after." intro={<>Eleven test clips, a photo and one sentence went in. This came out, unattended.</>}>
        <ReelDemo />
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="t-h3">Footage credits</h3>
            <p className="mt-2 text-[0.92rem] text-ink-2">
              All clips are from Wikimedia Commons. The clips derived from CC BY-SA works, including the reel and the
              before-and-after recording, carry the same CC BY-SA licence. The narration is a test narration track. The
              ZIGGY mark is the developer&apos;s own venture.
            </p>
          </div>
          <ul className="md:col-span-8">
            {CREDITS.map((c) => (
              <li key={c.file} className="grid gap-1 border-t border-rule py-2.5 text-[0.92rem] sm:grid-cols-[1fr_11rem_7rem] sm:gap-4">
                <span className="text-ink">{c.file}</span>
                <span className="text-ink-2">{c.author}</span>
                <span className="t-spec text-ink-3">{c.licence}</span>
              </li>
            ))}
          </ul>
        </div>
      </DemoStage>

      <Proof
        p={p}
        note="Tool count from src/main/tools.ts; acceptance results from docs/STATUS.md; formats from src/shared/presets.ts; durations by ffprobe (176.6 s of raw clips to a 25.03 s reel)."
      />
    </CaseRoot>
  );
}
