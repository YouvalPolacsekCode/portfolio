"use client";

import { useMemo, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowCounterClockwise, Minus, Plus, X } from "@phosphor-icons/react";
import { DemoBadge } from "@/components/site/Bits";
import {
  CATALOG,
  COPY,
  PACK_NAME,
  ROOM_SLOTS,
  adjustedTotal,
  fill,
  joinNames,
  newRoom,
  previewLines,
  recommend,
  roomPreset,
  slotId,
  slotLabel,
  type Appliance,
  type Lighting,
  type PackId,
  type Room,
  type RoomType,
} from "./engine";

const ils = (n: number) => `₪${n.toLocaleString("en-US")}`;
const LABEL = Object.fromEntries(ROOM_SLOTS.map((s) => [slotId(s), slotLabel(s)]));
const names = (ids: string[]) => joinNames(ids.map((id) => LABEL[id] ?? id));

const typeOf = (id: string) => id.split("-")[0] as RoomType;
const make = (id: string, preset = true): Room => ({ ...newRoom(typeOf(id), id), ...(preset ? roomPreset(typeOf(id)) : {}) });

const PRESETS: { name: string; ids: string[] }[] = [
  { name: "Two-room rental", ids: ["living-1", "bedroom-1", "kitchen-1"] },
  { name: "Family flat", ids: ["living-1", "kitchen-1", "bedroom-1", "bedroom-2", "bathroom-1", "kids-1"] },
  { name: "Every room", ids: ROOM_SLOTS.map(slotId) },
];

const LIGHTING: { v: Lighting; label: string }[] = [
  { v: "bulbs", label: "Bulbs I can replace" },
  { v: "plugin", label: "Plug-in lamps" },
  { v: "fixed", label: "Fixed / built-in" },
  { v: "mixed", label: "A mix" },
  { v: null, label: "Not sure yet" },
];
const APPLIANCES: { v: Appliance; label: string }[] = [
  { v: "boiler", label: "Water boiler" },
  { v: "washer", label: "Washing machine" },
  { v: "heater", label: "Heater" },
  { v: "fan", label: "Fan" },
  { v: "other", label: "Something else" },
];

