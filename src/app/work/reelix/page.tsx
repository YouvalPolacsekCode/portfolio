import type { Metadata } from "next";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Screen, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Scrubber } from "@/components/demos/reelix/Scrubber";
import { Ownership } from "@/components/demos/reelix/Ownership";
import { Bidi } from "@/components/demos/reelix/Bidi";
import { ReelDemo } from "@/components/demos/reelix/ReelDemo";
import { REVIEW } from "@/components/demos/reelix/review";
import { bySlug } from "@/lib/work";

const p = bySlug("reelix");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const UI = "3200/2000";

const FLOW: { k: string; d: string; model?: boolean }[] = [
  { k: "Import", d: "Phone media, HEIC, HDR." },
  { k: "Analyse", d: "Blur, exposure, silence, beats. Local and free." },
  { k: "Transcribe", d: "whisper.cpp with a Hebrew model." },
  { k: "Edit", d: "Claude, through 34 editing tools.", model: true },
  { k: "Render", d: "One ffmpeg graph, one caption overlay." },
  { k: "Inspect", d: "Loudness, peaks and black frames, on the file." },
];

const QC: [string, string][] = [
  ["Shots", `${REVIEW.pacing.shots}, avg ${REVIEW.pacing.avgShot} s`],
  ["Loudness", `${REVIEW.sound.integratedLufs} LUFS`],
  ["True peak", `${REVIEW.sound.truePeakDbfs} dBFS`],
  ["Captions", `max ${REVIEW.captions.maxCharsPerSec} chars/s`],
  ["Findings", String(REVIEW.findings.length)],
];

const SHIP: string[] = [
  "FFmpeg and whisper.cpp built from pinned, hash-checked sources.",
  "A build fails if any binary contains a home-folder path.",
  "Sandboxed renderer, locked navigation, checked IPC senders, microphone-only permissions.",
];

