import { REVIEW } from "./review";

/**
 * The sample reel laid out as a timeline. Shot cuts and light come from
 * Reelix's own craft review (review.ts). Caption and text timings were read
 * off the exported file at 5 frames a second, so they are accurate to about
 * 0.2 s. The lock on the title is an illustration of a hand edit.
 */
export const DURATION = REVIEW.duration;

export const SHOTS = REVIEW.shots.map((s, i) => ({ i, start: s.start, len: s.len, light: s.light }));

export const CAPTIONS: { start: number; end: number; text: string }[] = [
  { start: 0.2, end: 1.0, text: "שלום, אני יוסי" },
  { start: 1.0, end: 2.2, text: "מקפה זיגי," },
  { start: 2.2, end: 2.8, text: "וזה הקפה הכי" },
  { start: 2.8, end: 4.2, text: "טוב בתל אביב," },
  { start: 4.2, end: 5.0, text: "כל כוס מוכנה" },
  { start: 5.0, end: 7.0, text: "באהבה, מפולים טריים," },
  { start: 7.0, end: 20.2, text: "בואו לטעום." },
];

export const TEXTS: { start: number; end: number; text: string; user?: boolean }[] = [
  { start: 0, end: 2.6, text: "זיגי · קפה שעושה שמח", user: true },
  { start: 20.4, end: DURATION, text: "בואו לטעום בזיגי!" },
];

export const shotAt = (t: number) => {
  let n = 0;
  for (const s of SHOTS) if (t >= s.start) n = s.i;
  return SHOTS[n];
};

export const captionAt = (t: number) => CAPTIONS.findIndex((c) => t >= c.start && t < c.end);

/** mm:ss:ff at the export's 30 frames a second. */
export function timecode(t: number) {
  const f = Math.floor(t * 30 + 1e-6);
  const ff = f % 30;
  const s = Math.floor(f / 30);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
}

/** One tile of the reel's contact sheet (8 across, 2 rows) as a CSS background. */
export function tile(i: number, src: string) {
  const col = i % 8;
  const row = Math.floor(i / 8);
  return {
    backgroundImage: `url(${src})`,
    backgroundSize: "800% 200%",
    backgroundPosition: `${(col / 7) * 100}% ${row * 100}%`,
  } as const;
}