function Seg<T>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.88rem] font-[540] text-ink">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={String(o.v)}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`min-h-9 border px-3 py-1.5 text-[0.84rem] transition-colors ${
              value === o.v ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink hover:border-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Block({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`border-t border-rule px-4 py-4 sm:px-5 ${className}`}>
      <h4 className="text-[0.95rem] font-[580]">{title}</h4>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function Playground() {
  const [rooms, setRooms] = useState<Room[]>(() => PRESETS[1].ids.map((id) => make(id)));
  const [sel, setSel] = useState<string>("bedroom-2");
  const [adjust, setAdjust] = useState<Partial<Record<PackId, number>>>({});

  const rec = useMemo(() => recommend(CATALOG, rooms), [rooms]);
  const total = adjustedTotal(CATALOG, rec, adjust);
  const room = rooms.find((r) => r.id === sel);

  const qtyOf = (id: PackId) => Math.max(0, (rec.packs.find((p) => p.id === id)?.qty || 0) + (adjust[id] || 0));
  const bump = (id: PackId, d: number) =>
    setAdjust((a) => {
      const base = rec.packs.find((p) => p.id === id)?.qty || 0;
      const next = Math.max(-base, (a[id] || 0) + d);
      return { ...a, [id]: next };
    });

  const update = (patch: Partial<Room>) => {
    setRooms((rs) => rs.map((r) => (r.id === sel ? { ...r, ...patch } : r)));
    setAdjust({});
  };
  const toggleSlot = (id: string) => {
    const has = rooms.some((r) => r.id === id);
    if (has) {
      setSel(id);
      return;
    }
    // Like the real picker: the second bedroom needs the first.
    setRooms((rs) => [...rs, make(id, false)]);
    setSel(id);
    setAdjust({});
  };
  const remove = (id: string) => {
    setRooms((rs) => rs.filter((r) => r.id !== id));
    if (sel === id) setSel(rooms.find((r) => r.id !== id)?.id ?? "");
    setAdjust({});
  };
  const preset = (ids: string[]) => {
    setRooms(ids.map((id) => make(id)));
    setSel(ids[0]);
    setAdjust({});
  };

  const packRows = CATALOG.addOns.filter((p) => qtyOf(p.id) > 0 || rec.packs.some((x) => x.id === p.id));
  const others = CATALOG.addOns.filter((p) => !packRows.includes(p));
  const adjusted = Object.values(adjust).some((v) => v);
  const nPacks = rec.packs.reduce((s, p) => s + p.qty, 0);
  const liveText = `Recommendation: ${nPacks ? `Starter and ${nPacks} ${nPacks === 1 ? "pack" : "packs"}` : "Starter only"}, ${ils(rec.oneTime)} one-time.${adjusted ? ` Adjusted total ${ils(total)}.` : ""}`;

  return (
    <div className="border border-rule bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-[580]">The engine, in your browser</p>
          <DemoBadge>Demo home. Prices are the catalogue&apos;s published prices.</DemoBadge>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Example homes">
          {PRESETS.map((p) => (
            <button key={p.name} type="button" onClick={() => preset(p.ids)} className="h-9 border border-rule-strong px-3 text-[0.82rem] font-[520] hover:border-ink">
              {p.name}
            </button>
          ))}
          <button type="button" onClick={() => preset([])} className="inline-flex h-9 items-center gap-1.5 border border-rule-strong px-3 text-[0.82rem] font-[520] hover:border-ink">
            <ArrowCounterClockwise size={14} aria-hidden /> Empty
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Builder */}
        <div className="min-w-0 border-rule lg:col-span-5 lg:border-e">
          <div className="p-4 sm:p-5">
            <h3 className="text-[1rem] font-[580]">Which rooms?</h3>
            <p className="mt-1 text-[0.85rem] text-ink-2">Tap to add. Tap an added room to configure it.</p>
            <ul className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {ROOM_SLOTS.map((s) => {
                const id = slotId(s);
                const added = rooms.some((r) => r.id === id);
                const nth = s.nth ?? 1;
                const blocked = !added && nth > 1 && !rooms.some((r) => r.id === `${s.type}-${nth - 1}`);
                return (
                  <li key={id} className="relative">
                    <button
                      type="button"
                      disabled={blocked}
                      onClick={() => toggleSlot(id)}
                      aria-pressed={added}
                      aria-label={added ? `${slotLabel(s)}, added. Configure` : `Add ${slotLabel(s)}`}
                      className={`flex h-12 w-full items-center justify-between border px-3 pe-8 text-start text-[0.84rem] leading-tight transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                        sel === id && added
                          ? "border-ink bg-ink text-paper"
                          : added
                            ? "border-ink bg-accent-wash text-ink"
                            : "border-dashed border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
                      }`}
                    >
                      {slotLabel(s)}
                      {!added && <Plus size={13} aria-hidden className="absolute end-3" />}
                    </button>
                    {added && (
                      <button
                        type="button"
                        onClick={() => remove(id)}
                        aria-label={`Remove ${slotLabel(s)}`}
                        className={`absolute end-1 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center ${sel === id ? "text-paper" : "text-ink-2 hover:text-ink"}`}
                      >
                        <X size={13} aria-hidden />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {room ? (
            <div className="border-t border-rule p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[1rem] font-[580]">What&apos;s in the {LABEL[room.id]}?</h3>
                <button type="button" className="link text-[0.84rem]" onClick={() => update(roomPreset(room.type))}>
                  Fill in Ziggy&apos;s suggestion
                </button>
              </div>
              <div className="mt-4 grid gap-5">
                <Seg
                  label="Should this room feel you?"
                  value={room.presence}
                  options={[
                    { v: true, label: "Yes, respond on its own" },
                    { v: false, label: "Not in this room" },
                  ]}
                  onChange={(v) => update({ presence: v })}
                />
                <Seg label="What lighting is here?" value={room.lighting} options={LIGHTING} onChange={(v) => update({ lighting: v })} />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Seg
                    label="An AC in this room?"
                    value={room.ac}
                    options={[
                      { v: true, label: "Yes" },
                      { v: false, label: "No" },
                    ]}
                    onChange={(v) => update({ ac: v })}
                  />
                  <Seg
                    label="A door or window to know about?"
                    value={room.door}
                    options={[
                      { v: true, label: "Yes" },
                      { v: false, label: "No" },
                    ]}
                    onChange={(v) => update({ door: v })}
                  />
                </div>
                <fieldset>
                  <legend className="mb-2 text-[0.88rem] font-[540] text-ink">Appliances worth controlling?</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {APPLIANCES.map((a) => {
                      const on = room.appliances.includes(a.v);
                      return (
                        <button
                          key={a.v}
                          type="button"
                          aria-pressed={on}
                          onClick={() => update({ appliances: on ? room.appliances.filter((x) => x !== a.v) : [...room.appliances, a.v] })}
                          className={`min-h-9 border px-3 py-1.5 text-[0.84rem] transition-colors ${on ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink hover:border-ink"}`}
                        >
                          {a.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
              <ul className="mt-5 grid gap-1.5 border-s-2 border-accent ps-3">
                {previewLines(room, LABEL[room.id]).map((l) => (
                  <li key={l} className="text-[0.88rem] leading-snug text-ink-2">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="border-t border-rule p-5 text-[0.9rem] text-ink-2">The home is still quiet. Add a first room to begin.</p>
          )}
          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 border-t border-ink bg-accent-wash px-4 py-3 lg:hidden">
            <p className="text-[0.85rem] text-ink-2">
              Total <span className="num ms-1 text-[1.25rem] font-[560] text-ink">{ils(total)}</span>
            </p>
            <a href="#define-result" className="link text-[0.85rem]">
              See the kit and why
            </a>
          </div>
        </div>

        {/* Result */}
        <div id="define-result" className="min-w-0 scroll-mt-16 lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-4 bg-accent-wash px-4 py-5 sm:px-5">
            <div>
              <p className="text-[0.88rem] text-ink-2">
                One-time total, VAT included{adjusted ? ", adjusted" : ""}. Based on {rooms.length} {rooms.length === 1 ? "room" : "rooms"}.
              </p>
              <p className="num mt-1 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none font-[520] tracking-[-0.035em]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={total}
                    className="inline-block"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  >
                    {ils(total)}
                  </motion.span>
                </AnimatePresence>
              </p>
            </div>
            <p className="t-spec text-ink-2">Separately: ₪{CATALOG.monthly}/mo subscription</p>
            <p className="sr-only" aria-live="polite">
              {liveText}
            </p>
          </div>

          <ul>
            <li className="flex items-start justify-between gap-4 border-t border-rule px-4 py-4 sm:px-5">
              <div>
                <p className="font-[580]">Ziggy Starter</p>
                <p className="mt-1 max-w-[52ch] text-[0.88rem] leading-snug text-ink-2">
                  Every home starts from one kit: the brain, the gateway, and a first room of sensors and light.
                </p>
              </div>
              <p className="num shrink-0 font-[540]">{ils(CATALOG.kits[0].price)}</p>
            </li>
            {packRows.map((p) => {
              const line = rec.packs.find((x) => x.id === p.id);
              const q = qtyOf(p.id);
              return (
                <li key={p.id} className={`border-t border-rule px-4 py-4 sm:px-5 ${q === 0 ? "opacity-60" : ""}`}>
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <p className="font-[580]">
                        {PACK_NAME[p.id]} <span className="num text-ink-2">×{q}</span>
                        {line && q !== line.qty && <span className="t-spec ms-2 text-[0.75rem] text-ink-2">(engine said ×{line.qty})</span>}
                      </p>
                      <p className="text-[0.82rem] text-ink-2">{COPY.packDesc[p.id]}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="num font-[540]">{ils(p.price * q)}</span>
                      <span role="group" aria-label={`${PACK_NAME[p.id]} pack quantity`} className="flex">
                        <button type="button" onClick={() => bump(p.id, -1)} disabled={q === 0} aria-label={`Remove one ${PACK_NAME[p.id]} pack`} className="inline-flex size-8 items-center justify-center border border-rule-strong hover:border-ink disabled:opacity-40">
                          <Minus size={13} aria-hidden />
                        </button>
                        <button type="button" onClick={() => bump(p.id, 1)} aria-label={`Add one ${PACK_NAME[p.id]} pack`} className="-ms-px inline-flex size-8 items-center justify-center border border-rule-strong hover:border-ink">
                          <Plus size={13} aria-hidden />
                        </button>
                      </span>
                    </div>
                  </div>
                  {line?.reasons.map((r, i) => (
                    <p key={i} className="mt-2 max-w-[62ch] text-[0.88rem] leading-snug text-ink">
                      {fill(COPY.reasons[r.key], { rooms: names(r.rooms) })}
                    </p>
                  ))}
                </li>
              );
            })}
            {others.length > 0 && (
              <li className="flex flex-wrap items-center gap-2 border-t border-rule px-4 py-3 sm:px-5">
                <span className="text-[0.84rem] text-ink-2">Add a whole pack:</span>
                {others.map((p) => (
                  <button key={p.id} type="button" onClick={() => bump(p.id, 1)} className="inline-flex h-8 items-center gap-1 border border-dashed border-rule-strong px-2.5 text-[0.8rem] hover:border-ink">
                    <Plus size={12} aria-hidden /> {PACK_NAME[p.id]} {ils(p.price)}
                  </button>
                ))}
              </li>
            )}
          </ul>

          {rec.optional.length > 0 && (
            <Block title="Nearly covered">
              <ul className="grid gap-1.5">
                {rec.optional.map((o) => (
                  <li key={o.id} className="text-[0.88rem] leading-snug text-ink-2">
                    {fill(COPY.optional[o.reason.key], { rooms: names(o.reason.rooms) })}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {rec.limitations.length > 0 && (
            <Block title="In full honesty">
              <ul className="grid gap-1.5">
                {rec.limitations.map((l) => (
                  <li key={l.key} className="text-[0.88rem] leading-snug text-ink">
                    {fill(COPY.limitations[l.key], { rooms: names(l.rooms) })}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {rec.notes.length > 0 && (
            <Block title="Assumptions">
              <ul className="grid gap-1.5">
                {rec.notes.map((n) => (
                  <li key={n.key} className="text-[0.88rem] leading-snug text-ink-2">
                    {fill(COPY.notes[n.key], { rooms: n.rooms ? names(n.rooms).toLowerCase() : "", n: n.n ?? 0 })}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {/* Why trace */}
          <div className="border-t border-ink px-4 py-4 sm:px-5">
            <h4 className="text-[0.95rem] font-[580]">Why exactly this: the engine&apos;s ledger</h4>
            <p className="mt-1 text-[0.84rem] text-ink-2">Each step subtracts what is already in the box, then adds whole packs only if they would be used enough.</p>
            <ol className="mt-3 grid gap-px border border-rule bg-rule sm:hidden">
              {rec.trace.map((t) => (
                <li key={t.what} className={`bg-paper px-3 py-3 text-[0.85rem] ${t.tone === "none" ? "text-ink-3" : ""}`}>
                  <p className="font-[520]">{t.what}</p>
                  <p className="t-spec mt-1 text-[0.75rem] text-ink-2">
                    need {t.need} · in the box {t.have} · short {t.deficit}
                  </p>
                  {t.from && t.from.includes("+") && <p className="t-spec text-[0.72rem] text-ink-3">{t.from}</p>}
                  <p className={`mt-1.5 ${t.tone === "none" ? "" : "text-ink"}`}>{t.decision}</p>
                  {t.rule && <p className="mt-0.5 text-[0.76rem] text-ink-2">{t.rule}</p>}
                </li>
              ))}
            </ol>
            <div className="scroll-x mt-3 hidden sm:block">
              <table className="w-full min-w-[560px] border-collapse text-left text-[0.84rem]">
                <thead>
                  <tr className="border-b border-rule">
                    <th scope="col" className="t-spec py-2 pe-3 font-normal text-ink-3">Counting</th>
                    <th scope="col" className="t-spec py-2 pe-3 text-right font-normal text-ink-3">Need</th>
                    <th scope="col" className="t-spec py-2 pe-3 text-right font-normal text-ink-3">In the box</th>
                    <th scope="col" className="t-spec py-2 pe-3 text-right font-normal text-ink-3">Short</th>
                    <th scope="col" className="t-spec py-2 font-normal text-ink-3">Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {rec.trace.map((t) => (
                    <tr key={t.what} className={`border-b border-rule align-top ${t.tone === "none" ? "text-ink-3" : ""}`}>
                      <th scope="row" className="py-2.5 pe-3 font-[480]">
                        {t.what}
                        {t.rule && <span className="mt-0.5 block text-[0.76rem] font-normal text-ink-2">{t.rule}</span>}
                      </th>
                      <td className="num py-2.5 pe-3 text-right font-mono">{t.need}</td>
                      <td className="num py-2.5 pe-3 text-right font-mono" title={t.from}>
                        {t.have}
                        {t.from && t.from.includes("+") && <span className="mt-0.5 block text-[0.7rem] text-ink-3">{t.from}</span>}
                      </td>
                      <td className="num py-2.5 pe-3 text-right font-mono">{t.deficit}</td>
                      <td className="py-2.5">
                        <span className="inline-flex items-start gap-2">
                          <span
                            aria-hidden
                            className={`mt-1.5 size-2 shrink-0 ${
                              t.tone === "added" ? "bg-accent" : t.tone === "optional" ? "border border-accent" : t.tone === "limit" ? "border border-dashed border-ink" : t.tone === "covered" ? "bg-ink" : "border border-rule-strong"
                            }`}
                          />
                          <span className={t.tone === "none" ? "" : "text-ink"}>{t.decision}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="t-spec mt-3 hidden text-[0.74rem] text-ink-3 sm:block">
              <span className="me-3 inline-flex items-center gap-1.5"><span aria-hidden className="size-2 bg-accent" />pack added</span>
              <span className="me-3 inline-flex items-center gap-1.5"><span aria-hidden className="size-2 border border-accent" />mentioned, not sold</span>
              <span className="me-3 inline-flex items-center gap-1.5"><span aria-hidden className="size-2 bg-ink" />covered</span>
              <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2 border border-dashed border-ink" />limitation</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