const FIXES: [string, string][] = [
  ["A 150-cut export crashed: one multi-threaded decoder per clip.", "Single-threaded decode for long timelines, a hard limit at 220 pieces."],
  ["Ducking pulled music 20 dB down, then pumped.", "Retuned to a measured dip of about 8.6 dB."],
  ["A disguised playlist named .mp4 could make ffmpeg read other files.", "A container allow-list and file-only protocols."],
  ["An unchecked project id could delete outside the data folder.", "Ids validated everywhere."],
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
    <World
      p={p}
      ledger={<>Version 1.2.0, built and tested on macOS. The Windows build has not yet run on a real Windows machine.</>}
    >
      {/* Hero: the editor itself. Bin, program monitor, inspector, timeline. */}
      <section className="pt-10 pb-10 md:pt-14">
        <Wrap>
          <PlateMorph p={p}>
            <Scrubber
              aside={
                <>
                  <Lockup p={p} />
                  <Claim p={p} />
                </>
              }
            />
          </PlateMorph>
          <p className="t-spec mt-2 text-ink-3">
            The sample reel, cut by Reelix&apos;s AI from eleven test clips and one sentence. Footage from Wikimedia Commons,{" "}
            <a href="#credits" className="link text-ink-2">
              credits below
            </a>
            .
          </p>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. Why it exists */}
      <section className="py-16 md:py-24" aria-labelledby="c1">
        <Wrap>
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="c1" className="t-h2 max-w-[22ch] text-ink lg:col-span-6">
              Short video for people who have never edited.
            </h2>
            <p className="prose-cat lg:col-span-5 lg:col-start-8">
              Small businesses need vertical video every week, and most AI tools stumble on Hebrew captions and speech.
              Reelix takes footage and one sentence, typed or spoken, and returns a finished reel in seven export formats.
            </p>
          </div>
          <figure className="mt-10 lg:ms-[8%]">
            <Screen
              k="reelix/ui-en/01-home"
              ratio={UI}
              alt="Reelix start screen: a drop zone, a brief box with a Speak button, format chips and a Create video button"
              sizes="(min-width:1024px) 80vw, 100vw"
            />
            <Caption>Drop footage, say what you want, pick a format.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 2. Ownership */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="c2">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Claim2>
              <span id="c2">The AI may not touch what you changed.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Asked to make a video &ldquo;more dynamic&rdquo;, the model re-cut clips a person had trimmed by hand. So the
              rule moved into code: hand edits are marked, and the editing tools refuse them.
            </p>
            <Note minutes={2}>
              <Decision
                decision="Manual edits are protected in code, not in the prompt."
                alternatives="A sentence in the system prompt (the 1.0 design). Then a flag the AI could set to override."
                why="Both failed. The prompt-only version let tools re-trim and delete user clips. With the flag, a real-AI test asked for &ldquo;more dynamic&rdquo; and the model set the flag itself, re-cut everything and moved the user's title."
                tradeoff="An override now needs the user's own words, quoted and found in their current message (at least six characters). A paraphrase is refused, and bulk tools skip locked items and say so, so results can be less sweeping."
                source="src/main/tools.ts (mayOverride, guardClip) · test/tools.test.ts · docs/AUDIT.md A1, A1b"
              />
              <p>
                The real-AI scenario stays in the suite: a vague Hebrew request must leave the hand-edited clip and title
                byte-identical, and an explicit request about the title must be carried out.
              </p>
            </Note>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <Ownership />
          </div>
        </Wrap>
      </section>

      {/* 3. Preview equals export, right to left */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="c3">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
            <Claim2>
              <span id="c3">What you preview is what you export, right to left.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              One React component draws captions in the editor and in the export, so Hebrew can&apos;t drift between them.
              Mixed Hebrew and English once came out in reverse order; word order is now measured on rendered frames.
            </p>
            <Note minutes={2}>
              <Decision
                decision="Text and captions are drawn by Chromium, the same component for preview and export."
                alternatives="libass or ffmpeg text filters, Remotion, Shotcut/MLT, OpenShot."
                why="libass right-to-left across styled runs has been fragile. Chromium gets Hebrew, mixed direction, emoji and web fonts right, and the preview matches the export."
                tradeoff="A frame-capture step in the render path, which produced flaky frames until a frame was accepted only when two repaints matched."
                source="src/shared/Overlay.tsx · src/main/acceptance.ts (RTL check on drawn word boxes)"
              />
              <Decision
                decision="Electron, not Tauri."
                alternatives="Tauri."
                why="Tauri uses each system's web view, so Hebrew shaping and frame capture would differ between macOS and Windows. Electron pins one Chromium, which the overlay depends on."
                tradeoff="Bigger installers and an Electron surface that had to be hardened: sandbox, sender checks, navigation lock."
                source="ARCHITECTURE.md §3 · src/main/main.ts"
              />
            </Note>
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <Bidi />
            <Caption>
              A fictional caption. The fix: direction per card and per word, English isolated, a direction mark before handles.
            </Caption>
          </div>
        </Wrap>
      </section>

      {/* 4. Pipeline */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="c4">
        <Wrap>
          <Claim2>
            <span id="c4">Cheap eyes first, the model second.</span>
          </Claim2>
          <p className="prose-cat mt-6">
            Blur, exposure, silence and beats are measured locally before the model sees anything. Claude reads contact
            sheets instead of video, then the finished file is inspected like a stranger&apos;s.
          </p>
          <ol className="mt-10 grid grid-cols-2 border-s border-t border-rule sm:grid-cols-3 lg:grid-cols-6">
            {FLOW.map((s, n) => (
              <li key={s.k} className={`relative border-e border-b border-rule p-4 md:p-5 ${s.model ? "bg-accent text-black" : ""}`}>
                <p className={`t-spec ${s.model ? "" : "text-ink-3"}`}>00:0{n}:00</p>
                <p className="font-guest mt-3 text-[1.35rem] leading-none font-[800]">{s.k}</p>
                <p className={`mt-2 text-[0.92rem] leading-snug ${s.model ? "" : "text-ink-2"}`}>{s.d}</p>
              </li>
            ))}
          </ol>
          <figure className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div className="overflow-hidden bg-black">
                <Shot k="reelix/cafe-reel-shots" alt="Contact sheet of the first eight shots in the sample reel, each with its Hebrew caption" sizes="(min-width:1024px) 70vw, 100vw" className="aspect-[1644/362]" position="top" />
              </div>
              <div className="mt-px overflow-hidden bg-black">
                <Shot k="reelix/cafe-reel-wave" alt="Waveform of the reel's sound: music ducked under the narration, level throughout" sizes="(min-width:1024px) 70vw, 100vw" />
              </div>
            </div>
            <figcaption className="lg:col-span-3">
              <p className="t-label text-ink-3">Inspect, on the exported file</p>
              <dl className="t-spec mt-3 border-t border-rule">
                {QC.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-rule py-2">
                    <dt className="text-ink-3">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="t-spec mt-3 text-ink-3">Reelix&apos;s own craft review of the sample reel.</p>
            </figcaption>
          </figure>
          <div className="max-w-[64ch]">
            <Note minutes={1}>
              <Decision
                decision="Two AI connections behind one tool set."
                alternatives="Only the person's own Claude Code, run headless through an MCP bridge (version 1.1)."
                why="Whether that connection is allowed under Anthropic's terms is not settled. The person's own API key through the official SDK is the documented route, so both exist, with the same tools, prompt and protection."
                tradeoff="Two transports to keep in step. The API-key path has only run against a local stand-in, never live."
                source="ARCHITECTURE.md §1 · src/main/claude.ts · src/main/anthropic.ts · test/api-key.test.ts"
              />
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 5. Shipping */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="c5">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <Screen k="reelix/ui-en/05-export" ratio={UI} alt="Export dialog with vertical, 4:5, square and 16:9 sizes and a quality choice" sizes="(min-width:1024px) 56vw, 100vw" />
            <Caption>Export several sizes at once.</Caption>
          </figure>
          <div className="lg:col-span-5">
            <Claim2>
              <span id="c5">Built as if it were already shipping.</span>
            </Claim2>
            <ul className="mt-6 border-t border-rule">
              {SHIP.map((s) => (
                <li key={s} className="border-b border-rule py-3 text-ink-2">
                  {s}
                </li>
              ))}
            </ul>
            <Note minutes={2}>
              <Decision
                decision="Build FFmpeg and whisper.cpp from pinned sources instead of shipping downloaded binaries."
                alternatives="Downloaded static builds, used until version 1.1."
                why="An audit found the Apple Silicon ffmpeg was a non-free build that could not be redistributed, and the &ldquo;arm64&rdquo; ffprobe was really an Intel binary."
                tradeoff="Owning a cross-compile toolchain, a fallback build for older CPUs, and a lean build without an AV1 decoder."
                source="scripts/build-ffmpeg.sh · scripts/dist.mjs · docs/AUDIT.md L1, B3"
              />
              <p className="t-label mt-4 text-ink-3">Measured, then fixed</p>
              <ul className="mt-2">
                {FIXES.map(([f, x]) => (
                  <li key={f} className="border-t border-rule py-2.5 text-[0.95rem]">
                    <span className="text-ink">{f}</span> <span className="text-ink-2">{x}</span>
                  </li>
                ))}
              </ul>
            </Note>
          </div>
        </Wrap>
      </section>

      <Stage title="Before and after." intro={<>Eleven test clips, a photo and one sentence went in. This came out, unattended.</>}>
        <ReelDemo />
        <div id="credits" className="mt-10 grid scroll-mt-16 gap-8 md:grid-cols-12">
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
      </Stage>

      <Evidence p={p} />
    </World>
  );
}
