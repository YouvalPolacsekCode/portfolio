"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowCounterClockwise, ArrowUp, Drop, Fire, Lightbulb, Snowflake, Television } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import {
  ROOMS,
  INITIAL_DEVICES,
  INITIAL_OCC,
  AUTOMATION,
  MISS,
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

const SUGGEST: { text: string; lang: Lang }[] = [
  { text: "Turn off the living room and cool the bedroom to 23", lang: "en" },
  { text: "תדליק את האור בחדר הילדים ותעמעם את חדר העבודה", lang: "he" },
  { text: "Pre-cool the bedroom before bed", lang: "en" },
];

type Turn = { said: string; saidLang: Lang; lang: Lang; text: string; chips: string[]; n: number };

/** Domestic motion: things settle, lights fade like a dimmer. Never bounce. */
const SETTLE = [0.22, 1, 0.36, 1] as const;

/** Plan areas: an apartment, not a grid of equal cards. */
const AREA: Record<RoomId, string> = {
  living: "[grid-area:living]",
  kitchen: "[grid-area:kitchen]",
  bathroom: "[grid-area:bath]",
  bedroom: "[grid-area:bed]",
  kids: "[grid-area:kids]",
  office: "[grid-area:office]",
};

function Room({ id, d, touched }: { id: RoomId; d: HomeDevices[RoomId]; touched: number | null }) {
  const lit = d.light.on ? d.light.pct / 100 : 0;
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
    <li aria-label={label} className={`relative isolate flex min-h-[72px] flex-col justify-between gap-2 overflow-hidden bg-paper p-2.5 sm:min-h-[96px] sm:p-4 ${AREA[id]}`}>
      {/* The lamp: a warm pool that fades up and down like a dimmer. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 transition-opacity duration-[900ms] ease-out motion-reduce:transition-none"
        style={{
          opacity: lit ? 0.25 + lit * 0.75 : 0,
          background: "radial-gradient(120% 90% at 50% 40%, color-mix(in oklab, var(--accent) 34%, var(--paper)) 0%, color-mix(in oklab, var(--accent) 10%, var(--paper)) 70%, var(--paper) 100%)",
        }}
      />
      <AnimatePresence>
        {touched !== null && (
          <motion.span
            key={touched}
            aria-hidden
            className="pointer-events-none absolute inset-0 border-2 border-accent"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: SETTLE, delay: 0.3 }}
          />
        )}
      </AnimatePresence>
      <span className="font-guest text-[0.95rem] leading-tight font-medium sm:text-[1.1rem]">{roomName(id)}</span>
      <span className="t-spec flex flex-wrap gap-x-2.5 gap-y-1 text-[0.75rem] text-ink-2 sm:gap-x-3" aria-hidden>
        <span className="inline-flex items-center gap-1">
          <Lightbulb size={14} weight={d.light.on ? "fill" : "regular"} className={d.light.on ? "text-accent-ink" : ""} />
          {d.light.on ? `${d.light.pct}%` : "off"}
        </span>
        {d.ac && (
          <span className="inline-flex items-center gap-1">
            {d.ac.mode === "heat" ? (
              <Fire size={14} weight="fill" className="text-accent-ink" />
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

/** One sentence in, the rooms change. */
export function TalkToHouse() {
  const [dev, setDev] = useState<HomeDevices>(INITIAL_DEVICES);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [touched, setTouched] = useState<{ ids: RoomId[]; n: number }>({ ids: [], n: 0 });
  const [text, setText] = useState("");

  const say = (raw: string) => {
    const t = raw.trim();
    if (!t) return;
    const it = parse(t);
    const n = (turn?.n ?? 0) + 1;
    const base = { said: t, saidLang: it.lang, n };
    if (it.kind === "do") {
      const next = apply(dev, it.actions);
      setDev(next);
      setTouched({ ids: [...new Set(it.actions.map((a) => a.room))], n });
      setTurn({ ...base, lang: it.lang, text: doneReply(it.actions, it.notes, it.lang, next), chips: it.actions.slice(0, 6).map((a) => chip(a, it.lang, next)) });
    } else if (it.kind === "ask") {
      setTouched({ ids: it.rooms, n });
      setTurn({ ...base, lang: it.lang, text: it.topic === "temp" ? tempReply(it.rooms, dev, it.lang) : occReply(it.rooms, INITIAL_OCC, it.lang), chips: [] });
    } else if (it.kind === "automation") {
      setTurn({ ...base, lang: it.lang, text: AUTOMATION[it.lang], chips: [] });
    } else {
      setTurn({ ...base, lang: it.lang, text: MISS[it.lang], chips: [] });
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    say(text);
    setText("");
  };

  const reset = () => {
    setDev(INITIAL_DEVICES);
    setTurn(null);
    setTouched((f) => ({ ids: [], n: f.n + 1 }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="border border-rule-strong bg-paper">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <DemoBadge>Demo home. Fictional devices.</DemoBadge>
            <span className="t-label hidden text-ink-3 sm:inline">Evening, 19:40</span>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 items-center gap-1.5 border border-rule-strong px-3 text-[0.82rem] font-[520] text-ink transition-colors hover:border-ink"
          >
            <ArrowCounterClockwise size={15} aria-hidden /> Reset
          </button>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* The plan */}
          <div className="p-3 sm:p-5 lg:col-span-7 lg:border-e lg:border-rule">
            <ul
              aria-label="Floor plan of the demo home"
              className="grid grid-cols-3 gap-[3px] border-[3px] border-ink bg-ink [grid-template-areas:'living_living_kitchen'_'bed_kids_bath'_'office_office_bath'] sm:[grid-template-areas:'living_living_kitchen_bath'_'living_living_kitchen_office'_'bed_bed_kids_office'] sm:grid-cols-4 sm:grid-rows-[repeat(3,minmax(118px,auto))]"
            >
              {ROOMS.map((r) => (
                <Room key={r.id} id={r.id} d={dev[r.id]} touched={touched.ids.includes(r.id) ? touched.n : null} />
              ))}
            </ul>
          </div>

          {/* The conversation */}
          <div className="flex flex-col border-t border-rule lg:col-span-5 lg:border-t-0">
            <div aria-live="polite" className="min-h-[5.5rem] flex-1 p-4 sm:min-h-[11rem] sm:p-5">
              <AnimatePresence mode="wait" initial={false}>
                {turn ? (
                  <motion.div
                    key={turn.n}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.28, ease: SETTLE }}
                    className="flex flex-col gap-3"
                  >
                    <p lang={turn.saidLang} dir={turn.saidLang === "he" ? "rtl" : "ltr"} className="max-w-[90%] self-end bg-ink px-3 py-2 text-[0.95rem] leading-snug text-paper">
                      <span className="sr-only">You said: </span>
                      {turn.said}
                    </p>
                    <div lang={turn.lang} dir={turn.lang === "he" ? "rtl" : "ltr"} className="max-w-[94%] self-start">
                      <p className="t-label text-accent-ink">Ziggy</p>
                      <p className="mt-1 text-[1rem] leading-snug text-ink">{turn.text}</p>
                      {turn.chips.length > 0 && (
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {turn.chips.map((c) => (
                            <li key={c} className="t-spec border border-rule-strong px-2 py-0.5 text-[0.75rem] text-ink">
                              {c}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.p key="start" className="text-[1rem] leading-snug text-ink-2" initial={false}>
                    Tap a sentence, or type your own.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-rule p-4 sm:p-5">
              <ul className="flex flex-col items-start gap-1.5" aria-label="Try a sentence">
                {SUGGEST.map((s) => (
                  <li key={s.text} className="w-full">
                    <button
                      type="button"
                      onClick={() => say(s.text)}
                      lang={s.lang}
                      dir={s.lang === "he" ? "rtl" : "ltr"}
                      className="w-full border border-rule-strong px-3 py-2 text-start text-[0.9rem] leading-snug text-ink transition-colors hover:border-ink hover:bg-plate"
                    >
                      {s.text}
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
                  className="h-11 min-w-0 flex-1 border border-rule-strong bg-paper px-3 text-[0.95rem] text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                />
                <button type="submit" aria-label="Send" className="inline-flex size-11 shrink-0 items-center justify-center bg-accent text-ink transition-transform active:translate-y-px">
                  <ArrowUp size={18} weight="bold" aria-hidden />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
