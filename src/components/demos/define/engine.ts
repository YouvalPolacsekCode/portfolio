/**
 * Define Your Home: the recommendation engine, ported line for line from
 * ziggy/website/src/define/engine.js, with the catalogue's published prices
 * from CATALOG in src/lib/i18n.js.
 *
 * The only addition is `trace`: each step records the numbers it decided on,
 * so the demo can show why. The decisions themselves are unchanged, and
 * research/qa/zd/define-parity.mts checks this port against the original on
 * thousands of random homes.
 */

export type RoomType = "living" | "bedroom" | "kids" | "kitchen" | "bathroom" | "office" | "entrance" | "balcony" | "yard" | "other";
export type Lighting = "bulbs" | "plugin" | "fixed" | "mixed" | null;
export type Appliance = "boiler" | "washer" | "heater" | "fan" | "other";
export type Device = "mmwave" | "temp" | "motion" | "door" | "bulb" | "filament" | "plug" | "ir";
export type PackId = "pack-plugs" | "pack-lighting" | "pack-climate" | "pack-security" | "pack-extra-room";

export interface Room {
  id: string;
  type: RoomType;
  presence: boolean;
  lighting: Lighting;
  ac: boolean;
  door: boolean;
  appliances: Appliance[];
}

/** Published prices, ILS, VAT included. A pre-launch catalogue: nothing is on sale yet. */
export const CATALOG = {
  symbol: "₪",
  kits: [
    {
      id: "starter",
      price: 2290,
      contents: { brain: 1, gateway: 1, mmwave: 1, temp: 1, motion: 1, door: 1, bulb: 3, plug: 1, ir: 1 },
    },
  ],
  addOns: [
    { id: "pack-plugs", price: 249, contents: { plug: 3 } },
    { id: "pack-lighting", price: 349, contents: { bulb: 4, filament: 1 } },
    { id: "pack-climate", price: 449, contents: { temp: 3, plug: 1 } },
    { id: "pack-security", price: 599, contents: { door: 3, motion: 2 } },
    { id: "pack-extra-room", price: 799, contents: { mmwave: 1, door: 1, temp: 1 } },
  ] as { id: PackId; price: number; contents: Partial<Record<Device, number>> }[],
  monthly: 49,
};
export type Catalog = typeof CATALOG;

export const BULBS_PER_ROOM: Record<RoomType, number> = {
  living: 3,
  bedroom: 2,
  kids: 2,
  kitchen: 2,
  bathroom: 1,
  office: 1,
  entrance: 1,
  balcony: 1,
  yard: 1,
  other: 2,
};

export function newRoom(type: RoomType, id: string): Room {
  return { id, type, presence: false, lighting: null, ac: false, door: type === "entrance", appliances: [] };
}

export function roomPreset(type: RoomType): Omit<Room, "id" | "type"> {
  const p: Record<RoomType, Omit<Room, "id" | "type">> = {
    living: { presence: true, lighting: "bulbs", ac: true, door: false, appliances: [] },
    bedroom: { presence: true, lighting: "bulbs", ac: true, door: false, appliances: [] },
    kids: { presence: true, lighting: "bulbs", ac: false, door: false, appliances: [] },
    kitchen: { presence: false, lighting: "bulbs", ac: false, door: false, appliances: ["boiler"] },
    bathroom: { presence: false, lighting: "bulbs", ac: false, door: true, appliances: ["boiler"] },
    office: { presence: true, lighting: "plugin", ac: false, door: false, appliances: [] },
    entrance: { presence: false, lighting: "bulbs", ac: false, door: true, appliances: [] },
    balcony: { presence: false, lighting: "plugin", ac: false, door: true, appliances: [] },
    yard: { presence: false, lighting: "plugin", ac: false, door: true, appliances: [] },
    other: { presence: false, lighting: "bulbs", ac: false, door: false, appliances: [] },
  };
  return p[type];
}

const wantsBulbs = (r: Room) => r.lighting === "bulbs" || r.lighting === "mixed";
const wantsPluginLamp = (r: Room) => r.lighting === "plugin" || r.lighting === "mixed";

