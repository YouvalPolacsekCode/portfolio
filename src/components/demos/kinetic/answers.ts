// Three questions, one per surface. Fictional answers in Kinetic's own
// mark syntax: the *starred* phrase is the one the hand circles.

import type { SigKey } from "./signatures";

export type Sig = SigKey;

export interface Answer {
  id: string;
  surface: string;
  q: string;
  /** the lead: set big, in the signature */
  lead: string;
  /** the body: small, written after the lead; *starred* phrase gets the mark */
  body: string;
  /** the director's first pick for this answer */
  sig: Sig;
}

export const ANSWERS: Answer[] = [
  {
    id: "expert",
    surface: "Ziggy Expert",
    q: "Does it work if the internet drops?",
    lead: "Yes.",
    body: "*Everything runs in the house.* Only remote access waits for the line.",
    sig: "comic",
  },
  {
    id: "brain",
    surface: "Jeff's brain",
    q: "What needs me today?",
    lead: "Three things.",
    body: "The supplier call at *14:00*. Two invoices wait for a yes.",
    sig: "flap",
  },
  {
    id: "oracle",
    surface: "Oracle",
    q: "Why is the sky blue?",
    lead: "Air scatters light.",
    body: "*Blue scatters most*, so it reaches you from every direction.",
    sig: "ransom",
  },
];

/** the order "Direct it again" walks through */
export const SIGS: { key: Sig; name: string }[] = [
  { key: "comic", name: "Comic panel" },
  { key: "flap", name: "Split-flap" },
  { key: "ransom", name: "Magazine letters" },
  { key: "typewriter", name: "Typewriter" },
  { key: "odometer", name: "Odometer" },
  { key: "arc", name: "Arc" },
  { key: "shatter", name: "Shatter" },
  { key: "ticker", name: "Ticker" },
  { key: "swing", name: "Swing" },
  { key: "echo", name: "Echo" },
];

/** small seeded random, so server and client draw the same scatter */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** body split into plain and starred runs */
export function runs(body: string): { text: string; star: boolean }[] {
  return body
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((t) =>
      t.startsWith("*")
        ? { text: t.slice(1, -1), star: true }
        : { text: t, star: false },
    );
}

export const plain = (a: Answer) => `${a.lead} ${a.body.replace(/\*/g, "")}`;
