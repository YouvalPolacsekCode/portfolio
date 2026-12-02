/**
 * The Bench: experiments, numbered and dated. Each records where it went.
 * Dates and lineage come from the repos' git history, checked one by one:
 *   L-001 ziggy_pc d787e10d (2026-05-23), walk pinned in tests/test_ir_protocol_tadiran_walk.py
 *   L-002 ziggy_pc oww_data/ (first committed 2026-05-18), oww_data/README.md "not shipping in v1"
 *   L-003 ziggy/website b5ffd6e (2026-08-31) src/define/puzzle.js
 *   L-004 jeff-web bf8e028 (2026-08-31) "Phase 0 handwriting lab"
 *   L-005 kinetic 262645f (2026-09-04) "nine signatures", NEVER list in director/signatures.ts
 *   L-006 ziggy_pc 6a7cd756 (2026-09-05) services/speech_text.py, docs/RUNBOOK_VOICE.md
 *   L-007 reelix src/main/analyze.ts contactSheet() (repo history begins 2026-11-15)
 *   L-008 Eon 755bb15 (2026-11-26) blueprints, BUILD_STATUS.md, CAPABILITIES.md
 */
import type { Slug } from "./work";

export type StageKind = "ir" | "wake" | "puzzle" | "tts" | "sheet" | "loop";

export interface LabEntry {
  n: number;
  /** e.g. "Sep 2026" */
  date: string;
  name: string;
  /** One-line hypothesis, as a question. */
  question: string;
  runsOn: string;
  madeWith: string;
  status: "running" | "shelved" | "graduated";
  /** Where it went (graduated), or the product it is being built for. */
  to?: Slug;
  /** About 100-150 words. */
  notes: string;
  /** What the stage loads on Play. */
  stage: StageKind;
  /** Media key for the cover and grid thumbnail. */
  still?: string;
  /** Loop path under /media, without extension. */
  loop?: string;
  /** Poster path under /media for the loop. */
  poster?: string;
  alt: string;
  /** One quiet line under the stage. */
  caption: string;
  sources: string[];
}