export function computeNeeds(rooms: Room[]) {
  const needs = { mmwave: 0, bulb: 0, plug: 0, door: 0, temp: 0, ir: 0 };
  const by: Record<"mmwave" | "bulb" | "plug" | "door" | "temp" | "ir" | "fixed", Room[]> = {
    mmwave: [],
    bulb: [],
    plug: [],
    door: [],
    temp: [],
    ir: [],
    fixed: [],
  };
  for (const r of rooms) {
    if (r.presence) {
      needs.mmwave += 1;
      by.mmwave.push(r);
    }
    if (wantsBulbs(r)) {
      needs.bulb += BULBS_PER_ROOM[r.type] ?? 2;
      by.bulb.push(r);
    }
    if (wantsPluginLamp(r)) {
      needs.plug += 1;
      by.plug.push(r);
    }
    if (r.appliances.length) {
      needs.plug += r.appliances.length;
      if (!by.plug.includes(r)) by.plug.push(r);
    }
    if (r.door) {
      needs.door += 1;
      by.door.push(r);
    }
    if (r.ac) {
      needs.temp += 1;
      needs.ir += 1;
      by.temp.push(r);
      by.ir.push(r);
    }
    if (r.lighting === "fixed" || r.lighting === "mixed") by.fixed.push(r);
  }
  return { needs, by };
}

export function starterGrants(catalog: Catalog): Partial<Record<Device, number>> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { brain, gateway, ...devices } = catalog.kits[0].contents;
  return devices;
}

export interface Reason {
  key: string;
  rooms: string[];
}
export interface PackLine {
  id: PackId;
  qty: number;
  price: number;
  reasons: Reason[];
}
export interface TraceStep {
  /** What is being counted. */
  what: string;
  need: number;
  have: number;
  deficit: number;
  /** Where `have` comes from, e.g. "Starter 1 + Extra room ×3: 3". */
  from?: string;
  /** Units per pack and the utilisation rule, where a pack applies. */
  rule?: string;
  decision: string;
  tone: "added" | "optional" | "covered" | "limit" | "none";
}
export interface Recommendation {
  starter: { id: string; price: number };
  packs: PackLine[];
  optional: { id: PackId; reason: Reason }[];
  limitations: Reason[];
  notes: { key: string; rooms?: string[]; n?: number }[];
  oneTime: number;
  trace: TraceStep[];
}

export const PACK_NAME: Record<PackId, string> = {
  "pack-plugs": "Plugs",
  "pack-lighting": "Lighting",
  "pack-climate": "Climate",
  "pack-security": "Security",
  "pack-extra-room": "Extra room",
};

