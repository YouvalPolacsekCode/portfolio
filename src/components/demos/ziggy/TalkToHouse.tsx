"use client";

import { useEffect, useReducer, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowCounterClockwise, ArrowUp, Drop, Fire, Lightbulb, Snowflake, Television } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import {
  ROOMS,
  INITIAL_DEVICES,
  INITIAL_OCC,
  START_TIME,
  REASON,
  room,
  roomName,
  parse,
  apply,
  chip,
  doneReply,
  occReply,
  tempReply,
  onSensor,
  onTick,
  plainOr,
  sources,
  clock,
  MISS,
  CLARIFY,
  type Automation,
  type Bundle,
  type HomeDevices,
  type HomeOcc,
  type Lang,
  type OccState,
  type RoomId,
  type SensorEvent,
} from "./engine";

/* ------------------------------------------------------------------ state */

interface Msg {
  id: number;
  from: "you" | "ziggy" | "event";
  lang: Lang;
  text: string;
  chips?: string[];
  bundle?: Bundle;
  status?: "open" | "accepted" | "discarded";
}

interface S {
  now: number;
  dev: HomeDevices;
  occ: HomeOcc;
  msgs: Msg[];
  autos: Automation[];
  sel: RoomId;
  flash: { ids: RoomId[]; n: number };
  seq: number;
}

type A =
  | { t: "say"; text: string }
  | { t: "sensor"; room: RoomId; ev: SensorEvent }
  | { t: "wait"; s: number }
  | { t: "item"; msg: number; item: string }
  | { t: "timeout"; msg: number; item: string; d: number }
  | { t: "accept"; msg: number }
  | { t: "discard"; msg: number }
  | { t: "select"; room: RoomId }
  | { t: "scenario"; name: "shower" | "walkout" }
  | { t: "reset" };

const GREETING: Msg = {
  id: 0,
  from: "ziggy",
  lang: "en",
  text: "Good evening. Someone is in the living room, the office desk lamp is on, and I can't see into the office. Ask me to change something, or ask who is where.",
};

const SEED: Msg[] = [
  GREETING,
  { id: 1, from: "you", lang: "he", text: "יש מישהו בחדר הילדים?" },
  { id: 2, from: "ziggy", lang: "he", text: occReply(["kids"], INITIAL_OCC, "he") },
];

const INITIAL: S = {
  now: START_TIME,
  dev: INITIAL_DEVICES,
  occ: INITIAL_OCC,
  msgs: SEED,
  autos: [],
  sel: "living",
  flash: { ids: [], n: 0 },
  seq: SEED.length,
};

function push(s: S, m: Omit<Msg, "id">): S {
  return { ...s, msgs: [...s.msgs, { ...m, id: s.seq }], seq: s.seq + 1 };
}

/** Move the clock, expire timers, then run any automation whose trigger came true. */
function advance(s: S, to: number): S {
  const occ = { ...s.occ };
  for (const r of ROOMS) occ[r.id] = onTick(occ[r.id], to);
  let n: S = { ...s, now: to, occ };
  const fired: RoomId[] = [];
  const autos = n.autos.map((a) => {
    if (a.kind !== "smart") return a;
    const o = occ[a.room];
    const due = o.state === "empty" && o.since >= a.created && o.since + a.timeout * 60 <= to && a.firedSince !== o.since;
    if (!due) return a;
    const d = n.dev[a.room];
    const anyOn = d.light.on || (a.acToo && d.ac && d.ac.mode !== "off");
    if (!anyOn) return { ...a, firedSince: o.since };
    n = {
      ...n,
      dev: apply(n.dev, [
        { room: a.room, device: "light", op: "off" },
        ...(a.acToo && d.ac ? [{ room: a.room, device: "ac" as const, op: "off" as const }] : []),
      ]),
    };
    fired.push(a.room);
    n = push(n, {
      from: "event",
      lang: "en",
      text: `${clock(o.since + a.timeout * 60, false)} · "${a.name}" ran: the ${room(a.room).en} has been empty for ${a.timeout} min, lights off${a.acToo && d.ac ? " and AC off" : ""}.`,
    });
    return { ...a, firedSince: o.since };
  });
  n = { ...n, autos };
  if (fired.length) n.flash = { ids: fired, n: n.flash.n + 1 };
  return n;
}

