"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { DemoBadge } from "@/components/site/Bits";
import { CATALOG, PACK_NAME, newRoom, previewLines, recommend, roomPreset, type Room, type RoomType } from "./engine";

const ils = (n: number) => `₪${n.toLocaleString("en-US")}`;

/** A schematic plan: each tile is a room you can switch on. Answers use the product's own room defaults. */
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

export function Playground() {
  const [on, setOn] = useState<string[]>(["living-1", "kitchen-1", "bedroom-1"]);
  const [last, setLast] = useState<string>("bedroom-1");

  const rooms = useMemo(() => TILES.filter((t) => on.includes(t.id)).map(make), [on]);
  const rec = useMemo(() => recommend(CATALOG, rooms), [rooms]);
  const lastRoom = rooms.find((r) => r.id === last);
  const line = lastRoom ? previewLines(lastRoom, LABEL[lastRoom.id])[0] : "Tap a room to add it.";

  const toggle = (id: string) => {
    setOn((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setLast(id);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="border border-rule bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
          <p className="font-[580]">Tap rooms to build the home</p>
          <DemoBadge>Demo home, published prices</DemoBadge>
        </div>

        <div className="grid lg:grid-cols-12">
          {/* The plan */}
          <div className="p-4 sm:p-6 lg:col-span-7 lg:border-e lg:border-rule">
            <div
              role="group"
              aria-label="Rooms"
              className="grid aspect-[4/3] gap-1.5 sm:aspect-[16/9]"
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
                    className={`relative flex items-end p-2 text-start text-[0.8rem] leading-tight transition-colors duration-200 sm:p-3 sm:text-[0.88rem] ${
                      active ? "border-2 border-ink bg-accent-wash text-ink" : "border border-dashed border-rule-strong text-ink-3 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {t.label}
                    <span aria-hidden className={`absolute end-2 top-2 size-2 ${active ? "bg-accent" : "bg-rule"}`} />
                  </button>
                );
              })}
            </div>
            <p className="mt-4 min-h-[2.75rem] border-s-2 border-accent ps-3 text-[0.9rem] leading-snug text-ink-2">{line}</p>
          </div>

          {/* The kit */}
          <div className="flex flex-col border-t border-rule lg:col-span-5 lg:border-t-0">
            <ul className="flex-1">
              <li className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
                <span className="font-[560]">Ziggy Starter</span>
                <span className="num">{ils(CATALOG.kits[0].price)}</span>
              </li>
              <AnimatePresence initial={false}>
                {rec.packs.map((p) => (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
                      <span>
                        {PACK_NAME[p.id]} pack{p.qty > 1 && <span className="num ms-1.5 text-ink-2">×{p.qty}</span>}
                      </span>
                      <span className="num">{ils(p.price * p.qty)}</span>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="bg-accent-wash px-4 py-5 sm:px-5">
              <p className="text-[0.88rem] text-ink-2">One-time total</p>
              <p className="num mt-1 text-[clamp(2.25rem,4.5vw,3.25rem)] leading-none font-[520] tracking-[-0.035em]" aria-live="polite">
                {ils(rec.oneTime)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
