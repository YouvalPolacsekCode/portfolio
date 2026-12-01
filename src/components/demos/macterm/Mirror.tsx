"use client";

import { useEffect, useReducer, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { MAC_COLS, PHONE_COLS, PROMPT, run, wrap } from "./shell";

type Src = "phone" | "mac";
type Net = "up" | "down" | "reattach";
type S = { lines: string[]; input: string; size: Src; ticking: number | null; hist: string[] };
type A =
  | { t: "chars"; src: Src; s: string }
  | { t: "back" | "enter" | "ctrlc" | "up" | "tab"; src: Src }
  | { t: "tick" };

const ROWS = 13;
const COMMANDS = ["ls", "ls src", "git status", "git log --oneline", "npm test", "tick", "pwd", "whoami", "clear", "help", "claude"];
const cap = (l: string[]) => l.slice(-200);

function reduce(s: S, a: A): S {
  if (a.t === "tick") {
    if (s.ticking === null) return s;
    const n = s.ticking + 1;
    return { ...s, lines: cap([...s.lines, `tick ${n}`]), ticking: n >= 24 ? null : n };
  }
  const size = a.src;
  if (a.t === "ctrlc") {
    if (s.ticking !== null) return { ...s, size, lines: [...s.lines, "^C"], ticking: null, input: "" };
    return { ...s, size, lines: cap([...s.lines, PROMPT + s.input + "^C"]), input: "" };
  }
  if (s.ticking !== null) return { ...s, size }; // a running program owns the line
  switch (a.t) {
    case "chars":
      return { ...s, size, input: (s.input + a.s).slice(0, 120) };
    case "back":
      return { ...s, size, input: Array.from(s.input).slice(0, -1).join("") };
    case "up":
      return { ...s, size, input: s.hist.at(-1) ?? s.input };
    case "tab": {
      const hit = s.input && COMMANDS.find((c) => c.startsWith(s.input) && c !== s.input);
      return { ...s, size, input: hit || s.input };
    }
    case "enter": {
      const cmd = s.input;
      const r = run(cmd);
      const hist = cmd.trim() ? [...s.hist, cmd] : s.hist;
      if ("clear" in r) return { ...s, size, lines: [], input: "", hist };
      if ("tick" in r) return { ...s, size, lines: cap([...s.lines, PROMPT + cmd]), input: "", hist, ticking: 0 };
      return { ...s, size, lines: cap([...s.lines, PROMPT + cmd, ...r.out]), input: "", hist };
    }
  }
}

const START: S = {
  lines: [PROMPT + "git status", "On branch main", "nothing to commit, working tree clean"],
  input: "",
  size: "mac",
  ticking: null,
  hist: ["git status"],
};

/** The rows a client shows: the session wrapped at the session width, seen through a viewport of `view` columns. */
function rowsOf(s: S) {
  const width = s.size === "phone" ? PHONE_COLS : MAC_COLS;
  const logical = s.ticking === null ? [...s.lines, PROMPT + s.input] : s.lines;
  const rows = wrap(logical, width).slice(-ROWS);
  while (rows.length < ROWS) rows.push("");
  return { rows, width };
}

function Term({ s, view, frozen, label }: { s: S; view: number; frozen?: string[] | null; label: string }) {
  const { rows, width } = rowsOf(s);
  const shown = frozen ?? rows;
  const used = Math.min(width, view);
  const lastFilled = frozen ? -1 : (() => {
    const all = wrap(s.ticking === null ? [...s.lines, PROMPT + s.input] : s.lines, width);
    return Math.min(all.length, ROWS) - 1;
  })();
  return (
    <div className="font-guest relative leading-[1.3] text-ink" aria-label={label} role="log">
      {shown.map((r, i) => {
        const text = Array.from(r).slice(0, used).join("");
        const filler = view > width ? "·".repeat(view - width) : "";
        const isPrompt = text.startsWith(PROMPT.trimEnd());
        return (
          <div key={i} className="flex h-[1.3em] whitespace-pre">
            <span style={{ width: `${used}ch` }} className="shrink-0 overflow-hidden">
              {isPrompt ? (
                <>
                  <span className="text-accent-ink">{text.slice(0, PROMPT.length - 2)}</span>
                  {text.slice(PROMPT.length - 2)}
                </>
              ) : (
                text
              )}
              {!frozen && s.ticking === null && i === lastFilled && Array.from(r).length < used && (
                <span aria-hidden className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.15em] bg-ink" />
              )}
            </span>
            {filler && (
              <span aria-hidden className="border-s border-accent ps-[0.1ch] text-rule-strong">
                {filler}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Key({ children, onClick, wide, label }: { children: ReactNode; onClick: () => void; wide?: boolean; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`font-guest h-9 border border-rule-strong bg-paper px-2 text-[0.8rem] text-ink hover:border-ink active:translate-y-px ${wide ? "px-3" : "min-w-9"}`}
    >
      {children}
    </button>
  );
}

export function Mirror() {
  const [s, dispatch] = useReducer(reduce, START);
  const [net, setNet] = useState<Net>("up");
  const [frozen, setFrozen] = useState<string[] | null>(null);
  const [toast, setToast] = useState("");
  const [say, setSay] = useState("");
  const [busy, setBusy] = useState(false);
  const reduceMotion = useReducedMotion();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const ticking = s.ticking !== null;
  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => dispatch({ t: "tick" }), 700);
    return () => clearInterval(id);
  }, [ticking]);

  const blocked = (src: Src) => {
    if (src === "phone" && net !== "up") {
      setToast("Not connected. Input not sent.");
      later(() => setToast(""), 1800);
      return true;
    }
    return false;
  };
  const act = (src: Src, a: A) => {
    if (blocked(src)) return;
    dispatch(a);
    if (a.t === "enter") setSay(`Ran on both screens: ${s.input || "empty line"}`);
  };
  const typeCmd = (src: Src, cmd: string) => {
    if (busy || blocked(src)) return;
    if (reduceMotion) {
      dispatch({ t: "chars", src, s: cmd });
      dispatch({ t: "enter", src });
      setSay(`Ran on both screens: ${cmd}`);
      return;
    }
    setBusy(true);
    Array.from(cmd).forEach((c, i) => later(() => dispatch({ t: "chars", src, s: c }), 45 * i));
    later(() => {
      dispatch({ t: "enter", src });
      setSay(`Ran on both screens: ${cmd}`);
      setBusy(false);
    }, 45 * cmd.length + 120);
  };

  const onKey = (src: Src) => (e: KeyboardEvent<HTMLInputElement>) => {
    const map: Record<string, A["t"]> = { Enter: "enter", Backspace: "back", ArrowUp: "up" };
    if (e.key === "c" && e.ctrlKey) {
      e.preventDefault();
      act(src, { t: "ctrlc", src });
      return;
    }
    const t = map[e.key];
    if (t) {
      e.preventDefault();
      act(src, { t, src } as A);
    }
  };
  const onChange = (src: Src) => (v: string) => v && act(src, { t: "chars", src, s: v });

  const switchNet = () => {
    if (net !== "up") return;
    setFrozen(rowsOf(s).rows);
    setNet("down");
    setSay("Phone lost its connection. The session keeps running on the Mac.");
    later(() => {
      setNet("reattach");
      setFrozen(null);
    }, 2600);
    later(() => {
      setNet("up");
      setSay("Phone reattached to the same session. Nothing was lost.");
    }, 3600);
  };

  const field = (src: Src, label: string) => (
    <input
      aria-label={label}
      value=""
      onChange={(e) => onChange(src)(e.target.value)}
      onKeyDown={onKey(src)}
      autoCapitalize="off"
      autoCorrect="off"
      autoComplete="off"
      spellCheck={false}
      className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
    />
  );

  const sizeNote = s.size === "phone" ? `the phone (${PHONE_COLS} columns)` : `the Mac (${MAC_COLS} columns)`;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="t-label text-ink-2">
          One tmux session · <span className="text-accent-ink">orbit-api</span> · size set by {sizeNote}
        </p>
        <DemoBadge>Simulated shell, demo project. Nothing runs.</DemoBadge>
      </div>

      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        {/* The Mac window: the Terminal.app mirror, another tmux client. */}
        <figure className="min-w-0">
          <div className="border border-ink bg-paper">
            <div className="flex h-7 items-center gap-1.5 border-b border-rule px-3" aria-hidden>
              <span className="size-2.5 rounded-full border border-ink-3" />
              <span className="size-2.5 rounded-full border border-ink-3" />
              <span className="size-2.5 rounded-full border border-ink-3" />
              <span className="t-label ms-3 truncate text-ink-3">Terminal · tmux attach -t orbit-api</span>
            </div>
            {/* Below about 550px the 62-column window scrolls sideways at a readable size instead of shrinking. */}
            <div className="overflow-x-auto overflow-y-hidden focus-within:outline-2 focus-within:outline-offset-[-2px] focus-within:outline-accent-ink" style={{ fontSize: "clamp(12px, calc((100vw - 90px) / 38), 13.5px)" }}>
              <div className="relative w-max min-w-full p-3 md:p-4">
                {field("mac", "Type on the Mac window")}
                <Term s={s} view={MAC_COLS} label="Mac window" />
              </div>
            </div>
          </div>
          <figcaption className="t-label mt-3 text-ink-3">Mac · click and type</figcaption>
        </figure>

        {/* The phone: the PWA, one node-pty running tmux attach. */}
        <figure className="mx-auto w-[min(100%,19rem)]">
          <div className="rounded-[1.4rem] bg-ink p-2">
            <div className="overflow-hidden rounded-[1rem] bg-paper">
              <div className="t-label flex h-7 items-center justify-between border-b border-rule px-3 text-ink-3">
                <span className="text-accent-ink">● orbit-api</span>
                <span>{net === "up" ? "wi-fi" : net === "down" ? "switching" : "cellular"}</span>
              </div>
              <div className="relative overflow-hidden p-2.5 text-[12px] focus-within:outline-2 focus-within:outline-offset-[-2px] focus-within:outline-accent-ink">
                {field("phone", "Type on the phone")}
                <div className={net === "down" ? "opacity-40" : ""}>
                  <Term s={s} view={PHONE_COLS} frozen={frozen} label="Phone screen" />
                </div>
                {net !== "up" && (
                  <div className="pointer-events-none absolute inset-x-2 top-1/2 z-20 -translate-y-1/2 border border-dashed border-ink bg-paper px-3 py-2 text-center">
                    <p className="t-label text-ink">{net === "down" ? "Reconnecting" : "Reattached"}</p>
                    <p className="t-spec mt-1 text-[0.75rem] text-ink-2">{net === "down" ? "retry in 500 ms, then 850 ms" : "same session, nothing lost"}</p>
                  </div>
                )}
                {toast && (
                  <p role="status" className="t-spec absolute inset-x-2 bottom-2 z-20 bg-ink px-2 py-1 text-[0.75rem] text-paper">
                    {toast}
                  </p>
                )}
              </div>
              <div className="grid gap-1.5 border-t border-rule bg-plate p-2" role="group" aria-label="Phone key bar">
                <div className="flex flex-wrap gap-1">
                  <Key onClick={() => act("phone", { t: "tab", src: "phone" })}>tab</Key>
                  <Key onClick={() => act("phone", { t: "ctrlc", src: "phone" })} label="Control C">
                    ^C
                  </Key>
                  <Key onClick={() => act("phone", { t: "up", src: "phone" })} label="Up arrow, previous command">
                    ↑
                  </Key>
                  <Key onClick={() => act("phone", { t: "back", src: "phone" })} label="Backspace">
                    ⌫
                  </Key>
                  <Key onClick={() => act("phone", { t: "enter", src: "phone" })} label="Enter" wide>
                    ⏎
                  </Key>
                </div>
                <div className="flex flex-wrap gap-1">
                  {["ls", "git status", "npm test", "tick"].map((c) => (
                    <Key key={c} wide onClick={() => typeCmd("phone", c)}>
                      {c}
                    </Key>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <figcaption className="t-label mt-3 text-center text-ink-3">Phone · tap a key or type</figcaption>
        </figure>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
        <button type="button" className="btn btn-primary" onClick={switchNet} disabled={net !== "up"}>
          {net === "up" ? "Switch the phone to cellular" : net === "down" ? "Phone offline…" : "Reattaching…"}
        </button>
        <p className="max-w-[52ch] text-ink-2">
          Run <span className="font-guest text-ink">tick</span>, then switch networks: the Mac keeps counting, and the phone comes back to the same session.
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {say}
      </p>
    </div>
  );
}