function sensor(s: S, id: RoomId, ev: SensorEvent, at = s.now): S {
  const occ = { ...s.occ, [id]: onSensor(room(id), s.occ[id], ev, at) };
  return { ...s, occ };
}

function reduce(s: S, a: A): S {
  switch (a.t) {
    case "reset":
      return { ...INITIAL, flash: { ids: [], n: s.flash.n + 1 }, seq: s.seq + SEED.length, msgs: SEED.map((m, i) => ({ ...m, id: s.seq + i })) };
    case "select":
      return { ...s, sel: a.room };
    case "wait":
      return advance(s, s.now + a.s);
    case "sensor":
      return { ...sensor(s, a.room, a.ev), sel: a.room };
    case "scenario": {
      let n: S = { ...s, sel: "bathroom" };
      const t = s.now;
      n = advance(sensor(n, "bathroom", "door_open", t), t + 4);
      n = { ...n, dev: apply(n.dev, [{ room: "bathroom", device: "light", op: "pct", value: 100 }]) };
      n = advance(sensor(n, "bathroom", "door_close", t + 4), t + 8);
      if (a.name === "shower") n = advance(sensor(n, "bathroom", "motion", t + 20), t + 20);
      n = advance(n, t + 8 + 125);
      n = push(n, {
        from: "event",
        lang: "en",
        text:
          a.name === "shower"
            ? "Shower: the door opened and closed, the light went on, something moved inside, then 2 minutes passed. The bathroom stays occupied, latched. A plain OR of the same sensors already reads empty, and would put the light out."
            : "Walk out: the door opened and closed behind someone, then nothing moved for the 2-minute grace. The bathroom is empty.",
        });
      return { ...n, flash: { ids: ["bathroom"], n: n.flash.n + 1 } };
    }
    case "say": {
      const text = a.text.trim();
      if (!text) return s;
      const it = parse(text);
      let n = push(s, { from: "you", lang: it.lang, text });
      switch (it.kind) {
        case "do": {
          const dev = apply(n.dev, it.actions);
          const ids = [...new Set(it.actions.map((x) => x.room))];
          n = push({ ...n, dev, flash: { ids, n: n.flash.n + 1 }, sel: ids[0] ?? n.sel }, {
            from: "ziggy",
            lang: it.lang,
            text: doneReply(it.actions, it.notes, it.lang, dev),
            chips: it.actions.slice(0, 6).map((x) => chip(x, it.lang, dev)),
          });
          return n;
        }
        case "ask": {
          const text2 = it.topic === "temp" ? tempReply(it.rooms, n.dev, it.lang) : occReply(it.rooms, n.occ, it.lang);
          return push({ ...n, sel: it.rooms[0] ?? n.sel, flash: { ids: it.rooms, n: n.flash.n + 1 } }, { from: "ziggy", lang: it.lang, text: text2 });
        }
        case "bundle":
          return push(
            { ...n, sel: it.bundle.room },
            {
              from: "ziggy",
              lang: it.lang,
              text: it.lang === "he" ? "הנה הצעה. שום דבר לא נוצר עד שתאשרו." : "Here's a setup for that. Nothing is created until you accept.",
              bundle: it.bundle,
              status: "open",
            },
          );
        case "clarify":
          return push(n, { from: "ziggy", lang: it.lang, text: CLARIFY[it.lang] });
        case "miss":
          return push(n, { from: "ziggy", lang: it.lang, text: MISS[it.lang] });
      }
      return n;
    }
    case "item":
    case "timeout": {
      const msgs = s.msgs.map((m) => {
        if (m.id !== a.msg || !m.bundle) return m;
        const items = m.bundle.items.map((i) => {
          if (i.id !== a.item) return i;
          if (a.t === "item") return { ...i, included: !i.included };
          return { ...i, timeout: Math.max(1, Math.min(30, (i.timeout ?? 1) + a.d)) };
        });
        return { ...m, bundle: { ...m.bundle, items } };
      });
      return { ...s, msgs };
    }
    case "discard": {
      const m = s.msgs.find((x) => x.id === a.msg);
      if (!m) return s;
      const n = { ...s, msgs: s.msgs.map((x) => (x.id === a.msg ? { ...x, status: "discarded" as const } : x)) };
      return push(n, { from: "ziggy", lang: m.lang, text: m.lang === "he" ? "בוטל. שום דבר לא נוצר." : "Discarded. Nothing was created." });
    }
    case "accept": {
      const m = s.msgs.find((x) => x.id === a.msg);
      if (!m?.bundle || m.bundle.lint) return s;
      const b = m.bundle;
      const inc = b.items.filter((i) => i.included);
      if (!inc.length) return s;
      const auto: Automation = {
        id: `a${s.seq}`,
        kind: b.kind,
        room: b.room,
        name: b.kind === "smart" ? `Smart room: ${b.room === "kids" ? "kids room" : room(b.room).en}` : "Pre-cool the bedroom",
        timeout: inc.find((i) => i.id === "lights")?.timeout ?? 1,
        acToo: !!inc.find((i) => i.id === "ac"),
        created: s.now,
        firedSince: null,
      };
      const lightsIncluded = b.kind !== "smart" || inc.some((i) => i.id === "lights");
      const n: S = {
        ...s,
        autos: lightsIncluded ? [...s.autos.filter((x) => !(x.kind === b.kind && x.room === b.room)), auto] : s.autos,
        msgs: s.msgs.map((x) => (x.id === a.msg ? { ...x, status: "accepted" as const } : x)),
      };
      const count = inc.length + (b.voice ? 1 : 0);
      return push(n, {
        from: "ziggy",
        lang: m.lang,
        text:
          m.lang === "he"
            ? count === 1
              ? "נוצרה אוטומציה אחת, מקומית על הרכזת. היא תמשיך לעבוד גם בלי אינטרנט."
              : `נוצרו ${count} פריטים, מקומית על הרכזת. הם ימשיכו לעבוד גם בלי אינטרנט.`
            : `Created ${count} ${count === 1 ? "automation" : "items"}, compiled into the hub's own automations. They keep working without the internet.`,
      });
    }
  }
}

