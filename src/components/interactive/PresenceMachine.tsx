"use client";

import { useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";

/**
 * Door-aware room presence, side by side with the plain OR it replaced.
 *
 * Rules ported from services/room_presence_engine.py:
 *   - Door opens                             -> occupied immediately
 *   - Motion sustains it, open or closed
 *   - Door closed + motion AFTER the close    -> latched until the door opens
 *   - Door closed + no motion within grace    -> clear (you left and shut it)
 *   - Door open + quiet for the clear delay   -> clear
 * Real constants: clear delay 30s, walk-out grace 120s.
 *
 * The comparison column is the thing worth showing. Both engines see exactly
 * the same events; only one of them keeps the light on while you shower.
 */

type Ev = "open" | "close" | "motion" | "wait";

interface Snapshot {
  ev: Ev;
  label: string;
  /** door-aware engine */
  smart: "occupied" | "latched" | "clear";
  /** plain OR of door + motion */
  or: "occupied" | "clear";
  note?: string;
}

const EV_LABEL: Record<Ev, string> = {
  open: "Door opens",
  close: "Door closes",
  motion: "Motion",
  wait: "Two minutes pass",
};

interface State {
  doorOpen: boolean;
  motionSinceClose: boolean;
  motionRecent: boolean;
  smart: "occupied" | "latched" | "clear";
}

const START: State = {
  doorOpen: false,
  motionSinceClose: false,
  motionRecent: false,
  smart: "clear",
};

function step(s: State, ev: Ev): { next: State; note?: string } {
  const n: State = { ...s };

  switch (ev) {
    case "open":
      n.doorOpen = true;
      n.motionSinceClose = false;
      n.smart = "occupied";
      return { next: n, note: "An opening door is someone crossing it." };

    case "close":
      n.doorOpen = false;
      n.motionSinceClose = false;
      // Closing alone proves nothing yet. The grace window decides.
      n.smart = s.smart === "clear" ? "clear" : "occupied";
      return {
        next: n,
        note: "Nothing is decided yet. The next two minutes decide.",
      };

    case "motion":
      n.motionRecent = true;
      if (!s.doorOpen) {
        n.motionSinceClose = true;
        n.smart = "latched";
        return {
          next: n,
          note: "Motion after the door closed. Someone is inside with the door shut, so the room latches.",
        };
      }
      n.smart = "occupied";
      return { next: n };

    case "wait":
      n.motionRecent = false;
      if (s.smart === "latched") {
        // The latch has no timer. This is the whole point.
        return {
          next: n,
          note: "Latched, so no timer runs. Nobody showers into darkness.",
        };
      }
      if (!s.doorOpen && !s.motionSinceClose) {
        n.smart = "clear";
        return {
          next: n,
          note: "Door shut, no motion since. You left and pulled it closed behind you.",
        };
      }
      if (s.doorOpen) {
        n.smart = "clear";
        return { next: n, note: "Door open and quiet. Room reads empty." };
      }
      return { next: n };
  }
}

/** The plain OR the engine replaced: door open OR motion in the last window. */
function orView(s: State): "occupied" | "clear" {
  return s.doorOpen || s.motionRecent ? "occupied" : "clear";
}

const SHOWER: Ev[] = ["open", "close", "motion", "wait", "wait"];

export function PresenceMachine() {
  const [log, setLog] = useState<Snapshot[]>([]);
  const [state, setState] = useState<State>(START);

  const push = (ev: Ev) => {
    const { next, note } = step(state, ev);
    setState(next);
    setLog((l) => [
      ...l,
      {
        ev,
        label: EV_LABEL[ev],
        smart: next.smart,
        or: orView(next),
        note,
      },
    ]);
  };

  const reset = () => {
    setState(START);
    setLog([]);
  };

  const runShower = () => {
    let s = START;
    const out: Snapshot[] = [];
    for (const ev of SHOWER) {
      const { next, note } = step(s, ev);
      s = next;
      out.push({ ev, label: EV_LABEL[ev], smart: s.smart, or: orView(s), note });
    }
    setState(s);
    setLog(out);
  };

  const last = log[log.length - 1];

  return (
    <div className="border border-rule bg-raised">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <div>
          <p className="kicker">Room presence, both engines</p>
          <p className="mt-1 text-[0.8125rem] text-muted">
            Send the same events to each and compare.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={runShower}
            className="rounded-full bg-accent px-4 py-1.5 text-[0.8125rem] font-medium text-accent-ink transition-transform active:scale-[0.97]"
          >
            Replay the shower
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset the simulation"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-rule-strong text-muted transition-colors hover:text-ink active:scale-[0.97]"
          >
            <ArrowCounterClockwise aria-hidden size={15} />
          </button>
        </div>
      </div>

      {/* live state */}
      <div className="grid gap-px border-b border-rule bg-rule sm:grid-cols-2">
        <Panel
          title="Plain OR of the sensors"
          value={last ? last.or : "clear"}
          bad={last?.or === "clear" && last?.smart !== "clear"}
        />
        <Panel
          title="Door-aware state machine"
          value={last ? last.smart : "clear"}
        />
      </div>

      {/* controls */}
      <div className="flex flex-wrap gap-2 px-5 py-4">
        {(["open", "close", "motion", "wait"] as Ev[]).map((ev) => (
          <button
            key={ev}
            type="button"
            onClick={() => push(ev)}
            className="rounded-full border border-rule-strong px-3.5 py-1.5 text-[0.8125rem] text-ink transition-colors hover:bg-band active:scale-[0.97]"
          >
            {EV_LABEL[ev]}
          </button>
        ))}
      </div>

      {/* log */}
      <div className="border-t border-rule px-5 py-4">
        {log.length === 0 ? (
          <p className="py-6 text-center text-[0.875rem] text-faint">
            No events yet. Press an event, or replay the shower.
          </p>
        ) : (
          <ol className="grid gap-3">
            {log.map((s, i) => (
              <li key={i} className="grid gap-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="num text-[0.6875rem] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.875rem] font-medium text-ink">
                    {s.label}
                  </span>
                  <span className="font-mono text-[0.6875rem] text-faint">
                    OR: {s.or} · machine: {s.smart}
                  </span>
                </div>
                {s.note && (
                  <p className="pl-8 text-[0.8125rem] leading-relaxed text-muted">
                    {s.note}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}

        {last && last.or === "clear" && last.smart === "latched" && (
          <p className="mt-5 border-l-2 border-accent bg-accent-wash px-4 py-3 text-[0.875rem] leading-relaxed text-ink">
            This is the failure. The OR says the room is empty, so the lights go
            out. The person is standing in the shower with the door shut.
          </p>
        )}
      </div>
    </div>
  );
}

function Panel({
  title,
  value,
  bad = false,
}: {
  title: string;
  value: string;
  bad?: boolean;
}) {
  return (
    <div className="bg-raised px-5 py-5">
      <p className="text-[0.75rem] text-muted">{title}</p>
      <p
        className={`display mt-1.5 text-[1.5rem] ${
          bad ? "text-accent" : "text-ink"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