export function recommend(catalog: Catalog, rooms: Room[]): Recommendation {
  const starter = catalog.kits[0];
  const { needs, by } = computeNeeds(rooms);
  const grants: Partial<Record<Device, number>> = { ...starterGrants(catalog) };
  const packs: PackLine[] = [];
  const optional: Recommendation["optional"] = [];
  const limitations: Reason[] = [];
  const notes: Recommendation["notes"] = [];
  const trace: TraceStep[] = [];
  const roomIds = (list: Room[]) => list.map((r) => r.id);
  const g = (d: Device) => grants[d] || 0;
  const base = starterGrants(catalog);
  const fromStr = (d: Device) => {
    const parts = [`Starter ${base[d] || 0}`];
    for (const p of packs) {
      const n = (catalog.addOns.find((x) => x.id === p.id)!.contents[d] || 0) * p.qty;
      if (n) parts.push(`${PACK_NAME[p.id]} ×${p.qty}: ${n}`);
    }
    return parts.join(" + ");
  };

  const addPack = (id: PackId, qty: number, reasonKey: string, reasonRooms: string[]) => {
    if (qty <= 0) return;
    const def = catalog.addOns.find((p) => p.id === id)!;
    const existing = packs.find((p) => p.id === id);
    if (existing) {
      existing.qty += qty;
      existing.reasons.push({ key: reasonKey, rooms: reasonRooms });
    } else {
      packs.push({ id, qty, price: def.price, reasons: [{ key: reasonKey, rooms: reasonRooms }] });
    }
    for (const [dev, n] of Object.entries(def.contents)) {
      grants[dev as Device] = (grants[dev as Device] || 0) + (n as number) * qty;
    }
  };

  /** Whole packs only, and only when the last one is at least `min` used. */
  const packStep = (what: string, need: number, dev: Device, id: PackId, size: number, min: number, reasonKey: string, reasonRooms: Room[], shortKey: string) => {
    const have = g(dev);
    const from = fromStr(dev);
    const d = Math.max(0, need - have);
    const full = Math.floor(d / size);
    const rem = d - full * size;
    const qty = full + (rem >= min ? 1 : 0);
    if (qty > 0) addPack(id, qty, reasonKey, roomIds(reasonRooms));
    const left = Math.max(0, need - g(dev));
    if (left > 0) optional.push({ id, reason: { key: shortKey, rooms: roomIds(reasonRooms) } });
    const rule = `${PACK_NAME[id]} pack holds ${size}; add one when ${min} or more would be used`;
    let decision: string;
    if (need === 0) decision = "Nothing asked for.";
    else if (d === 0) decision = "Covered by what is already in the box.";
    else if (qty > 0 && left === 0) decision = `${PACK_NAME[id]} ×${qty}.`;
    else if (qty > 0) decision = `${PACK_NAME[id]} ×${qty}, and ${left} short: mentioned, not sold.`;
    else decision = `${d} short, under ${min} of ${size}: mentioned, not sold.`;
    trace.push({ what, need, have, from, deficit: d, rule: d > 0 ? rule : undefined, decision, tone: need === 0 ? "none" : qty > 0 ? "added" : d > 0 ? "optional" : "covered" });
  };

  // 1. Presence rooms. The Starter covers one; each further one is an Extra Room pack.
  {
    const have = g("mmwave");
    const mmwaveDeficit = Math.max(0, needs.mmwave - have);
    if (mmwaveDeficit > 0) addPack("pack-extra-room", mmwaveDeficit, "presence", roomIds(by.mmwave.slice(1)));
    if (needs.mmwave > 0) notes.push({ key: "starterPresence", rooms: roomIds(by.mmwave.slice(0, 1)) });
    trace.push({
      what: "Presence sensors (rooms that should feel you)",
      need: needs.mmwave,
      have,
      deficit: mmwaveDeficit,
      rule: mmwaveDeficit > 0 ? "One Extra Room pack per further presence room (it also brings a door and a temperature sensor)" : undefined,
      decision: needs.mmwave === 0 ? "Nothing asked for." : mmwaveDeficit > 0 ? `Extra room ×${mmwaveDeficit}.` : "Covered by the Starter's sensor.",
      tone: needs.mmwave === 0 ? "none" : mmwaveDeficit > 0 ? "added" : "covered",
    });
  }

  // 2. Climate: a temperature sensor per AC room. Climate pack = 3 temp + 1 plug, at least 2/3 used.
  packStep("Temperature sensors (AC rooms)", needs.temp, "temp", "pack-climate", 3, 2, "climate", by.temp, "climateShort");
  // 3. Lighting: bulbs beyond the Starter's 3. Lighting pack = 4 bulbs + a filament, at least half used.
  packStep("Smart bulbs (typical count per room)", needs.bulb, "bulb", "pack-lighting", 4, 2, "lighting", by.bulb, "lightingShort");
  // 4. Plugs: plug-in lamps and appliances. Pack of 3, at least 2 used.
  packStep("Smart plugs (lamps and appliances)", needs.plug, "plug", "pack-plugs", 3, 2, "plugs", by.plug, "plugsShort");
  // 5. Doors: awareness, never framed as an alarm. Security pack = 3 door + 2 motion, at least 2 used.
  packStep("Door and window sensors", needs.door, "door", "pack-security", 3, 2, "doors", by.door, "doorsShort");

  // 6. Honest limitations, flagged and never "solved" with invented products.
  if (by.fixed.length) limitations.push({ key: "fixedLighting", rooms: roomIds(by.fixed) });
  const irHave = g("ir");
  const irDeficit = Math.max(0, needs.ir - irHave);
  if (irDeficit > 0) limitations.push({ key: "extraIr", rooms: roomIds(by.ir.slice(1)) });
  trace.push({
    what: "IR blasters (one per AC)",
    need: needs.ir,
    have: irHave,
    deficit: irDeficit,
    decision: needs.ir === 0 ? "Nothing asked for." : irDeficit > 0 ? "No IR pack exists, so it is flagged as a limitation." : "Covered by the Starter's blaster.",
    tone: needs.ir === 0 ? "none" : irDeficit > 0 ? "limit" : "covered",
  });
  if (by.fixed.length)
    trace.push({
      what: "Fixed lighting",
      need: by.fixed.length,
      have: 0,
      deficit: by.fixed.length,
      decision: "No in-wall module in the kit yet, so it is flagged, not sold.",
      tone: "limit",
    });

  if (needs.bulb > 0) notes.push({ key: "bulbAssumption", n: needs.bulb });

  const oneTime = starter.price + packs.reduce((s, p) => s + p.price * p.qty, 0);
  return { starter: { id: starter.id, price: starter.price }, packs, optional, limitations, notes, oneTime, trace };
}

export function adjustedTotal(catalog: Catalog, rec: Recommendation, adjust: Partial<Record<PackId, number>>) {
  let total = rec.starter.price;
  const qtyOf = (id: PackId) => Math.max(0, (rec.packs.find((p) => p.id === id)?.qty || 0) + (adjust[id] || 0));
  for (const pack of catalog.addOns) total += pack.price * qtyOf(pack.id);
  return total;
}

export function finalPacks(catalog: Catalog, rec: Recommendation, adjust: Partial<Record<PackId, number>>) {
  return catalog.addOns
    .map((p) => ({ id: p.id, price: p.price, qty: Math.max(0, (rec.packs.find((x) => x.id === p.id)?.qty || 0) + (adjust[p.id] || 0)) }))
    .filter((p) => p.qty > 0);
}

