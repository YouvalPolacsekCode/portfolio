import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Screen, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { ReelDemo } from "@/components/demos/reelix/ReelDemo";
import { bySlug } from "@/lib/work";

const p = bySlug("reelix");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const FLOW: { k: string; d: string }[] = [
  { k: "Import", d: "ffprobe behind a container allow-list. HEIC, EXIF rotation and HDR tone mapping for phone media." },
  { k: "Analyse, locally", d: "Blur, exposure, scenes, silence, loudness, duplicate takes and beats. Free, before any model sees a frame." },
  { k: "Transcribe", d: "whisper.cpp with the ivrit.ai Hebrew model, word timestamps, Metal on Apple Silicon." },
  { k: "Edit", d: "Claude, through 34 editing tools, on the same timeline the user edits by hand." },
  { k: "Render", d: "An ffmpeg filter graph for picture and sound; captions and titles from one React overlay." },
  { k: "Inspect", d: "Preflight on the project, then black frames, silence, loudness and true peak on the rendered file." },
];

const CREDITS: { file: string; author: string; licence: string }[] = [
  { file: "Pour Over", author: "Lev Lazinskiy", licence: "CC BY-SA 4.0" },
  { file: "Servido tradicional de café etíope", author: "ProtoplasmaKid", licence: "CC BY 4.0" },
  { file: "Home-style aubergine, Xinjiang cuisine, Silk Road restaurant, London", author: "Jwslubbock", licence: "CC BY-SA 3.0" },
  { file: "Latte art flower 01", author: "Anna Frodesiak", licence: "CC0" },
  { file: "Milchkochen", author: "Lulumara", licence: "CC0" },
  { file: "Machine à café à l'hôtel de la Cloche; brochettes; Cancoillotte", author: "Benoît Prieur", licence: "CC0" },
];

