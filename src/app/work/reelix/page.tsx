import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Shot } from "@/components/media/Media";
import { Wrap } from "@/components/site/Bits";
import { Scrubber } from "@/components/demos/reelix/Scrubber";
import { Ownership } from "@/components/demos/reelix/Ownership";
import { Bidi } from "@/components/demos/reelix/Bidi";
import { ReelDemo } from "@/components/demos/reelix/ReelDemo";
import { REVIEW } from "@/components/demos/reelix/review";
import { bySlug } from "@/lib/work";

const p = bySlug("reelix");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

/** The ownership and Hebrew claims are chapters; proof adds how they were caught and checked. */
const proof = [p.evidence[1], p.evidence[2], p.evidence[3]];

const QC: [string, string][] = [
  ["Shots", `${REVIEW.pacing.shots}, avg ${REVIEW.pacing.avgShot} s`],
  ["Loudness", `${REVIEW.sound.integratedLufs} LUFS`],
  ["True peak", `${REVIEW.sound.truePeakDbfs} dBFS`],
  ["Captions", `max ${REVIEW.captions.maxCharsPerSec} chars/s`],
  ["Findings", String(REVIEW.findings.length)],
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

function Chapter({ id, title, note, children, className = "" }: { id: string; title: string; note: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-7 md:py-24 ${className}`}>
      <Wrap className="grid gap-5 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Claim2 id={id}>{title}</Claim2>
          {note}
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </Wrap>
    </section>
  );
}

export default function Page() {
  return (
    <World p={p} ledger={<>Version 1.2.0, tested on macOS. Not yet run on a real Windows machine.</>}>
      {/* Hero: the editor itself. Bin, program monitor, inspector, timeline. */}
      <section className="pt-8 pb-6 md:pt-14 md:pb-10">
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
          <p className="t-spec mt-2 text-ink-3">Cut by Reelix&apos;s AI from eleven test clips and one sentence, unattended.</p>
          <div id="credits" className="max-w-[64ch] scroll-mt-16 [&_details]:mt-2">
            <Note title="Footage credits">
              <p>
                All clips are from Wikimedia Commons. Clips derived from CC BY-SA works, including the reel and the before-and-after recording, carry the same
                CC BY-SA licence. The narration is a test track. The ZIGGY mark is the developer&apos;s own venture.
              </p>
              <ul>
                {CREDITS.map((c) => (
                  <li key={c.file}>
                    {c.file} · {c.author} · {c.licence}
                  </li>
                ))}
              </ul>
            </Note>
          </div>
        </Wrap>
      </section>

      <Skim p={p} />

      <Stage title="Before and after.">
        <ReelDemo />
      </Stage>

      <Chapter
        id="c1"
        title="The AI may not touch what you changed."
        note={
          <Note title="Why it is code, not a prompt">
            <Decision
              decision="Manual edits are protected in code, not in the prompt."
              alternatives="A sentence in the system prompt (1.0). Then a flag the AI could set to override."
              why="Both failed. With the flag, a real-AI test asked for &ldquo;more dynamic&rdquo; and the model set the flag itself, re-cut everything and moved the user's title."
              tradeoff="An override needs the user's own words, quoted and found in their current message. Bulk tools skip locked items and say so."
              source="src/main/tools.ts (mayOverride, guardClip) · test/tools.test.ts · docs/AUDIT.md A1, A1b"
            />
            <Decision
              decision="Two AI connections behind one tool set."
              alternatives="Only the person's own Claude Code, headless through an MCP bridge (1.1)."
              why="Whether that connection is allowed under Anthropic's terms is not settled; the person's own API key through the official SDK is the documented route."
              tradeoff="Two transports to keep in step. The API-key path has only run against a local stand-in."
              source="ARCHITECTURE.md §1 · src/main/claude.ts · src/main/anthropic.ts"
            />
          </Note>
        }
      >
        <Ownership />
      </Chapter>

      <Chapter
        id="c2"
        className="bg-plate"
        title="What you preview is what you export, Hebrew included."
        note={
          <Note title="One renderer for both">
            <Decision
              decision="Captions are drawn by Chromium, one component for preview and export."
              alternatives="libass or ffmpeg text filters, Remotion, Shotcut/MLT, OpenShot."
              why="libass right-to-left across styled runs is fragile. Chromium gets Hebrew, mixed direction, emoji and web fonts right. The fix: direction per card and per word, English isolated."
              tradeoff="A frame-capture step, flaky until a frame was accepted only when two repaints matched."
              source="src/shared/Overlay.tsx · src/main/acceptance.ts"
            />
            <Decision
              decision="Electron, not Tauri."
              alternatives="Tauri."
              why="Tauri uses each system's web view, so Hebrew shaping and frame capture would differ between macOS and Windows."
              tradeoff="Bigger installers, and an Electron surface hardened with a sandbox, sender checks and a navigation lock."
              source="ARCHITECTURE.md §3 · src/main/main.ts"
            />
          </Note>
        }
      >
        <div className="lg:max-w-[36rem]">
          <Bidi />
        </div>
      </Chapter>

      {/* Wide screens only: phones get the two chapters that carry the product. */}
      <Chapter
        id="c3"
        className="hidden md:block"
        title="Cheap checks first, the AI model second."
        note={
          <Note title="Pipeline and shipping">
            <p>
              Blur, exposure, silence and beats are measured locally before the model sees anything. The model reads contact sheets, not video, through 34
              editing tools; the finished file is then inspected like a stranger&apos;s.
            </p>
            <dl className="t-spec">
              {QC.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-rule py-1.5">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Decision
              decision="Build FFmpeg and whisper.cpp from pinned, hash-checked sources."
              alternatives="Downloaded static builds, used until 1.1."
              why="An audit found the Apple Silicon ffmpeg was a non-free build, and the &ldquo;arm64&rdquo; ffprobe was really an Intel binary."
              tradeoff="Owning a cross-compile toolchain. A build fails if any binary contains a home-folder path."
              source="scripts/build-ffmpeg.sh · scripts/dist.mjs · docs/AUDIT.md L1, B3"
            />
            <ul>
              {FIXES.map(([f, x]) => (
                <li key={f}>
                  {f} {x}
                </li>
              ))}
            </ul>
          </Note>
        }
      >
        <figure aria-label="Contact sheet of the reel's first eight shots, and its waveform with music ducked under the narration">
          <div className="overflow-hidden bg-black">
            <Shot k="reelix/cafe-reel-shots" alt="Contact sheet of the first eight shots in the sample reel, each with its Hebrew caption" sizes="(min-width:1024px) 66vw, 100vw" className="aspect-[1644/362]" position="top" />
          </div>
          <div className="mt-px overflow-hidden bg-black">
            <Shot k="reelix/cafe-reel-wave" alt="Waveform of the reel's sound: music ducked under the narration, level throughout" sizes="(min-width:1024px) 66vw, 100vw" />
          </div>
        </figure>
      </Chapter>

      <Evidence p={p} items={proof} />
    </World>
  );
}