/* ------------------------------------------------------------ copy (EN) */

export const ROOM_LABEL: Record<RoomType, string> = {
  living: "Living room",
  bedroom: "Bedroom",
  kids: "Kids' room",
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  office: "Office",
  entrance: "Entrance",
  balcony: "Balcony",
  yard: "Yard",
  other: "Another room",
};

/** The twelve slots of the one fixed plan. */
export const ROOM_SLOTS: { type: RoomType; nth?: number }[] = [
  { type: "living" },
  { type: "kitchen" },
  { type: "bedroom" },
  { type: "bedroom", nth: 2 },
  { type: "bathroom" },
  { type: "bathroom", nth: 2 },
  { type: "kids" },
  { type: "office" },
  { type: "entrance" },
  { type: "other" },
  { type: "balcony" },
  { type: "yard" },
];
export const slotId = (s: { type: RoomType; nth?: number }) => `${s.type}-${s.nth ?? 1}`;
export const slotLabel = (s: { type: RoomType; nth?: number }) => (s.nth && s.nth > 1 ? `${ROOM_LABEL[s.type]} ${s.nth}` : ROOM_LABEL[s.type]);

/** The product's own wording (copy.js), with its dashes turned into plain punctuation. */
export const COPY = {
  reasons: {
    presence: "Additional presence rooms: {rooms}. The Starter covers one presence room; each further one gets an Extra Room pack.",
    climate: "Climate sensors for AC rooms: {rooms}.",
    lighting: "Smart bulbs beyond the Starter's 3, for {rooms}.",
    plugs: "Smart plugs for lamps and appliances: {rooms}.",
    doors: "Additional door/window sensors for {rooms}.",
  } as Record<string, string>,
  optional: {
    climateShort: "One temperature sensor short ({rooms}). A Climate pack closes it, or start without.",
    lightingShort: "A bulb or two short ({rooms}). A Lighting pack closes it, but you can start without.",
    plugsShort: "One plug short ({rooms}). A Plugs pack closes it whenever you want.",
    doorsShort: "One door sensor short ({rooms}). A Security pack closes it, or add later.",
  } as Record<string, string>,
  limitations: {
    fixedLighting: "{rooms}: fixed lighting. Today's kit doesn't control it (no in-wall module yet). We flag it, we don't invent it.",
    extraIr: "The Starter includes one IR blaster for an AC. For additional ACs ({rooms}), a smart AC connects directly, and an extra blaster can be added later.",
  } as Record<string, string>,
  notes: {
    starterPresence: "The Starter's presence sensor covers the {rooms}.",
    bulbAssumption: "We assumed about {n} bulbs based on typical room sizes, easy to adjust later.",
  } as Record<string, string>,
  packDesc: {
    "pack-plugs": "3 smart plugs",
    "pack-lighting": "4 white bulbs + 1 filament bulb",
    "pack-climate": "3 temp/humidity sensors + 1 smart plug",
    "pack-security": "3 door/window sensors + 2 motion sensors",
    "pack-extra-room": "1 mmWave presence + 1 door/window + 1 temp/humidity",
  } as Record<PackId, string>,
};

export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
export const joinNames = (names: string[]) =>
  names.length <= 1 ? (names[0] ?? "") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];

/** Behaviour-preview lines for one room (DefineHome.jsx previewLines). */
export function previewLines(room: Room, name: string): string[] {
  const n = name.toLowerCase().startsWith("kids") ? name : name.toLowerCase();
  const lines: string[] = [];
  const anyLight = room.lighting === "bulbs" || room.lighting === "plugin" || room.lighting === "mixed";
  if (room.presence && anyLight) lines.push(`After sunset, the ${n} lights softly when someone enters.`);
  if (room.presence && room.ac) lines.push(`When the ${n} empties, Ziggy turns off the lights and AC.`);
  else if (room.presence && anyLight) lines.push(`When the ${n} empties, Ziggy turns off the lights.`);
  if (!room.presence && room.ac) lines.push(`On a hot day, the ${n} AC starts before you arrive.`);
  if (room.door) lines.push(`If the ${n} door stays open, you get a message, not a surprise.`);
  if (room.appliances.includes("boiler")) lines.push("The boiler turns on in time, off in time, without you remembering it.");
  else if (room.appliances.length) lines.push(`Appliances in the ${n} switch off when the home empties.`);
  if (!lines.length && anyLight) lines.push(`In the evening the ${n} light warms slowly, like a sunset.`);
  if (!lines.length) lines.push("This room is still quiet. Tell Ziggy what lives in it.");
  return lines.slice(0, 2);
}