const SPECS: [string, string][] = [
  ["Native tools", "FFmpeg 9.0.2, built from 6 pinned, hash-checked source archives, and whisper.cpp 1.9.5. Builds refuse binaries that contain a home-directory path."],
  ["Electron hardening", "Sandboxed renderer, IPC sender checks, navigation lock, microphone-only permissions, CSP. Audit fixes include a path-traversal delete and ffmpeg playlist smuggling."],
  ["Project model", "Versioned migrations, atomic saves with a backup, and 60 steps of undo saved with the project."],
  ["Phone app", "An Android PWA with a touch timeline and resumable uploads, driving the same session engine running headless on the owner's Mac."],
  ["Acceptance", "103 of 103 checks: controls 61, Hebrew 9, security 26, lifecycle 7. Plus 26 of 26 UI-drive checks."],
  ["Packaging", "DMGs for arm64 and x64 and a Windows installer, from electron-builder."],
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <Screen
              k="reelix/ui/03-editor"
              ratio="2990/2000"
              alt="Reelix timeline editor: overlay, video, text, caption and music tracks under a 9:16 preview, with the AI chat docked beside it"
              priority
              sizes="(min-width:1024px) 56vw, 100vw"
            />
            <Caption>The editor on a test project: the AI&apos;s cut, open on the same timeline you can edit by hand.</Caption>
          </figure>
        }
      />

      <Chapter
        title="Short video for people who have never edited."
        aside={
          <figure>
            <Screen k="reelix/ui/01-home" ratio="2990/2000" alt="Reelix home screen in Hebrew: a drop zone, a brief box with a microphone, format chips and a create button" sizes="(min-width:1024px) 56vw, 100vw" />
            <Caption>The whole start screen: drop footage, say what you want, pick a format.</Caption>
          </figure>
        }
      >
        <p>
          Small businesses in Israel need vertical video every week, and editors are built for editors. Most AI tools also
          stumble on Hebrew: right-to-left captions, mixed Hebrew and English, speech recognition.
        </p>
        <p>
          Reelix asks for footage and a sentence, typed or spoken, in Hebrew or English. It returns a finished video on a
          real timeline, ready for Reels, TikTok, Shorts or YouTube, in <strong>7 export formats</strong>.
        </p>
      </Chapter>

      {/* Ownership: full-width plate */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="own-h">
        <Wrap>
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <h2 id="own-h" className="t-h2 max-w-[20ch] lg:col-span-5">
              The AI may not touch what you changed.
            </h2>
            <div className="prose-cat lg:col-span-7">
              <p>
                In a test with the real model, &quot;make it all more dynamic&quot; made Claude re-cut clips the user had
                trimmed by hand. Asking it nicely in the prompt was not enough, so the rule moved into code.
              </p>
              <p>
                Every hand edit marks its item <code className="t-spec text-ink">origin: &quot;user&quot;</code>, and the AI&apos;s
                tools refuse those items. To override, a tool call must carry <code className="t-spec text-ink">userAskedQuote</code>:
                the user&apos;s exact words, checked against the message they just sent.
              </p>
            </div>
          </Reveal>
          <figure className="mt-12">
            <Screen
              k="reelix/ui/02-review-chat"
              ratio="2990/2000"
              alt="Hebrew chat beside the 9:16 preview: the user asks to shorten the opening, then to change the music without touching their cuts, and the AI confirms it left the cuts alone"
              sizes="100vw"
            />
            <Caption>
              &quot;The opening is too long, shorten it.&quot; Then: &quot;Change the music, but don&apos;t touch the cuts I made.&quot;
              The reply confirms the user&apos;s cuts were left as they were.
            </Caption>
          </figure>
        </Wrap>
      </section>

      {/* Flow diagram */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="flow-h">
        <Wrap>
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <h2 id="flow-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              Cheap eyes first, the model second.
            </h2>
            <p className="prose-cat lg:col-span-7">
              Most of the looking happens on the machine for free. Contact sheets put 9 to 16 timestamped frames of a clip
              in one image, so Claude can see a clip for the cost of a single picture.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-6">
            {FLOW.map((s, n) => (
              <li key={s.k} className={`relative p-4 md:p-5 ${s.k === "Edit" ? "bg-accent-wash" : "bg-paper"}`}>
                {s.k === "Edit" && <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-accent" />}
                <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</p>
                <p className="t-h3 mt-2">{s.k}</p>
                <p className="mt-3 text-[0.92rem] leading-snug text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-px grid gap-px border border-t-0 border-rule bg-rule md:grid-cols-2">
            <div className="bg-paper p-5">
              <p className="font-[560]">Connection A: your own Claude Code</p>
              <p className="mt-2 text-[0.95rem] text-ink-2">
                Run headless with a strict MCP config. A stdio bridge calls a localhost tool server that holds a random
                token, and only Reelix&apos;s tools are allowed.
              </p>
            </div>
            <div className="bg-paper p-5">
              <p className="font-[560]">Connection B: your own API key</p>
              <p className="mt-2 text-[0.95rem] text-ink-2">
                The official SDK with prompt caching. The key is encrypted with the system keychain. Same tools, same system
                prompt.
              </p>
            </div>
          </div>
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
            <Caption>Eight of the sample reel&apos;s ten shots, and its sound, from the review script.</Caption>
          </figure>
        }
      >
        <p>
          Captions and titles are a React overlay rendered in Chromium. The same component draws the preview and is
          captured frame by frame into ffmpeg for the export, so right-to-left text can&apos;t drift between the two.
          Word order is measured in rendered frames, not assumed.
        </p>
        <p>
          Captions come from word-timed Hebrew speech recognition and follow every re-cut. Music ducks under the voice and
          the mix is normalised for social platforms. Unchanged frames are reused between renders.
        </p>
      </Chapter>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="ship-h">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="ship-h" className="t-h2 max-w-[18ch]">
              Built as if it were already shipping.
            </h2>
            <p className="prose-cat mt-6">
              The audit log lists findings like an Apple Silicon ffmpeg build that was not redistributable and a fake arm64
              ffprobe, each fixed with proof. The GPL source and notices go out with the build.
            </p>
            <figure className="mt-8">
              <Screen k="reelix/ui/05-export" ratio="2990/2000" alt="Export dialog with 9:16, 4:5, 1:1 and 16:9 sizes and a quality choice" sizes="(min-width:1024px) 36vw, 100vw" />
              <Caption>Export: four frame shapes across seven presets.</Caption>
            </figure>
          </Reveal>
          <div className="lg:col-span-7">
            <dl className="grid gap-x-8 sm:grid-cols-2">
              {SPECS.map(([k, v]) => (
                <div key={k} className="border-t border-rule py-4">
                  <dt className="font-[560] text-ink">{k}</dt>
                  <dd className="mt-1.5 text-[0.95rem] leading-snug text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Wrap>
      </section>

      <DemoStage
        title="Before, after, and the report."
        intro={
          <>
            Eleven test clips, a photo and one Hebrew sentence went in. Switch between the raw footage and the reel the AI editor cut
            from it, unattended, and open the QC report measured on the rendered file.
          </>
        }
      >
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

      <section className="border-t border-rule py-16 md:py-20" aria-labelledby="status-h">
        <Wrap className="grid gap-6 lg:grid-cols-12">
          <h2 id="status-h" className="t-h2 lg:col-span-5">
            Status: release candidate, not distributed.
          </h2>
          <div className="prose-cat lg:col-span-7">
            <p>
              A personal project. Version 1.2.0 installers exist, but they are unsigned and not notarised, and the Windows
              build has never run on real Windows. Still blocked from outside: an Apple Developer ID, a Windows code-signing
              certificate, CI on GitHub, and Anthropic&apos;s written confirmation for the &quot;Claude Code on this
              computer&quot; connection, which has not been given.
            </p>
          </div>
        </Wrap>
      </section>

      <Proof
        p={p}
        note="Tool count from src/main/tools.ts; acceptance results from docs/STATUS.md; formats from src/shared/presets.ts; durations by ffprobe (176.6 s of raw clips to a 25.03 s reel)."
      />
    </CaseRoot>
  );
}
