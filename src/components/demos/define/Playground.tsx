"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { CATALOG, COPY, PACK_NAME, fill, joinNames, newRoom, previewLines, recommend, roomPreset, type Room, type RoomType } from "./engine";

const ils = (n: number) => `₪${n.toLocaleString("en-US")}`;

/** A schematic plan: each tile is a room you can build. Answers use the product's own room defaults. */
const TILES: { id: string; type: RoomType; label: string; area: string }[] = [
  { id: "bedroom-1", type: "bedroom", label: "Bedroom", area: "b1" },
  { id: "bedroom-2", type: "bedroom", label: "Bedroom 2", area: "b2" },
  { id: "kids-1", type: "kids", label: "Kids' room", area: "kd" },
  { id: "bathroom-1", type: "bathroom", label: "Bathroom", area: "ba" },
  { id: "living-1", type: "living", label: "Living room", area: "lv" },
  { id: "kitchen-1", type: "kitchen", label: "Kitchen", area: "kt" },
  { id: "office-1", type: "office", label: "Office", area: "of" },
  { id: "balcony-1", type: "balcony", label: "Balcony", area: "bc" },
];
const LABEL = Object.fromEntries(TILES.map((t) => [t.id, t.label]));
const make = (t: (typeof TILES)[number]): Room => ({ ...newRoom(t.type, t.id), ...roomPreset(t.type) });
const names = (ids: string[]) => joinNames(ids.map((id) => LABEL[id] ?? id));

/** Architectural motion: a room rises from its floor line, walls first. */
const RISE = [0.2, 0.8, 0.2, 1] as const;

export function Playground() {
  const [on, setOn] = useState<string[]>(["bedroom-1"]);
  const [last, setLast] = useState<string>("bedroom-1");

  const rooms = useMemo(() => TILES.filter((t) => on.includes(t.id)).map(make), [on]);
  const rec = useMemo(() => recommend(CATALOG, rooms), [rooms]);
  const lastRoom = rooms.find((r) => r.id === last);
  const line = lastRoom ? previewLines(lastRoom, LABEL[lastRoom.id])[0] : on.length ? "Room removed. The kit shrinks with it." : "Tap a room to build it.";

  const toggle = (id: string) => {
    setOn((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setLast(id);
  };

  const flags = [
    ...rec.optional.map((o) => fill(COPY.optional[o.reason.key] ?? "", { rooms: names(o.reason.rooms) })),
    ...rec.limitations.map((l) => fill(COPY.limitations[l.key] ?? "", { rooms: names(l.rooms) })),
  ].filter(Boolean);

  return (
    <MotionConfig reducedMotion="user">
      <div className="border border-rule-strong bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-3 sm:gap-3 sm:px-5">
          <p className="font-guest text-[1.1rem] sm:text-[1.2rem]">Tap rooms to build</p>
          <DemoBadge>Demo. Published prices.</DemoBadge>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* The plan */}
          <div className="p-4 sm:p-6 lg:col-span-7 lg:border-e lg:border-rule">
            <div
              role="group"
              aria-label="Rooms"
              className="grid aspect-[3/2] gap-[3px] border-[3px] border-ink bg-ink sm:aspect-[16/9]"
              style={{
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gridTemplateRows: "1fr 1.25fr 0.55fr",
                gridTemplateAreas: '"b1 b2 kd ba" "lv lv kt of" "bc bc bc bc"',
              }}
            >
              {TILES.map((t) => {
                const active = on.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(t.id)}
                    style={{ gridArea: t.area }}
                    className="group relative isolate flex items-end overflow-hidden bg-paper p-2 text-start text-[0.8rem] leading-tight sm:p-3 sm:text-[0.9rem]"
                  >
                    {/* Unbuilt: a ghost outline. Built: the room rises from its floor line. */}
                    <span aria-hidden className="absolute inset-[5px] -z-10 border border-dashed border-rule-strong" />
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 -z-10 origin-bottom"
                      style={{ background: "color-mix(in oklab, var(--accent) 24%, var(--paper))" }}
                      initial={false}
                      animate={{ scaleY: active ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: RISE }}
                    />
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 -z-10 h-[3px] origin-left bg-accent"
                      initial={false}
                      animate={{ scaleX: active ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: RISE, delay: active ? 0.15 : 0 }}
                    />
                    <span className={`font-guest text-[0.95rem] transition-colors duration-300 sm:text-[1.08rem] ${active ? "text-ink" : "text-ink-3 group-hover:text-ink"}`}>
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="mt-3 min-h-[2.75rem] sm:mt-4 border-s-2 border-accent ps-3 text-[0.92rem] leading-snug text-ink-2">
              {line}
            </p>
          </div>

          {/* The kit */}
          <div className="flex flex-col border-t border-rule lg:col-span-5 lg:border-t-0">
            <ul className="flex-1" aria-label="Your kit">
              <li className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
                <span className="font-[560]">Ziggy Starter</span>
                <span className="num">{ils(CATALOG.kits[0].price)}</span>
              </li>
              <AnimatePresence initial={false}>
                {rec.packs.map((p) => (
                  <motion.li
                    key={p.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: RISE }}
                    className="overflow-hidden"
                  >
                    <div className="border-b border-rule px-4 py-3 sm:px-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-[540]">
                          {PACK_NAME[p.id]} pack{p.qty > 1 && <span className="num ms-1.5 text-ink-2">×{p.qty}</span>}
                        </span>
                        <span className="num">{ils(p.price * p.qty)}</span>
                      </div>
                      {p.reasons[0] && (
                        <p className="mt-1 text-[0.84rem] leading-snug text-ink-2">{fill(COPY.reasons[p.reasons[0].key] ?? "", { rooms: names(p.reasons[0].rooms) })}</p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
              {rec.packs.length === 0 && flags.length === 0 && (
                <li className="hidden px-5 py-4 text-[0.92rem] leading-snug text-ink-3 lg:block">Add a room. A pack joins only when a room needs most of it.</li>
              )}
              {flags.length > 0 && (
                <li className="px-4 py-3 sm:px-5">
                  <p className="t-label text-ink-3">Not sold, said</p>
                  <ul className="mt-1.5 grid gap-1.5">
                    {flags.map((f) => (
                      <li key={f} className="text-[0.84rem] leading-snug text-ink-2">
                        {f}
                      </li>
                    ))}
                  </ul>
                </li>
              )}
            </ul>
            <div className="px-4 py-5 text-paper sm:px-5" style={{ background: "var(--dusk, #2B3A55)" }}>
              <p className="text-[0.88rem] opacity-80">One-time total</p>
              <p className="num font-guest mt-1 text-[clamp(2.25rem,4.5vw,3.25rem)] leading-none" aria-live="polite">
                {ils(rec.oneTime)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