export const LAB: LabEntry[] = [
  {
    n: 1,
    date: "May 2026",
    name: "The power bit that was never a power bit",
    question: "Can an old air conditioner's remote be read from captures alone?",
    runsOn: "Ziggy hub, Broadlink IR blaster",
    madeWith: "Python, captured IR frames",
    status: "graduated",
    to: "ziggy",
    notes:
      "Three captures, all on cool, gave a first Tadiran decoder in May. It read bit 1 of byte 2 as power. A full remote walk in July (36 checksum-valid captures: every temperature from 16 to 31, all five modes, the fan cycle, swing, a power press) showed that bit flip with every degree: byte 2 is the temperature doubled. Byte 5 marks a power press; the off state is not yet decoded, so the decoder reports power as unknown instead of guessing. The encoder refuses any state outside the validated range, because a wrong frame changes someone's real AC.",
    stage: "ir",
    alt: "The Tadiran frame builder",
    caption: "Live. Same byte map and checksum as services/ir_protocol.py.",
    sources: ["services/ir_protocol.py", "tests/test_ir_protocol_tadiran_walk.py"],
  },
  {
    n: 2,
    date: "May 2026",
    name: "Hey Ziggy",
    question: "Can the house answer to its own name?",
    runsOn: "Ziggy hub microphone",
    madeWith: "OpenWakeWord, synthetic and recorded samples",
    status: "shelved",
    to: "ziggy",
    notes:
      "150 samples of the phrase, 60 near-misses, and scripts to generate, record and train. No model is trained yet, so v1 ships push-to-talk. What shipped is the guard around it: a wake-word setting that points at a missing model is refused at boot, and if the engine can't start, voice turns off rather than falling back to always listening. Detection needs three 32 ms blocks in a row over 0.65, then waits 1.2 seconds before it can fire again.",
    stage: "wake",
    alt: "A wake-word score trace against the threshold",
    caption: "Live rule, fictional scores. No model is trained yet.",
    sources: ["oww_data/README.md", "interfaces/voice_interface.py"],
  },
  {
    n: 3,
    date: "Aug 2026",
    name: "A home cut from one picture",
    question: "Can a home assemble room by room with no visible seams?",
    runsOn: "Any browser, no WebGL needed",
    madeWith: "One master render, polygons traced by hand",
    status: "graduated",
    to: "define",
    notes:
      "One render of a whole home, every room a polygon of it, traced by hand on a grid. The polygons overlap about 15 px onto shared walls, so whichever neighbour arrives first brings the wall, and where both are present the pixels match. Four days later a real-time 3D stage took over the main view, its plan derived from the same hand-cut boxes. The puzzle stayed on as the fallback when a device has no WebGL. The render is AI-generated art.",
    stage: "puzzle",
    still: "define/source-art/master-render-1536x2048",
    alt: "An AI-generated top-down render of a furnished apartment, revealed room by room",
    caption: "Live. Piece polygons from src/define/puzzle.js. The render is AI-generated.",
    sources: ["src/define/puzzle.js", "src/define/puzzle.test.mjs"],
  },
  {
    n: 4,
    date: "Aug 2026",
    name: "Parchment",
    question: "What if an assistant's answer was written by hand, not printed?",
    runsOn: "Jeff's web app, behind its own route",
    madeWith: "Canvas, a pen engine, perfect-freehand, rough-notation",
    status: "graduated",
    to: "jeff",
    notes:
      "A handwriting lab on 31 August became a surface the next day: a pen that writes each answer stroke by stroke, a director that places the lines, sketched icons, a camera, and a Hebrew print hand. A mostly empty page says the answer is simple. The phone test asserts that no two lines overlap and that the ask line stays above the keyboard. Its handover asked whether kinetic type was next. That question became L-005.",
    stage: "loop",
    loop: "lab/parchment-writing",
    poster: "/media/lab/parchment-gym-refund-1440.webp",
    still: "lab/parchment-gym-refund",
    alt: "Jeff's Parchment surface writing an answer by hand on a cream page",
    caption: "Recorded in a sandbox with fictional data.",
    sources: ["jeff-web/src/parchment", "jeff-web/e2e/parchment-phone.spec.ts", "docs/parchment-handoff.md"],
  },
  {
    n: 5,
    date: "Sep 2026",
    name: "Signatures",
    question: "Can a sentence choose its own typography?",
    runsOn: "Jeff's answer board, any browser",
    madeWith: "TypeScript, a grammar validator, an LLM director",
    status: "graduated",
    to: "kinetic",
    notes:
      "Nine signatures landed on 4 September: matrix rain, split-flap, ripple, echo, odometer, arc, shatter, swing and ticker. The set grew to eleven, then the owner reviewed each one. Sphere and lens were marked NEVER, and the director refuses them even when the model proposes them. An answer gets at most one signature. Tests check that each fits answers of its shape, keeps every word, is seeded, and is vetoed by a serious register.",
    stage: "loop",
    loop: "kinetic/desktop-signatures",
    poster: "/media/kinetic/desktop-signatures-poster.webp",
    alt: "Kinetic answers performed with different typographic signatures",
    caption: "Recorded from Kinetic with synthetic answers.",
    sources: ["web/src/kinetic/director/signatures.ts", "director/signatures.test.ts"],
  },
  {
    n: 6,
    date: "Sep 2026",
    name: "Hebrew that sounds right",
    question: "Can text rules alone fix how a voice reads Hebrew?",
    runsOn: "Ziggy hub, then Kinetic and Jeff",
    madeWith: "Python, pure functions, no model",
    status: "graduated",
    to: "ziggy",
    notes:
      "Built in one sitting on 5 September, from 22 lines the voice got wrong. Text rules alone fixed 17, with no regressions on control lines. Israelis write 23:00 and say eleven, so times become spoken hours. Counted numbers take the noun's gender. A short dictionary points only words approved by ear, one by one. The negatives were kept: pointing whole sentences was worse than none, and the vendor's pronunciation dictionary made things worse. The stage was copied byte for byte into Kinetic and Jeff.",
    stage: "tts",
    alt: "The Hebrew spoken-text pipeline, step by step",
    caption: "Live. A port of prepare_for_speech, checked against the Python.",
    sources: ["services/speech_text.py", "docs/RUNBOOK_VOICE.md"],
  },
  {
    n: 7,
    date: "Nov 2026",
    name: "Contact sheets",
    question: "How does a model watch a clip without paying for every frame?",
    runsOn: "Reelix, a desktop video editor",
    madeWith: "ffmpeg, local metrics, a vision model",
    status: "graduated",
    to: "reelix",
    notes:
      "The model can't watch video, but it can read one image. Reelix samples 6 to 16 frames per clip, by length, prefers the middle of each shot when shots are few, burns the time into each tile and sends one grid. With it go the transcript and per-second sharpness, light and motion, measured locally. Claude then stores its own description of the clip, so later turns never pay to look again.",
    stage: "sheet",
    still: "reelix/cafe-reel-shots",
    alt: "A contact sheet built from a demo café reel",
    caption: "Live. contactSheet() timing and tile rules, run in your browser on a demo reel.",
    sources: ["src/main/analyze.ts", "docs/ARCHITECTURE.md"],
  },
  {
    n: 8,
    date: "Nov 2026",
    name: "Blueprints for a being",
    question: "Can a being make things from rules instead of a catalogue?",
    runsOn: "Eon's world engine, web and desktop",
    madeWith: "Python, a whitelisted expression evaluator, three.js",
    status: "running",
    to: "eon",
    notes:
      "Eon's world ships sixteen ready-made generators: tree, rock, house, fence, lamp and more. Blueprints let the being write its own parametric designs: repeat, ring, along, scatter, mirror, nested use. Every expression runs through a whitelisted evaluator that was fuzzed and refuses escape attempts. The plan to rewrite the generators as blueprints hasn't happened yet, and the build status says so. The loop shows a scripted fixture mind. No being has been born.",
    stage: "loop",
    loop: "lab/eon-workshop",
    alt: "Eon's test world: a scripted fixture builds a cart and a brick wall",
    caption: "Test world with a fixture mind. Behaviour is scripted.",
    sources: ["services/core/adl/expr.py", "BUILD_STATUS.md", "CAPABILITIES.md"],
  },
];

export const labCode = (e: Pick<LabEntry, "n">) => `L-${String(e.n).padStart(3, "0")}`;
