"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowCounterClockwise, ArrowUp, Drop, Fire, Lightbulb, Snowflake, Television } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import {
  ROOMS,
  INITIAL_DEVICES,
  INITIAL_OCC,
  roomName,
  parse,
  apply,
  chip,
  doneReply,
  occReply,
  tempReply,
  type HomeDevices,
  type Lang,
  type RoomId,
} from "./engine";

const SUGGEST = [
  "Turn off the living room and cool the bedroom to 23",
  "Dim the office to 30%",
  "Turn on the kids room light",
];

const START = { lang: "en" as Lang, text: "Tap a command, or type your own.", chips: [] as string[] };

const glow = (on: boolean, pct: number) =>
  `color-mix(in oklab, var(--accent) ${on ? Math.round(10 + pct * 0.35) : 0}%, var(--raised))`;

function Room({ id, d, flash }: { id: RoomId; d: HomeDevices[RoomId]; flash: number | null }) {
  const label = [
    roomName(id),
    `lights ${d.light.on ? `${d.light.pct}%` : "off"}`,
    d.ac ? `AC ${d.ac.mode === "off" ? "off" : `${d.ac.mode} ${d.ac.target}°`}` : null,
    d.tv !== undefined ? `TV ${d.tv ? "on" : "off"}` : null,
    d.boiler !== undefined ? `water heater ${d.boiler ? "on" : "off"}` : null,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <li
      aria-label={label}
      className="relative flex min-h-[104px] flex-col justify-between p-3 transition-[background-color] duration-500 motion-reduce:transition-none sm:min-h-[140px] sm:p-4"
      style={{ background: glow(d.light.on, d.light.pct) }}
    >
      <AnimatePresence>
        {flash !== null && (
          <motion.span
            key={flash}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-accent"
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.2, 0, 0, 1] }}
          />
        )}
      </AnimatePresence>
      <span className="relative text-[0.95rem] leading-tight font-[560] sm:text-[1rem]">{roomName(id)}</span>
      <span className="t-spec relative flex flex-wrap gap-x-3 gap-y-1 text-[0.72rem] text-ink-2" aria-hidden>
        <span className="inline-flex items-center gap-1">
          <Lightbulb size={14} weight={d.light.on ? "fill" : "regular"} className={d.light.on ? "text-ink" : ""} />
          {d.light.on ? `${d.light.pct}%` : "off"}
        </span>
        {d.ac && (
          <span className="inline-flex items-center gap-1">
            {d.ac.mode === "heat" ? (
              <Fire size={14} weight="fill" className="text-ink" />
            ) : (
              <Snowflake size={14} weight={d.ac.mode === "off" ? "regular" : "bold"} className={d.ac.mode === "off" ? "" : "text-ink"} />
            )}
            {d.ac.mode === "off" ? "off" : `${d.ac.target}°`}
          </span>
        )}
        {d.tv !== undefined && (
          <span className="inline-flex items-center gap-1">
            <Television size={14} weight={d.tv ? "fill" : "regular"} className={d.tv ? "text-ink" : ""} />
            {d.tv ? "on" : "off"}
          </span>
        )}
        {d.boiler !== undefined && (
          <span className="inline-flex items-center gap-1">
            <Drop size={14} weight={d.boiler ? "fill" : "regular"} className={d.boiler ? "text-ink" : ""} />
            {d.boiler ? "on" : "off"}
          </span>
        )}
      </span>
    </li>
  );
}

/** One input, one floor plan. A sentence goes in, the rooms change. */
export function TalkToHouse() {
  const [dev, setDev] = useState<HomeDevices>(INITIAL_DEVICES);
  const [reply, setReply] = useState(START);
  const [flash, setFlash] = useState<{ ids: RoomId[]; n: number }>({ ids: [], n: 0 });
  const [text, setText] = useState("");

  const say = (raw: string) => {
    const t = raw.trim();
    if (!t) return;
    const it = parse(t);
    if (it.kind === "do") {
      const next = apply(dev, it.actions);
      setDev(next);
      setFlash((f) => ({ ids: [...new Set(it.actions.map((a) => a.room))], n: f.n + 1 }));
      setReply({ lang: it.lang, text: doneReply(it.actions, it.notes, it.lang, next), chips: it.actions.slice(0, 6).map((a) => chip(a, it.lang, next)) });
    } else if (it.kind === "ask") {
      setFlash((f) => ({ ids: it.rooms, n: f.n + 1 }));
      setReply({ lang: it.lang, text: it.topic === "temp" ? tempReply(it.rooms, dev, it.lang) : occReply(it.rooms, INITIAL_OCC, it.lang), chips: [] });
    } else {
      setReply({ lang: "en", text: "This demo knows rooms and devices: try lights, AC or TV in a room.", chips: [] });
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    say(text);
    setText("");
  };

  const reset = () => {
    setDev(INITIAL_DEVICES);
    setReply(START);
    setFlash((f) => ({ ids: [], n: f.n + 1 }));
  };

  const he = reply.lang === "he";

  return (
    <div className="border border-rule bg-paper">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
        <DemoBadge>Demo home</DemoBadge>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-9 items-center gap-1.5 border border-rule-strong px-3 text-[0.82rem] font-[520] text-ink transition-colors hover:border-ink"
        >
          <ArrowCounterClockwise size={15} aria-hidden /> Reset
        </button>
      </div>

      <div className="p-3 sm:p-5">
        <ul aria-label="Floor plan" className="grid grid-cols-2 gap-[3px] border-[3px] border-ink bg-ink sm:grid-cols-3">
          {ROOMS.map((r) => (
            <Room key={r.id} id={r.id} d={dev[r.id]} flash={flash.ids.includes(r.id) ? flash.n : null} />
          ))}
        </ul>

        <div aria-live="polite" lang={reply.lang} dir={he ? "rtl" : "ltr"} className="mt-4 min-h-[3.5rem]">
          <p className="text-[1rem] leading-snug text-ink">
            <span className="t-label me-2 text-[0.65rem] text-ink-3">Ziggy</span>
            {reply.text}
          </p>
          {reply.chips.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {reply.chips.map((c) => (
                <li key={c} className="t-spec border border-rule-strong px-2 py-0.5 text-[0.72rem] text-ink">
                  ✓ {c}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-rule p-3 sm:p-5">
        <ul className="flex flex-wrap gap-1.5" aria-label="Try a command">
          {SUGGEST.map((s) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => say(s)}
                className="border border-rule-strong px-2.5 py-1.5 text-start text-[0.85rem] leading-snug text-ink transition-colors hover:border-ink hover:bg-raised"
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="mt-3 flex gap-2">
          <label htmlFor="ziggy-say" className="sr-only">
            Talk to the house
          </label>
          <input
            id="ziggy-say"
            dir="auto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Turn on the kitchen light"
            autoComplete="off"
            className="h-11 min-w-0 flex-1 border border-rule-strong bg-raised px-3 text-[0.95rem] text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-signal"
          />
          <button type="submit" aria-label="Send" className="inline-flex size-11 shrink-0 items-center justify-center bg-accent text-on-signal transition-transform active:translate-y-px">
            <ArrowUp size={18} weight="bold" aria-hidden />
          </button>
        </form>
      </div>
    </div>
  );
}
