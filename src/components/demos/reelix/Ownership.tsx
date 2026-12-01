"use client";

import { useState } from "react";
import { ArrowCounterClockwise, LockSimple, LockSimpleOpen } from "@phosphor-icons/react";
import { asset } from "@/lib/site";
import { DemoBadge } from "@/components/site/Bits";
import { tile } from "./timeline";

const SHEET = asset("/media/reelix/cafe-reel-shots-800.webp");

/** Five clips of the sample reel. Lengths are real; who edited what is made up. */
const START = [
  { id: "c1", shot: 0, len: 2.3 },
  { id: "c2", shot: 1, len: 2.3 },
  { id: "c3", shot: 2, len: 2.9 },
  { id: "c4", shot: 4, len: 1.97 },
  { id: "c5", shot: 9, len: 4.8 },
];
const SCALE = 52; // px a second at full width

type Clip = (typeof START)[number] & { user: boolean; cut?: boolean };

/**
 * The ownership rule as one tap. Lock the clips you trimmed by hand, then ask
 * for "more dynamic". The AI re-cuts everything else; locked clips come back
 * untouched, because the tools refuse them, not because the prompt asks nicely.
 */
export function Ownership() {
  const fresh = (): Clip[] => START.map((c) => ({ ...c, user: c.id === "c3" }));
  const [clips, setClips] = useState<Clip[]>(fresh);
  const [log, setLog] = useState<string[]>([]);
  const asked = log.length > 0;
  const total = clips.reduce((s, c) => s + c.len, 0);

  const ask = () => {
    const lines: string[] = [];
    setClips(
      clips.map((c, n) => {
        const name = `Clip ${n + 1}`;
        if (c.user) {
          lines.push(`${name}: refused. Hand-edited, and you did not ask about it.`);
          return c;
        }
        const len = Math.max(0.8, Math.round(c.len * 0.62 * 10) / 10);
        lines.push(`${name}: trimmed ${c.len.toFixed(1)} s to ${len.toFixed(1)} s.`);
        return { ...c, len, cut: true };
      }),
    );
    setLog(lines);
  };

  const reset = () => {
    setClips(fresh());
    setLog([]);
  };

  return (
    <div className="border border-rule bg-plate p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="t-label text-ink-3">Tap a lock to mark a clip as hand-edited</p>
        <DemoBadge>Real clips, made-up edit history</DemoBadge>
      </div>

      <div className="scroll-x mt-5">
        <ol className="flex min-w-max items-end gap-0.5" aria-label="Clips on the timeline">
          {clips.map((c, n) => (
            <li key={c.id} className="flex flex-col" style={{ width: c.len * SCALE }}>
              <button
                type="button"
                aria-pressed={c.user}
                aria-label={`Clip ${n + 1}, ${c.len.toFixed(1)} seconds: ${c.user ? "hand-edited, locked" : "not locked"}`}
                disabled={asked}
                onClick={() => setClips((cs) => cs.map((x) => (x.id === c.id ? { ...x, user: !x.user } : x)))}
                className={`relative h-24 overflow-hidden text-start outline-offset-[-2px] disabled:cursor-default ${
                  c.user ? "outline-2 outline-accent outline" : ""
                }`}
              >
                <span aria-hidden className="absolute inset-0 flex">
                  {Array.from({ length: 6 }, (_, k) => (
                    <span key={k} className="aspect-[9/16] h-full shrink-0" style={tile(c.shot, SHEET)} />
                  ))}
                </span>
                <span className={`absolute start-1 top-1 inline-flex items-center gap-1 px-1 py-0.5 text-[0.75rem] ${c.user ? "bg-accent text-black" : "bg-paper/85 text-ink"}`}>
                  {c.user ? <LockSimple size={12} weight="fill" aria-hidden /> : <LockSimpleOpen size={12} aria-hidden />}
                </span>
              </button>
              <span className={`t-spec mt-1.5 text-[0.75rem] ${c.cut ? "text-accent-ink" : "text-ink-3"}`}>{c.len.toFixed(1)} s</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!asked ? (
          <button type="button" onClick={ask} className="btn btn-primary">
            Ask the AI: &ldquo;make it more dynamic&rdquo;
          </button>
        ) : (
          <button type="button" onClick={reset} className="btn btn-ghost">
            <ArrowCounterClockwise size={16} aria-hidden /> Reset
          </button>
        )}
        <span className="t-spec text-ink-3">Total {total.toFixed(1)} s</span>
      </div>

      <div aria-live="polite" className="mt-4 min-h-[7.5rem] border-t border-rule pt-3">
        {asked ? (
          <ol className="t-spec grid gap-1 text-ink-2">
            {log.map((l) => (
              <li key={l} className={l.includes("refused") ? "text-ink" : ""}>
                {l.includes("refused") && <LockSimple size={12} weight="fill" aria-hidden className="me-1.5 inline text-accent" />}
                {l}
              </li>
            ))}
          </ol>
        ) : (
          <p className="t-spec text-ink-3">The AI&apos;s answer appears here.</p>
        )}
      </div>
    </div>
  );
}