/* --------------------------------------------------------------- UI bits */

const SUGGEST: { text: string; lang: Lang }[] = [
  { text: "Turn off the living room and cool the bedroom to 23", lang: "en" },
  { text: "Is anyone in the office?", lang: "en" },
  { text: "Turn off the bathroom light when it's empty", lang: "en" },
  { text: "Dim the office to 30%", lang: "en" },
  { text: "תכבה את הסלון ותקרר את חדר השינה ל-23", lang: "he" },
  { text: "יש מישהו בחדר הילדים?", lang: "he" },
  { text: "תבנה לי אוטומציה שמקררת את חדר השינה לפני השינה", lang: "he" },
];

const STATE_LABEL: Record<OccState, string> = { occupied: "Occupied", empty: "Empty", unknown: "Unknown" };

function Marker({ state, className = "" }: { state: OccState; className?: string }) {
  const box =
    state === "occupied" ? "bg-ink border-ink" : state === "empty" ? "border-ink" : "border-dashed border-ink-3";
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span aria-hidden className={`inline-flex size-2.5 shrink-0 items-center justify-center border ${box}`} />
      <span className={state === "unknown" ? "text-ink-2" : "text-ink"}>{STATE_LABEL[state]}</span>
    </span>
  );
}

const glow = (on: boolean, pct: number) =>
  `color-mix(in oklab, var(--accent) ${on ? Math.round(8 + pct * 0.3) : 0}%, var(--raised))`;

