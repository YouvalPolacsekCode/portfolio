"use client";

import { useState, useSyncExternalStore } from "react";

/*
 * The hero: a split terminal. On the left, the day coming in. On the right,
 * the drafts Jeff wrote from it, held behind an approval card. Nothing moves
 * until asked; Approve is the only snap. Fictional people and messages.
 */

type Src = "Home" | "Gmail" | "Brief" | "WhatsApp" | "Calendar" | "Bank feed";

interface Line {
  t: string;
  src: Src;
  text: string;
  /** the held draft this line produced */
  draft?: string;
}

const DAY: Line[] = [
  { t: "06:12", src: "Home", text: "Water heater fault. The breaker is off.", draft: "sam" },
  { t: "07:40", src: "Gmail", text: "Omar sent the quote for 40 kits.", draft: "omar" },
  { t: "09:12", src: "WhatsApp", text: "Noa: Can we push Friday to 20:30?", draft: "noa" },
  { t: "11:05", src: "Bank feed", text: "Streaming charged twice on the 3rd." },
];

interface Held {
  id: string;
  tool: string;
  to: string;
  draft: string;
  does: string;
}

const HELD: Held[] = [
  {
    id: "omar",
    tool: "Gmail send",
    to: "omar@supplier.example",
    draft: "Hi Omar, yes to 40 kits at your price. Please confirm delivery by the 12th.",
    does: "Sends this email from your Gmail, as drafted.",
  },
  {
    id: "noa",
    tool: "WhatsApp send",
    to: "Noa",
    draft: "20:30 works. See you there!",
    does: "Sends this message to Noa on WhatsApp, as drafted.",
  },
  {
    id: "sam",
    tool: "WhatsApp send",
    to: "Sam, plumber",
    draft: "Hi Sam, the water heater faulted and the breaker is off. Could you come today?",
    does: "Sends this message to Sam on WhatsApp, as drafted.",
  },
];

const WIDE = "(min-width: 768px)";
function subscribeWide(cb: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function Terminal() {
  // queue order of held drafts; the first is the card in front
  const [queue, setQueue] = useState<string[]>(() => HELD.map((h) => h.id));
  const [approved, setApproved] = useState<string[]>([]);
  const [said, setSaid] = useState("");

  const front = HELD.find((h) => h.id === queue[0]);
  const approve = () => {
    if (!front) return;
    setApproved((a) => [...a, front.id]);
    setQueue((q) => q.slice(1));
    setSaid(`Approved: ${front.tool} to ${front.to}. In this demo nothing is sent.`);
  };
  const hold = () => {
    if (!front || queue.length < 2) return;
    setQueue((q) => [...q.slice(1), q[0]]);
    setSaid(`Held for 24 hours: ${front.tool} to ${front.to}.`);
  };
  const reset = () => {
    setQueue(HELD.map((h) => h.id));
    setApproved([]);
    setSaid("The drafts are held again.");
  };

  // Phones show only the held card: the incoming pane is CSS-hidden there, and left out once hydrated.
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);
  const state = (l: Line) => (!l.draft ? null : approved.includes(l.draft) ? "approved" : "held");

  return (
    <div className="border border-rule-strong bg-paper">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2.5 md:px-5">
        <p className="t-label text-ink-2">Tuesday 1 December · 11:05</p>
        <p className="t-label hidden text-ink-3 sm:block">Demo day. Fictional people.</p>
      </div>

      <div className="grid md:grid-cols-[1.05fr_1fr]">
        {/* the day, coming in */}
        {wide && (
        <section aria-label="The day, coming in" className="hidden border-b border-rule md:block md:border-e md:border-b-0">
          <p className="t-label px-4 pt-4 text-ink-3 md:px-6 md:pt-5">Coming in</p>
          <ol className="mt-2 pb-2 md:pb-4">
            {DAY.map((l) => {
              const s = state(l);
              return (
                <li key={l.t} className="grid grid-cols-[5.2rem_1fr] gap-x-3 border-t border-rule px-4 py-2.5 first:border-t-0 md:grid-cols-[6rem_1fr] md:px-6">
                  <span className="pt-[3px]">
                    <span className="t-spec num block text-ink-2">{l.t}</span>
                    <span className="t-label block text-ink-3">{l.src}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[1rem] leading-snug text-ink">{l.text}</span>
                    {s && (
                      <span className={`t-label mt-1 inline-flex items-center gap-1.5 ${s === "approved" ? "text-ink-2" : "text-accent"}`}>
                        <span aria-hidden className={`size-1.5 ${s === "approved" ? "border border-ink-3" : "bg-accent"}`} />
                        {s === "approved" ? "Reply approved" : "Reply drafted, held"}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
        )}

        {/* drafts, held behind the card */}
        <section aria-label="Held for you" className="flex flex-col bg-plate p-4 md:px-6 md:pt-5 md:pb-4">
          <div className="flex items-baseline justify-between">
            <p className="t-label text-ink-3">Held for you</p>
            <p className="t-label num text-accent">{queue.length} waiting</p>
          </div>

          <div className="relative mt-4 me-4 mb-4 flex-1">
            {/* the cards behind, as edges */}
            {queue.slice(1, 3).map((id, k) => (
              <div
                key={id}
                aria-hidden
                className="absolute inset-x-0 top-0 h-full border border-rule-strong bg-paper"
                style={{ transform: `translate(${(k + 1) * 8}px, ${(k + 1) * 8}px)`, opacity: 1 - (k + 1) * 0.3 }}
              />
            ))}
            {front ? (
              <article
                aria-label={`${front.tool} to ${front.to}`}
                className="relative flex h-full min-h-[15rem] flex-col border border-rule-strong bg-paper p-4 md:min-h-[18rem] md:p-6"
              >
                <p className="t-label flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-3">
                  <span className="border border-accent px-1.5 py-0.5 text-accent">Drafted by Jeff</span>
                  {front.tool}
                </p>
                <p className="mt-3 text-[0.95rem] text-ink-2">To {front.to}</p>
                <p className="font-guest mt-3 text-[1.25rem] leading-[1.35] text-ink md:mt-4 md:text-[1.5rem] md:leading-[1.4]">{front.draft}</p>
                <p className="mt-4 border-t border-rule pt-3 text-[0.9rem] leading-snug text-ink-2 md:mt-5">
                  <span className="text-ink">What Approve does.</span> {front.does}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4 md:pt-5">
                  <button type="button" onClick={approve} className="btn border-accent bg-accent text-paper hover:bg-paper hover:text-accent active:scale-[0.97]">
                    Approve
                  </button>
                  <button type="button" onClick={hold} disabled={queue.length < 2} className="btn btn-ghost disabled:opacity-40">
                    Hold 24h
                  </button>
                </div>
              </article>
            ) : (
              <div className="relative flex h-full min-h-[16rem] flex-col items-start justify-center border border-rule-strong bg-paper p-6">
                <p className="font-guest text-[1.6rem] leading-tight text-ink">Nothing is waiting on you.</p>
                <p className="mt-2 text-ink-2">Three replies approved. In this demo, none were sent.</p>
                <button type="button" onClick={reset} className="btn btn-ghost mt-6">
                  Hold them again
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-rule px-4 py-2.5 md:px-5">
        <p className="t-label num hidden text-ink-3 md:block">Approved {approved.length}</p>
        <p className="t-label num ms-auto text-ink-2">Sent without you 0</p>
      </div>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
