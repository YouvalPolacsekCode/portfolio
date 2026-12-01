import type { SigKey } from "./signatures";

/*
 * The specimen: one line, twelve of Kinetic's signatures, each on one of its
 * real stage palettes. Titles and "when" lines condensed from
 * web/src/kinetic/director/signatures.ts; ground, ink and accent from
 * web/src/kinetic/style/palettes.ts. These are the product's output colours,
 * shown as specimens; the page itself uses the world tokens.
 */

export const LINE = "Doors open at 08:30.";

export interface Palette {
  name: string;
  g: string;
  i: string;
  a: string;
}

const P: Record<string, Palette> = {
  night: { name: "night", g: "#0a0a0c", i: "#f0ede8", a: "#d9b877" },
  playful: { name: "playful", g: "#fff7f0", i: "#23202a", a: "#ff6b3d" },
  paper: { name: "paper", g: "#f4efe4", i: "#2b2622", a: "#1f4e79" },
  signal: { name: "signal", g: "#f2d21c", i: "#111111", a: "#111111" },
  terminal: { name: "terminal", g: "#0b0f0a", i: "#b9f0a8", a: "#ffcc55" },
  sand: { name: "sand", g: "#efe3c8", i: "#3b2f1e", a: "#a3471d" },
  blush: { name: "blush", g: "#f7e9e6", i: "#3a1f24", a: "#8b1e2d" },
  editorial: { name: "editorial", g: "#fbf7ef", i: "#14110f", a: "#0b3cc1" },
  slate: { name: "slate", g: "#e6ebef", i: "#1d2733", a: "#ff7a59" },
  ink: { name: "ink", g: "#0f1a2b", i: "#eef2f7", a: "#d9b877" },
  ledger: { name: "ledger", g: "#eef1ec", i: "#12321f", a: "#1c7c4e" },
};

export interface Specimen {
  key: SigKey;
  title: string;
  when: string;
  pal: Palette;
}

export const SPECIMENS: Specimen[] = [
  { key: "flap", title: "Split-flap board", when: "A timetable's line: a time, a gate, a figure.", pal: P.night },
  { key: "comic", title: "Comic panel", when: "A shout: a win, a punchline, a surprise.", pal: P.playful },
  { key: "ransom", title: "Magazine letters", when: "A short, loud, warm line said with a grin.", pal: P.paper },
  { key: "typewriter", title: "Typewriter", when: "A grave or technical line: a log, a status.", pal: P.signal },
  { key: "matrix", title: "Matrix rain", when: "A machine's line: a status, a sensor's number.", pal: P.terminal },
  { key: "odometer", title: "Odometer", when: "A line whose point is a number.", pal: P.sand },
  { key: "arc", title: "Arc", when: "A greeting or a cheer, up to eight words.", pal: P.blush },
  { key: "ripple", title: "Ripple", when: "A short warm line: a greeting, a name.", pal: P.editorial },
  { key: "ticker", title: "Ticker", when: "A status, a headline, a fact of the moment.", pal: P.slate },
  { key: "shatter", title: "Shatter", when: "A verdict, a warning, a hard fact.", pal: P.ink },
  { key: "swing", title: "Swing", when: "A playful short line: an invitation, a wink.", pal: P.ledger },
  { key: "echo", title: "Echo", when: "A slogan, a promise, a line to remember.", pal: P.night },
];

/** All 21 signatures in the grammar; two were vetoed by the owner and are refused in code. */
export const ALL_TITLES: { title: string; never?: boolean }[] = [
  { title: "Magazine letters" },
  { title: "Pow boom" },
  { title: "Comic panel" },
  { title: "Typewriter" },
  { title: "Ink grows" },
  { title: "Word sphere", never: true },
  { title: "Magnifying glass", never: true },
  { title: "Depth focus" },
  { title: "Word cluster" },
  { title: "Match cut" },
  { title: "Reshuffle" },
  { title: "Matrix rain" },
  { title: "Split-flap board" },
  { title: "Ripple" },
  { title: "Echo" },
  { title: "Odometer" },
  { title: "Arc" },
  { title: "Shatter" },
  { title: "Swing" },
  { title: "Ticker" },
  { title: "Text trail" },
];