function RoomTile({ id, s, dispatch }: { id: RoomId; s: S; dispatch: (a: A) => void }) {
  const r = room(id);
  const d = s.dev[id];
  const o = s.occ[id];
  const sel = s.sel === id;
  const flashing = s.flash.ids.includes(id);
  const label = [
    `${roomName(id)}: ${STATE_LABEL[o.state].toLowerCase()}`,
    `lights ${d.light.on ? `${d.light.pct}%` : "off"}`,
    d.ac ? `AC ${d.ac.mode === "off" ? "off" : `${d.ac.mode} ${d.ac.target}°`}` : null,
    d.tv !== undefined ? `TV ${d.tv ? "on" : "off"}` : null,
    d.boiler !== undefined ? `water heater ${d.boiler ? "on" : "off"}` : null,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <button
      type="button"
      onClick={() => dispatch({ t: "select", room: id })}
      aria-pressed={sel}
      aria-label={label}
      className={`relative flex min-h-[112px] flex-col justify-between p-3 text-left transition-[background-color] duration-500 sm:min-h-[150px] sm:p-4 lg:min-h-[178px]`}
      style={{ background: glow(d.light.on, d.light.pct) }}
    >
      {sel && <span aria-hidden className="pointer-events-none absolute inset-0 outline-2 -outline-offset-2 outline-ink" />}
      <AnimatePresence>
        {flashing && (
          <motion.span
            key={s.flash.n}
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-accent"
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.2, 0, 0, 1] }}
          />
        )}
      </AnimatePresence>
      <span className="relative flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <span className="text-[0.9rem] leading-tight font-[560] sm:text-[1rem]">
          {roomName(id)}
          <span lang="he" dir="rtl" className="ml-2 hidden text-[0.85rem] font-normal text-ink-2 sm:inline">
            {r.he}
          </span>
        </span>
        <Marker state={o.state} className="t-spec text-[0.72rem]" />
      </span>
      <span className="t-spec relative flex flex-wrap gap-x-3 gap-y-1 text-[0.72rem] text-ink-2" aria-hidden>
        <span className="inline-flex items-center gap-1">
          <Lightbulb size={14} weight={d.light.on ? "fill" : "regular"} className={d.light.on ? "text-ink" : ""} />
          {d.light.on ? `${d.light.pct}%` : "off"}
        </span>
        {d.ac && (
          <span className="inline-flex items-center gap-1">
            {d.ac.mode === "heat" ? <Fire size={14} weight="fill" className="text-ink" /> : <Snowflake size={14} weight={d.ac.mode === "off" ? "regular" : "bold"} className={d.ac.mode === "off" ? "" : "text-ink"} />}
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
        {r.temp && <span>{r.temp}°</span>}
      </span>
    </button>
  );
}

const btn =
  "inline-flex h-9 items-center gap-1.5 border border-rule-strong bg-paper px-3 text-[0.82rem] font-[520] text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-rule-strong";

function Inspector({ s, dispatch }: { s: S; dispatch: (a: A) => void }) {
  const id = s.sel;
  const r = room(id);
  const o = s.occ[id];
  const src = sources(r, o, s.now);
  const or = plainOr(r, o, s.now);
  const has = src.length > 0;
  const pending = o.pending;
  return (
    <section aria-label={`How Ziggy knows: ${roomName(id)}`} className="border-t border-rule bg-paper p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-[1.05rem] font-[560]">
          How Ziggy knows <span className="text-ink-2">· {roomName(id)}</span>
        </h3>
        <Marker state={o.state} className="t-spec" />
      </div>
      <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-snug text-ink">
        {REASON[o.reason].en}
        {o.state !== "unknown" && <span className="text-ink-2"> Since {clock(o.since)}.</span>}
      </p>
      {pending && (
        <p className="t-spec mt-1.5 text-ink-2">
          {pending.kind === "walkout"
            ? `Decides at ${clock(pending.at)}: empty, unless something moves inside first.`
            : pending.kind === "init"
              ? `Decides at ${clock(pending.at)}, after one clear delay of fresh readings.`
              : `Clears at ${clock(pending.at)} unless something moves.`}
        </p>
      )}

      {has ? (
        <ul className={`mt-4 grid gap-px border border-rule bg-rule ${src.length > 1 ? "sm:grid-cols-2" : ""} ${src.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {src.map((x) => (
            <li key={x.name} className="flex items-center justify-between gap-3 bg-raised px-3 py-2 text-[0.85rem]">
              <span className="text-ink">{x.name}</span>
              <span className={`t-spec text-[0.75rem] ${x.tone === "active" ? "text-ink" : "text-ink-2"}`}>
                {x.tone === "active" && <span aria-hidden className="me-1.5 inline-block size-1.5 bg-accent align-middle" />}
                {x.status}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 border border-dashed border-rule-strong px-3 py-2 text-[0.85rem] text-ink-2">
          No door, motion or presence sensor here. The old boolean model read rooms like this as empty, so &quot;lights off
          when empty&quot; would fire on whoever was sitting in it.
        </p>
      )}

      {has && or !== o.state && (
        <p className="mt-3 border-s-2 border-accent bg-accent-wash px-3 py-2 text-[0.88rem] leading-snug text-ink">
          A plain OR of these sensors would say <strong className="font-[600]">{or}</strong> right now.
          {o.latched ? " Someone is behind a closed door and still, so the light would go out on them." : ""}
          {o.offline ? " A dead sensor is not an empty room." : ""}
        </p>
      )}

      {has && (
        <div className="mt-4 flex flex-wrap gap-2">
          {r.sensors.mmwave && (
            <button type="button" className={btn} disabled={o.offline} onClick={() => dispatch({ t: "sensor", room: id, ev: o.presence ? "presence_off" : "presence_on" })}>
              {o.presence ? "Person leaves" : "Person sits down"}
            </button>
          )}
          {r.sensors.door && (
            <button type="button" className={btn} disabled={o.offline} onClick={() => dispatch({ t: "sensor", room: id, ev: o.doorOpen ? "door_close" : "door_open" })}>
              {o.doorOpen ? "Close door" : "Open door"}
            </button>
          )}
          {r.sensors.motion && (
            <button type="button" className={btn} disabled={o.offline} onClick={() => dispatch({ t: "sensor", room: id, ev: "motion" })}>
              Motion
            </button>
          )}
          <button type="button" className={btn} onClick={() => dispatch({ t: "sensor", room: id, ev: o.offline ? "replug" : "unplug" })}>
            {o.offline ? "Reconnect sensors" : "Sensors drop off"}
          </button>
        </div>
      )}
      {id === "bathroom" && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={btn} onClick={() => dispatch({ t: "scenario", name: "shower" })}>
            Play: someone showers
          </button>
          <button type="button" className={btn} onClick={() => dispatch({ t: "scenario", name: "walkout" })}>
            Play: someone walks out
          </button>
        </div>
      )}
      {id !== "bathroom" && (
        <p className="mt-3 text-[0.82rem] text-ink-2">
          Try the bathroom: it has a door sensor, so it runs the latch.{" "}
          <button type="button" className="link" onClick={() => dispatch({ t: "select", room: "bathroom" })}>
            Open the bathroom
          </button>
        </p>
      )}
    </section>
  );
}

const BUNDLE_UI = {
  en: { preview: "Automation bundle preview", included: "Included", timeout: "Timeout", min: "min", voice: "Voice command", discard: "Discard", accept: "Accept & create", lint: "Ziggy's check" },
  he: { preview: "תצוגה מקדימה של אוטומציה", included: "כלול", timeout: "השהיה", min: "דק׳", voice: "פקודה קולית", discard: "ביטול", accept: "אישור ויצירה", lint: "הבדיקה של זיגי" },
};

function BundleCard({ m, dispatch }: { m: Msg; dispatch: (a: A) => void }) {
  const b = m.bundle!;
  const L = BUNDLE_UI[b.lang];
  const open = m.status === "open";
  const none = !b.items.some((i) => i.included);
  return (
    <div
      lang={b.lang}
      dir={b.lang === "he" ? "rtl" : "ltr"}
      className={`mt-2 border border-rule-strong bg-paper ${open ? "" : "opacity-70"}`}
    >
      <div className="border-b border-rule px-3 py-2">
        <p className="t-spec text-[0.72rem] text-ink-2">{L.preview}</p>
        <p className="mt-0.5 font-[580]">{b.name}</p>
        <p className="mt-1 text-[0.84rem] leading-snug text-ink-2">{b.rationale}</p>
      </div>
      <ul className="divide-y divide-rule">
        {b.items.map((i) => (
          <li key={i.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5">
            <label className="flex min-w-0 flex-1 basis-full cursor-pointer items-start gap-2.5 sm:basis-auto">
              <input
                type="checkbox"
                checked={i.included}
                disabled={!open}
                onChange={() => dispatch({ t: "item", msg: m.id, item: i.id })}
                className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
              />
              <span className="min-w-0">
                <span className="block text-[0.9rem] leading-snug text-ink">{i.label}</span>
                <span className="block text-[0.78rem] text-ink-2">{i.detail}</span>
              </span>
            </label>
            {i.timeout !== undefined && (
              <span className="ms-6.5 flex items-center gap-1 sm:ms-0" role="group" aria-label={L.timeout}>
                <span className="text-[0.78rem] text-ink-2">{L.timeout}</span>
                <button
                  type="button"
                  disabled={!open || i.timeout <= 1}
                  onClick={() => dispatch({ t: "timeout", msg: m.id, item: i.id, d: -1 })}
                  className="size-7 border border-rule-strong text-ink disabled:opacity-40"
                  aria-label="Shorter timeout"
                >
                  −
                </button>
                <span className="num w-12 text-center text-[0.85rem]" aria-live="polite">
                  {i.timeout} {L.min}
                </span>
                <button
                  type="button"
                  disabled={!open}
                  onClick={() => dispatch({ t: "timeout", msg: m.id, item: i.id, d: 1 })}
                  className="size-7 border border-rule-strong text-ink disabled:opacity-40"
                  aria-label="Longer timeout"
                >
                  +
                </button>
              </span>
            )}
          </li>
        ))}
        {b.voice && (
          <li className="px-3 py-2.5 text-[0.84rem]">
            <span className="text-ink-2">{L.voice}: </span>
            <span className="text-ink">{b.voice}</span>
          </li>
        )}
      </ul>
      {b.lint && (
        <p className="border-t border-rule bg-accent-wash px-3 py-2 text-[0.84rem] leading-snug text-ink">
          <strong className="font-[600]">{L.lint}:</strong> {b.lint}
        </p>
      )}
      {open && (
        <div className="flex gap-2 border-t border-rule p-2.5">
          <button type="button" onClick={() => dispatch({ t: "discard", msg: m.id })} className={`${btn} flex-1 justify-center`}>
            {L.discard}
          </button>
          <button
            type="button"
            disabled={!!b.lint || none}
            onClick={() => dispatch({ t: "accept", msg: m.id })}
            className="inline-flex h-9 flex-1 items-center justify-center border border-ink bg-ink px-3 text-[0.82rem] font-[560] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-on-signal disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink disabled:hover:bg-ink disabled:hover:text-paper"
          >
            {L.accept}
          </button>
        </div>
      )}
    </div>
  );
}

function Message({ m, dispatch }: { m: Msg; dispatch: (a: A) => void }) {
  const he = m.lang === "he";
  if (m.from === "event")
    return (
      <li className="t-spec border-s-2 border-accent bg-raised px-3 py-2 text-[0.75rem] leading-relaxed text-ink-2">{m.text}</li>
    );
  const you = m.from === "you";
  return (
    <motion.li
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      className={`flex ${you ? "justify-end" : "justify-start"}`}
    >
      <div className={`max-w-[92%] ${you ? "" : "w-full"}`}>
        <div
          lang={m.lang}
          dir={he ? "rtl" : "ltr"}
          className={`px-3 py-2 text-[0.92rem] leading-snug ${you ? "bg-ink text-paper" : "border border-rule bg-raised text-ink"}`}
        >
          {!you && <span className="t-label me-2 text-[0.65rem] text-ink-3">Ziggy</span>}
          {m.text}
        </div>
        {m.chips && m.chips.length > 0 && (
          <ul lang={m.lang} dir={he ? "rtl" : "ltr"} className="mt-1.5 flex flex-wrap gap-1.5">
            {m.chips.map((c) => (
              <li key={c} className="t-spec border border-rule-strong px-2 py-0.5 text-[0.72rem] text-ink">
                ✓ {c}
              </li>
            ))}
          </ul>
        )}
        {m.bundle && <BundleCard m={m} dispatch={dispatch} />}
      </div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ main */

export function TalkToHouse() {
  const [s, dispatch] = useReducer(reduce, INITIAL);
  const [text, setText] = useState("");
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [s.msgs.length]);

  const last = [...s.msgs].reverse().find((m) => m.from !== "you");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    dispatch({ t: "say", text });
    setText("");
  };

  return (
    <div className="border border-rule bg-paper">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-[580]">Demo Home</p>
          <DemoBadge>Demo home. Every room and device is fictional.</DemoBadge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="t-spec num me-1 text-ink" aria-label={`Demo clock ${clock(s.now)}`}>
            {clock(s.now)}
          </span>
          <button type="button" className={btn} onClick={() => dispatch({ t: "wait", s: 30 })}>
            +30 s
          </button>
          <button type="button" className={btn} onClick={() => dispatch({ t: "wait", s: 120 })}>
            +2 min
          </button>
          <button type="button" className={btn} onClick={() => dispatch({ t: "reset" })} aria-label="Reset the demo home">
            <ArrowCounterClockwise size={15} aria-hidden /> Reset
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Plan */}
        <div className="min-w-0 lg:col-span-7 lg:row-start-1">
          <div className="p-3 sm:p-5">
            <div className="grid grid-cols-2 gap-[3px] border-[3px] border-ink bg-ink lg:grid-cols-[1.45fr_1fr_1fr]">
              {ROOMS.map((r) => (
                <RoomTile key={r.id} id={r.id} s={s} dispatch={dispatch} />
              ))}
            </div>
            <p className="t-spec mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.72rem] text-ink-2">
              <Marker state="occupied" /> <Marker state="empty" /> <Marker state="unknown" />
              <span>Room colour = light level. Select a room to see how Ziggy knows.</span>
            </p>
          </div>
        </div>

        {/* Chat */}
        <div className="flex min-w-0 flex-col border-t border-rule lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:min-h-[520px] lg:border-t-0 lg:border-s">
          <div className="relative h-[380px] min-h-0 lg:h-auto lg:flex-1">
            <div ref={list} className="absolute inset-0 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4">
              <ol className="grid gap-3" aria-label="Conversation">
                {s.msgs.map((m) => (
                  <Message key={m.id} m={m} dispatch={dispatch} />
                ))}
              </ol>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {last?.text}
          </p>
          <div className="border-t border-rule p-3 sm:p-4">
            <ul className="scroll-x -mx-3 flex gap-1.5 px-3 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Suggestions">
              {SUGGEST.map((x) => (
                <li key={x.text}>
                  <button
                    type="button"
                    lang={x.lang}
                    dir={x.lang === "he" ? "rtl" : "ltr"}
                    onClick={() => dispatch({ t: "say", text: x.text })}
                    className="border border-rule-strong px-2.5 py-1 text-start text-[0.8rem] leading-snug whitespace-nowrap text-ink transition-colors hover:border-ink hover:bg-raised sm:whitespace-normal"
                  >
                    {x.text}
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={submit} className="mt-3 flex gap-2">
              <label htmlFor="ziggy-say" className="sr-only">
                Talk to the house, in English or Hebrew
              </label>
              <input
                id="ziggy-say"
                dir="auto"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Talk to the house, English or עברית"
                autoComplete="off"
                className="h-11 min-w-0 flex-1 border border-rule-strong bg-raised px-3 text-[0.95rem] text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-signal"
              />
              <button type="submit" aria-label="Send" className="inline-flex size-11 shrink-0 items-center justify-center bg-accent text-on-signal transition-transform active:translate-y-px">
                <ArrowUp size={18} weight="bold" aria-hidden />
              </button>
            </form>
          </div>
        </div>

        {/* Inspector + automations */}
        <div className="min-w-0 lg:col-span-7 lg:row-start-2">
          <Inspector s={s} dispatch={dispatch} />
          <div className="border-t border-rule px-4 py-3 sm:px-5">
            <p className="text-[0.85rem] text-ink-2">
              <span className="font-[560] text-ink">Automations on the hub: {s.autos.length}</span>
              {s.autos.length === 0
                ? ". Ask Ziggy to build one; nothing is written until you accept the preview."
                : `. ${s.autos.map((a) => (a.kind === "smart" ? `${a.name} (${a.timeout} min)` : `${a.name} (22:00)`)).join(", ")}.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
