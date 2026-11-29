/**
 * "Talk to the house": a fictional home, a scripted intent matcher and the
 * room-occupancy engine, all pure functions.
 *
 * The home is the same synthetic "Demo Home" used for the app captures
 * (research/scripts/ziggy/mocks.cjs): six rooms, invented devices.
 *
 * The occupancy rules are a port of Ziggy's room occupancy engine
 * (services/room_presence_engine.py + services/occupancy/inference.py):
 *   - occupied / empty / unknown. Unknown is never collapsed into empty.
 *   - Becoming occupied is immediate on any positive edge.
 *   - Becoming empty needs a timer to expire with no positive evidence.
 *   - No sensors, or every sensor unavailable, reads unknown.
 *   - Door-aware rooms latch: motion after the door closed keeps the room
 *     occupied with no timer until the door opens again.
 * Real constants: clear delay 30 s, walk-out grace 120 s.
 *
 * The intent matcher is a demo stand-in. The real Ziggy hands the sentence
 * to a tool-calling model that sees the full device directory; this file
 * only recognises a fixed set of phrasings in English and Hebrew.
 */

export type Lang = "en" | "he";
export type RoomId = "living" | "kitchen" | "bathroom" | "bedroom" | "kids" | "office";
export type OccState = "occupied" | "empty" | "unknown";

export const CLEAR_DELAY_S = 30;
export const WALKOUT_GRACE_S = 120;

export interface RoomDef {
  id: RoomId;
  en: string;
  he: string;
  /** Hebrew noun phrase with the article, used after the ב prefix. */
  heDef: string;
  temp?: number;
  ac: boolean;
  tv: boolean;
  boiler: boolean;
  sensors: { mmwave?: boolean; motion?: boolean; door?: boolean };
}

export const ROOMS: RoomDef[] = [
  { id: "living", en: "living room", he: "סלון", heDef: "סלון", temp: 26.5, ac: true, tv: true, boiler: false, sensors: { mmwave: true } },
  { id: "kitchen", en: "kitchen", he: "מטבח", heDef: "מטבח", temp: 24.1, ac: false, tv: false, boiler: true, sensors: { motion: true } },
  { id: "bathroom", en: "bathroom", he: "מקלחת", heDef: "מקלחת", ac: false, tv: false, boiler: false, sensors: { door: true, motion: true } },
  { id: "bedroom", en: "bedroom", he: "חדר שינה", heDef: "חדר השינה", temp: 25.0, ac: true, tv: false, boiler: false, sensors: { motion: true } },
  { id: "kids", en: "kids room", he: "חדר ילדים", heDef: "חדר הילדים", temp: 24.6, ac: false, tv: false, boiler: false, sensors: { motion: true } },
  { id: "office", en: "office", he: "חדר עבודה", heDef: "חדר העבודה", temp: 25.3, ac: false, tv: false, boiler: false, sensors: {} },
];
export const room = (id: RoomId) => ROOMS.find((r) => r.id === id)!;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const roomName = (id: RoomId) => cap(room(id).en);

/* ------------------------------------------------------------------ devices */

export interface Devices {
  light: { on: boolean; pct: number };
  ac?: { mode: "off" | "cool" | "heat"; target: number };
  tv?: boolean;
  boiler?: boolean;
}
export type HomeDevices = Record<RoomId, Devices>;

export const INITIAL_DEVICES: HomeDevices = {
  living: { light: { on: true, pct: 70 }, ac: { mode: "cool", target: 24 }, tv: false },
  kitchen: { light: { on: false, pct: 0 }, boiler: false },
  bathroom: { light: { on: false, pct: 0 } },
  bedroom: { light: { on: false, pct: 0 }, ac: { mode: "off", target: 23 } },
  kids: { light: { on: false, pct: 0 } },
  office: { light: { on: true, pct: 20 } },
};

/* ---------------------------------------------------------------- occupancy */

export type Reason =
  | "presence_active"
  | "motion_active"
  | "occupancy_hold"
  | "door_transition"
  | "latched_after_close"
  | "walkout_grace_pending"
  | "clear_delay_expired"
  | "walkout_grace_expired"
  | "no_sources"
  | "all_sources_unavailable"
  | "initializing"
  | "no_evidence";

export const REASON: Record<Reason, { en: string; he: string }> = {
  presence_active: { en: "The presence sensor is detecting someone.", he: "חיישן הנוכחות מזהה מישהו." },
  motion_active: { en: "Motion was detected just now.", he: "זוהתה תנועה הרגע." },
  occupancy_hold: {
    en: "Presence ended. The room stays occupied until the 30 s clear delay runs out.",
    he: "הנוכחות הסתיימה. החדר נשאר תפוס עד שיעברו 30 שניות.",
  },
  door_transition: { en: "The door just moved.", he: "הדלת זזה הרגע." },
  latched_after_close: {
    en: "Something moved after the door closed, so someone is still inside. No timer runs while latched.",
    he: "הייתה תנועה אחרי שהדלת נסגרה, אז מישהו עדיין בפנים. כל עוד זה כך, אין טיימר.",
  },
  walkout_grace_pending: {
    en: "The door just closed. Waiting 2 minutes to see if anyone is still inside.",
    he: "הדלת נסגרה הרגע. ממתינים 2 דקות לראות אם מישהו נשאר בפנים.",
  },
  clear_delay_expired: { en: "No occupancy evidence, and the clear delay expired.", he: "אין עדות לנוכחות, וזמן ההמתנה עבר." },
  walkout_grace_expired: {
    en: "The door closed and nothing moved inside for the 2-minute walk-out grace.",
    he: "הדלת נסגרה ולא הייתה תנועה בפנים במשך 2 דקות.",
  },
  no_sources: { en: "This room has no sensor that can detect people.", he: "אין בחדר הזה חיישן שיודע לזהות נוכחות." },
  all_sources_unavailable: {
    en: "Every occupancy sensor in this room is unavailable. Its last reading proves nothing.",
    he: "כל חיישני הנוכחות בחדר לא זמינים, והקריאה האחרונה שלהם לא מוכיחה כלום.",
  },
  initializing: { en: "Ziggy is still reading this room's sensors.", he: "זיגי עדיין קורא את החיישנים של החדר." },
  no_evidence: { en: "The sensors are back and show nobody.", he: "החיישנים חזרו ולא מראים אף אחד." },
};

export interface Occ {
  state: OccState;
  reason: Reason;
  since: number;
  doorOpen: boolean;
  presence: boolean;
  latched: boolean;
  offline: boolean;
  lastMotion: number | null;
  pending: { kind: "clear" | "walkout" | "init"; at: number } | null;
}
export type HomeOcc = Record<RoomId, Occ>;

/** 19:40:00, the demo home's evening. */
export const START_TIME = 19 * 3600 + 40 * 60;

const occ = (state: OccState, reason: Reason, extra: Partial<Occ> = {}): Occ => ({
  state,
  reason,
  since: START_TIME - 22 * 60,
  doorOpen: false,
  presence: false,
  latched: false,
  offline: false,
  lastMotion: null,
  pending: null,
  ...extra,
});

export const INITIAL_OCC: HomeOcc = {
  living: occ("occupied", "presence_active", { presence: true }),
  kitchen: occ("empty", "clear_delay_expired", { since: START_TIME - 40 * 60 }),
  bathroom: occ("empty", "walkout_grace_expired", { since: START_TIME - 55 * 60 }),
  bedroom: occ("empty", "clear_delay_expired", { since: START_TIME - 90 * 60 }),
  kids: occ("empty", "clear_delay_expired", { since: START_TIME - 40 * 60 }),
  office: occ("unknown", "no_sources"),
};

export type SensorEvent = "motion" | "presence_on" | "presence_off" | "door_open" | "door_close" | "unplug" | "replug";

const hasSources = (r: RoomDef) => !!(r.sensors.mmwave || r.sensors.motion || r.sensors.door);

function set(o: Occ, state: OccState, reason: Reason, now: number, patch: Partial<Occ> = {}): Occ {
  return { ...o, ...patch, state, reason, since: o.state === state ? o.since : now };
}

/** Apply one sensor event to one room. Pure. */
export function onSensor(r: RoomDef, o: Occ, ev: SensorEvent, now: number): Occ {
  if (!hasSources(r)) return set(o, "unknown", "no_sources", now);
  if (ev === "unplug") return set(o, "unknown", "all_sources_unavailable", now, { offline: true, pending: null, latched: false });
  if (ev === "replug") {
    // A restart is not an event: re-read, and only decide after a clear delay.
    if (o.presence) return set(o, "occupied", "presence_active", now, { offline: false, pending: null });
    return set(o, "unknown", "initializing", now, { offline: false, pending: { kind: "init", at: now + CLEAR_DELAY_S } });
  }
  if (o.offline) return o;

  const doorAware = !!r.sensors.door;
  switch (ev) {
    case "presence_on":
      return set(o, "occupied", "presence_active", now, { presence: true, pending: null });
    case "presence_off":
      return set(o, "occupied", "occupancy_hold", now, {
        presence: false,
        pending: { kind: "clear", at: now + CLEAR_DELAY_S },
      });
    case "motion":
      if (doorAware && !o.doorOpen) {
        // Motion with the door shut: someone is inside. Latch, no timer.
        return set(o, "occupied", "latched_after_close", now, { latched: true, lastMotion: now, pending: null });
      }
      return set(o, "occupied", "motion_active", now, { lastMotion: now, pending: { kind: "clear", at: now + CLEAR_DELAY_S } });
    case "door_open":
      return set(o, "occupied", "door_transition", now, {
        doorOpen: true,
        latched: false,
        pending: { kind: "clear", at: now + CLEAR_DELAY_S },
      });
    case "door_close":
      return set(o, "occupied", "walkout_grace_pending", now, {
        doorOpen: false,
        latched: false,
        pending: { kind: "walkout", at: now + WALKOUT_GRACE_S },
      });
  }
}

/** Advance one room's timers to `now`. Pure. */
export function onTick(o: Occ, now: number): Occ {
  const p = o.pending;
  if (!p || p.at > now) return o;
  if (p.kind === "init") {
    return o.presence
      ? { ...o, state: "occupied", reason: "presence_active", since: p.at, pending: null }
      : { ...o, state: "empty", reason: "no_evidence", since: p.at, pending: null };
  }
  if (o.presence || o.latched) return { ...o, pending: null };
  const reason: Reason = p.kind === "walkout" ? "walkout_grace_expired" : "clear_delay_expired";
  return { ...o, state: "empty", reason, since: p.at, pending: null };
}

/** What a plain OR of the sensors would say: the logic the engine replaced. */
export function plainOr(r: RoomDef, o: Occ, now: number): OccState {
  if (!hasSources(r)) return "empty";
  if (o.offline) return "empty";
  const motionRecent = o.lastMotion !== null && now - o.lastMotion < CLEAR_DELAY_S;
  return o.doorOpen || o.presence || motionRecent ? "occupied" : "empty";
}

export function sources(r: RoomDef, o: Occ, now: number): { name: string; status: string; tone: "active" | "quiet" | "off" }[] {
  const out: { name: string; status: string; tone: "active" | "quiet" | "off" }[] = [];
  const off = o.offline;
  if (r.sensors.mmwave)
    out.push({
      name: "mmWave presence",
      status: off ? "unavailable" : o.presence ? "detecting someone" : "quiet",
      tone: off ? "off" : o.presence ? "active" : "quiet",
    });
  if (r.sensors.motion) {
    const recent = o.lastMotion !== null && now - o.lastMotion < CLEAR_DELAY_S;
    out.push({
      name: "Motion (PIR)",
      status: off ? "unavailable" : recent ? "motion now" : o.lastMotion !== null ? `quiet since ${clock(o.lastMotion)}` : "quiet",
      tone: off ? "off" : recent ? "active" : "quiet",
    });
  }
  if (r.sensors.door)
    out.push({ name: "Door contact", status: off ? "unavailable" : o.doorOpen ? "open" : "closed", tone: off ? "off" : o.doorOpen ? "active" : "quiet" });
  return out;
}

export const clock = (t: number, secs = true) => {
  const h = Math.floor(t / 3600) % 24;
  const m = Math.floor(t / 60) % 60;
  const s = Math.floor(t) % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return secs ? `${p(h)}:${p(m)}:${p(s)}` : `${p(h)}:${p(m)}`;
};

/* ---------------------------------------------------------- intent matching */

export type Device = "light" | "ac" | "tv" | "boiler" | "all";
export interface Action {
  room: RoomId;
  device: Device;
  op: "on" | "off" | "pct" | "cool" | "heat";
  value?: number;
}

export interface BundleItem {
  id: string;
  label: string;
  detail: string;
  included: boolean;
  timeout?: number;
}
export interface Bundle {
  kind: "precool" | "smart";
  room: RoomId;
  lang: Lang;
  name: string;
  rationale: string;
  items: BundleItem[];
  voice?: string;
  lint?: string;
}

export type Intent =
  | { kind: "do"; lang: Lang; actions: Action[]; notes: string[] }
  | { kind: "ask"; lang: Lang; topic: "occupancy" | "temp"; rooms: RoomId[] }
  | { kind: "bundle"; lang: Lang; bundle: Bundle }
  | { kind: "clarify"; lang: Lang }
  | { kind: "miss"; lang: Lang };

const ROOM_RX: [RoomId, RegExp][] = [
  ["kids", /kids'?\s*(bed)?room|kid'?s\s*room|children'?s? room|\bkids\b|חדר\s*ה?ילדים|ילדים/i],
  ["living", /living\s*room|lounge|salon|\bliving\b|סלון/i],
  ["kitchen", /kitchen|מטבח/i],
  ["bathroom", /bath\s*room|shower|toilet|\bbath\b|מקלחת|אמבטיה|שירותים/i],
  ["bedroom", /bed\s*room|חדר\s*ה?שינה/i],
  ["office", /office|study|חדר\s*ה?עבודה|משרד/i],
];
const ALL_RX = /everything|all the lights|all lights|all rooms|whole (home|house|place)|the house|הכל|הכול|כל הבית|כל האורות|בכל הבית/i;

function roomsIn(t: string): RoomId[] {
  let s = t;
  const out: RoomId[] = [];
  for (const [id, rx] of ROOM_RX) {
    if (rx.test(s)) {
      out.push(id);
      // So "kids bedroom" does not also read as "bedroom".
      s = s.replace(new RegExp(rx.source, "gi"), " ");
    }
  }
  return out;
}

const RX = {
  light: /light|lamp|אור|תאורה|מנור/i,
  ac: /\bac\b|a\/c|air\s*con|aircon|\bcool|\bheat|warm it|מזגן|קירור|לקרר|תקרר|קרר|חימום|תחמם|לחמם/i,
  tv: /\btv\b|television|טלוויזיה|טלויזיה/i,
  boiler: /water heater|boiler|hot water|דוד|מים חמים/i,
  off: /\boff\b|shut|kill|כבה|תכבה|תכבי|תכבו|לכבות|כבו(?:\s|$)/i,
  on: /\bon\b|turn it on|switch on|\bstart|הדלק|תדליק|תדליקי|תדליקו|להדליק|תפעיל|תפעילי|להפעיל|הפעל/i,
  dim: /\bdim|lower the light|עמעם|תעמעם|תעמעמי|לעמעם/i,
  bright: /brighten|full brightness|max|הגבר|תגביר|חזק/i,
  cool: /\bcool|קרר|קירור/i,
  heat: /\bheat|\bwarm|חמם|חימום/i,
  pct: /(\d{1,3})\s*(%|percent|אחוז)/i,
  deg: /(?:^|[^\d])(1[6-9]|2\d|3[01])(?!\d|\s*%)\s*(°|degrees|deg|מעלות)?/i,
  question: /\?|^\s*(is|are|who|whos|who's|does|what|how|where|anyone|anybody)\b|יש מישהו|האם|מי ב|כמה מעלות|מה הטמפרטורה|ריק\?/i,
  occQ: /anyone|anybody|someone|somebody|empty|occupied|\bwho\b|people|מישהו|ריק|תפוס|נמצא|אף אחד/i,
  tempQ: /temp|how warm|how hot|how cold|degrees|כמה מעלות|טמפרטורה|חם ב|קר ב/i,
  automation:
    /automation|automate|routine|every (day|night|evening|morning)|each (day|night)|whenever|when (it|the|a|nobody|no one)|once (it|the)|before bed|bedtime|pre-?cool|אוטומציה|כל ערב|כל יום|כל לילה|(^|\s)כש|לפני השינה|קירור מראש/i,
  empties: /empty|empties|leave|leaves|nobody|no one|ריק|מתרוקן|אין אף אחד|יוצאים|יוצא/i,
  precool: /pre-?cool|before bed|bedtime|לפני השינה|קירור מראש|cool/i,
};

export const isHebrew = (t: string) => /[֐-׿]/.test(t);

function split(t: string): string[] {
  return t
    .split(/\s+and then\s+|\s+and\s+|\s+then\s+|[,;]\s*|\.\s+|\s+ו(?=ת|ה|ל)/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parse(text: string): Intent {
  const lang: Lang = isHebrew(text) ? "he" : "en";
  const t = text.trim();
  if (!t) return { kind: "miss", lang };

  if (RX.automation.test(t)) {
    const rooms = roomsIn(t);
    if (RX.empties.test(t)) return { kind: "bundle", lang, bundle: smartBundle(rooms[0] ?? "bathroom", lang) };
    if (RX.precool.test(t) || rooms.includes("bedroom")) return { kind: "bundle", lang, bundle: precoolBundle(lang) };
    return { kind: "clarify", lang };
  }

  if (RX.question.test(t)) {
    const rooms = roomsIn(t);
    if (RX.tempQ.test(t)) return { kind: "ask", lang, topic: "temp", rooms };
    if (RX.occQ.test(t) || rooms.length) return { kind: "ask", lang, topic: "occupancy", rooms };
  }

  const actions: Action[] = [];
  const notes: string[] = [];
  let ctxRooms: RoomId[] = [];
  let ctxDev: Device | null = null;
  let ctxOp: Action["op"] | null = null;
  let ctxVal: number | undefined;

  for (const clause of split(t)) {
    let rooms = roomsIn(clause);
    if (ALL_RX.test(clause)) rooms = ROOMS.map((r) => r.id);

    let device: Device | null = RX.boiler.test(clause)
      ? "boiler"
      : RX.tv.test(clause)
        ? "tv"
        : RX.ac.test(clause)
          ? "ac"
          : RX.light.test(clause)
            ? "light"
            : null;
    const pct = clause.match(RX.pct);
    const deg = pct ? null : clause.match(RX.deg);
    let op: Action["op"] | null = null;
    let value: number | undefined;

    if (RX.off.test(clause)) op = "off";
    else if (pct) {
      op = "pct";
      value = Math.min(100, Number(pct[1]));
      device = device === "ac" ? "light" : (device ?? "light");
    } else if (RX.dim.test(clause)) {
      op = "pct";
      value = 30;
      device = "light";
    } else if (RX.bright.test(clause)) {
      op = "pct";
      value = 100;
      device = "light";
    } else if (RX.heat.test(clause)) {
      op = "heat";
      device = "ac";
      value = deg ? Number(deg[1]) : 24;
    } else if (RX.cool.test(clause)) {
      op = "cool";
      device = "ac";
      value = deg ? Number(deg[1]) : 23;
    } else if (deg && (device === "ac" || device === null)) {
      op = "cool";
      device = "ac";
      value = Number(deg[1]);
    } else if (RX.on.test(clause)) op = "on";

    // Context carries across clauses: "turn off the kitchen and the bathroom".
    if (!op && rooms.length && ctxOp) {
      op = ctxOp;
      value = ctxVal;
      device = device ?? ctxDev;
    }
    if (!rooms.length) {
      if (device === "tv") rooms = ["living"];
      else if (device === "boiler") rooms = ["kitchen"];
      else rooms = ctxRooms;
    }
    if (!op || !rooms.length) continue;
    if (!device) device = op === "off" ? "all" : "light";

    for (const id of rooms) {
      const r = room(id);
      if (device === "ac" && !r.ac) {
        if (rooms.length === 1) notes.push(lang === "he" ? `אין מזגן ב${r.heDef}.` : `The ${r.en} has no AC.`);
        continue;
      }
      if (device === "tv" && !r.tv) continue;
      if (device === "boiler" && !r.boiler) continue;
      actions.push({ room: id, device, op, value });
    }
    ctxRooms = rooms;
    ctxDev = device;
    ctxOp = op;
    ctxVal = value;
  }

  if (!actions.length && !notes.length) return { kind: "miss", lang };
  return { kind: "do", lang, actions, notes };
}

export function apply(d: HomeDevices, actions: Action[]): HomeDevices {
  const n: HomeDevices = structuredClone(d);
  for (const a of actions) {
    const x = n[a.room];
    const all = a.device === "all";
    if (a.device === "light" || all) {
      if (a.op === "off") x.light = { on: false, pct: 0 };
      else if (a.op === "on") x.light = { on: true, pct: x.light.pct || 80 };
      else if (a.op === "pct") x.light = { on: (a.value ?? 0) > 0, pct: a.value ?? 0 };
    }
    if ((a.device === "ac" || all) && x.ac) {
      if (a.op === "off") x.ac = { ...x.ac, mode: "off" };
      else if (a.op === "cool" || a.op === "heat") x.ac = { mode: a.op, target: a.value ?? x.ac.target };
      else if (a.op === "on") x.ac = { ...x.ac, mode: "cool" };
    }
    if ((a.device === "tv" || all) && x.tv !== undefined) x.tv = a.op === "off" ? false : a.op === "on" ? true : x.tv;
    if ((a.device === "boiler" || all) && x.boiler !== undefined) x.boiler = a.op === "off" ? false : a.op === "on" ? true : x.boiler;
  }
  return n;
}

/* -------------------------------------------------------------- replies */

function phrase(a: Action, lang: Lang, d: HomeDevices): string {
  const r = room(a.room);
  const ac = d[a.room].ac;
  if (lang === "he") {
    const inR = `ב${r.heDef}`;
    switch (a.device) {
      case "all":
        return `הכל ${inR} כבוי`;
      case "light":
        return a.op === "off" ? `האורות ${inR} כבויים` : a.op === "pct" ? `האורות ${inR} על ${a.value}%` : `האורות ${inR} דולקים`;
      case "ac":
        return a.op === "off" ? `המזגן ${inR} כבוי` : ac?.mode === "heat" ? `המזגן ${inR} מחמם ל-${ac.target}°` : `המזגן ${inR} מקרר ל-${ac?.target}°`;
      case "tv":
        return a.op === "off" ? `הטלוויזיה ${inR} כבויה` : `הטלוויזיה ${inR} דולקת`;
      case "boiler":
        return a.op === "off" ? "הדוד כבוי" : "הדוד דולק";
    }
  }
  const the = `the ${r.en}`;
  switch (a.device) {
    case "all":
      return `everything in ${the} is off`;
    case "light":
      return a.op === "off" ? `${the} lights are off` : a.op === "pct" ? `${the} lights are at ${a.value}%` : `${the} lights are on`;
    case "ac":
      return a.op === "off" ? `${the} AC is off` : ac?.mode === "heat" ? `${the} AC is heating to ${ac.target}°` : `${the} AC is cooling to ${ac?.target}°`;
    case "tv":
      return a.op === "off" ? "the TV is off" : "the TV is on";
    case "boiler":
      return a.op === "off" ? "the water heater is off" : "the water heater is on";
  }
}

export function chip(a: Action, lang: Lang, d: HomeDevices): string {
  const r = room(a.room);
  const ac = d[a.room].ac;
  if (lang === "he") {
    const dev = { all: "הכל", light: "אורות", ac: "מזגן", tv: "טלוויזיה", boiler: "דוד" }[a.device];
    const val =
      a.op === "off" ? "כבוי" : a.op === "pct" ? `${a.value}%` : a.device === "ac" ? `${ac?.mode === "heat" ? "חימום" : "קירור"} ${ac?.target}°` : "דולק";
    return `${dev} ב${r.heDef} ← ${val}`;
  }
  const dev = { all: "Everything", light: "lights", ac: "AC", tv: "TV", boiler: "water heater" }[a.device];
  const val = a.op === "off" ? "off" : a.op === "pct" ? `${a.value}%` : a.device === "ac" ? `${ac?.mode} ${ac?.target}°` : "on";
  return a.device === "all" ? `${roomName(a.room)}: all off` : `${roomName(a.room)} ${dev} → ${val}`;
}

export function doneReply(actions: Action[], notes: string[], lang: Lang, d: HomeDevices): string {
  const allOff = actions.length >= ROOMS.length && actions.every((a) => a.device === "all");
  const parts = allOff ? [lang === "he" ? "הכל בבית כבוי" : "everything in the home is off"] : actions.map((a) => phrase(a, lang, d));
  let body = "";
  if (parts.length) {
    if (lang === "he") body = "בוצע. " + parts.reduce((acc, p, i) => (i === 0 ? p : i === parts.length - 1 ? `${acc}, ו${p}` : `${acc}, ${p}`), "") + ".";
    else {
      const ps = parts.map((p, i) => (i === 0 ? cap(p) : p));
      body = "Done. " + (ps.length === 1 ? ps[0] : ps.slice(0, -1).join(", ") + ", and " + ps.at(-1)) + ".";
    }
  }
  return [body, ...notes].filter(Boolean).join(" ");
}

export function occReply(rooms: RoomId[], o: HomeOcc, lang: Lang): string {
  const list = rooms.length ? rooms : ROOMS.map((r) => r.id);
  if (list.length > 1) {
    if (lang === "he") {
      const w = { occupied: "יש מישהו", empty: "ריק", unknown: "לא ידוע" };
      return list.map((id) => `${room(id).he}: ${w[o[id].state]}`).join(". ") + ". מצב לא ידוע אף פעם לא נספר כריק.";
    }
    return list.map((id) => `${roomName(id)}: ${o[id].state}`).join(". ") + ". Unknown is never counted as empty.";
  }
  const id = list[0];
  const r = room(id);
  const x = o[id];
  const why = REASON[x.reason][lang] + (x.state === "unknown" ? "" : lang === "he" ? ` מאז ${clock(x.since, false)}.` : ` Since ${clock(x.since, false)}.`);
  if (lang === "he") {
    if (x.state === "occupied") return `כן, יש מישהו ב${r.heDef}. ${why}`;
    if (x.state === "empty") return `אין אף אחד ב${r.heDef}. ${why}`;
    return `אין לי דרך לדעת, ולכן ${r.heDef} לא נחשב ריק. ${why}`;
  }
  if (x.state === "occupied") return `Yes, someone is in the ${r.en}. ${why}`;
  if (x.state === "empty") return `The ${r.en} is empty. ${why}`;
  return `I can't tell, so I won't call the ${r.en} empty. ${why}`;
}

export function tempReply(rooms: RoomId[], d: HomeDevices, lang: Lang): string {
  const list = rooms.length ? rooms : ROOMS.filter((r) => r.temp).map((r) => r.id);
  return list
    .map((id) => {
      const r = room(id);
      const ac = d[id].ac;
      if (!r.temp) return lang === "he" ? `אין מדחום ב${r.heDef}.` : `The ${r.en} has no thermometer.`;
      if (lang === "he")
        return `ב${r.heDef} ${r.temp}°${ac ? (ac.mode === "off" ? ", המזגן כבוי" : `, המזגן ${ac.mode === "heat" ? "מחמם" : "מקרר"} ל-${ac.target}°`) : ""}.`;
      return `It's ${r.temp}° in the ${r.en}${ac ? (ac.mode === "off" ? ", and the AC is off" : `, and the AC is set to ${ac.mode} ${ac.target}°`) : ""}.`;
    })
    .join(" ");
}

export const MISS = {
  en: "I didn't catch a room or a device there. This demo only knows a fixed set of phrasings (the real Ziggy hands the sentence to a tool-calling model). Try one of the suggestions.",
  he: "לא זיהיתי חדר או מכשיר. ההדגמה מכירה רק משפטים מסוימים (זיגי האמיתי מעביר את המשפט למודל שפה עם כלים). נסו אחת ההצעות.",
};
export const CLARIFY = {
  en: "Happy to build that. Tell me when it should run, for example \"turn off the bathroom light when it's empty\" or \"pre-cool the bedroom before bed\".",
  he: "אשמח לבנות. מתי זה צריך לפעול? למשל \"תכבה את האור במקלחת כשהיא ריקה\" או \"קירור מראש לחדר השינה לפני השינה\".",
};

/* -------------------------------------------------------------- bundles */

export function precoolBundle(lang: Lang): Bundle {
  const he = lang === "he";
  return {
    kind: "precool",
    room: "bedroom",
    lang,
    name: he ? "קירור מראש לחדר השינה" : "Pre-cool the bedroom",
    rationale: he
      ? "חדר השינה מגיע ל-25° ברוב הערבים. הפעלת המזגן ב-22:00 תקרר אותו עד השינה, והוא יכבה אם החלון נפתח."
      : "The bedroom reaches 25° most evenings. Starting the AC at 22:00 means it is cool by bedtime, and it switches off if the window opens.",
    items: [
      { id: "cool", label: he ? "קירור חדר השינה ב-22:00" : "Cool the bedroom at 22:00", detail: he ? "כל יום ב-22:00, קירור ל-23°" : "Every day at 22:00, cool to 23°", included: true },
      {
        id: "window",
        label: he ? "המזגן כבה כשהחלון נפתח" : "AC off when the window opens",
        detail: he ? "כשהחלון נשאר פתוח דקה" : "When the window stays open for 1 min",
        included: true,
      },
    ],
    voice: he ? "\"תכין את חדר השינה\"" : "\"get the bedroom ready\"",
  };
}

export function smartBundle(id: RoomId, lang: Lang): Bundle {
  const r = room(id);
  const he = lang === "he";
  const sensor = r.sensors.door ? (he ? "חיישן דלת וחיישן תנועה" : "a door sensor and a motion sensor") : r.sensors.mmwave ? (he ? "חיישן נוכחות mmWave" : "an mmWave presence sensor") : he ? "חיישן תנועה" : "a motion sensor";
  const items: BundleItem[] = [
    {
      id: "lights",
      label: he ? `כיבוי אורות כשאין אף אחד ב${r.heDef}` : `Lights off when the ${r.en} is empty`,
      detail: he ? "מצב לא ידוע אף פעם לא נחשב ריק" : "Unknown never counts as empty",
      included: true,
      timeout: 1,
    },
  ];
  if (r.ac) items.push({ id: "ac", label: he ? "גם המזגן כבה" : "AC off too", detail: he ? "באותו רגע" : "At the same moment", included: true });
  return {
    kind: "smart",
    room: id,
    lang,
    name: he ? `חדר חכם: ${r.he}` : `Smart room: ${r.en}`,
    rationale: hasSources(r)
      ? he
        ? `ב${r.heDef} יש ${sensor}, אז זיגי יודע מתי החדר מתרוקן. האורות כבים אחרי זמן ההמתנה. חיישן שלא זמין אף פעם לא נחשב חדר ריק.`
        : `The ${r.en} has ${sensor}, so Ziggy knows when it empties. Lights go off after the timeout, and a sensor that drops out never counts as an empty room.`
      : he
        ? `ב${r.heDef} אין חיישן נוכחות.`
        : `The ${r.en} has no occupancy sensor.`,
    items,
    lint: hasSources(r)
      ? undefined
      : he
        ? `המצב ב${r.heDef} תמיד לא ידוע, אז האוטומציה הזאת לעולם לא תפעל. צריך קודם חיישן נוכחות.`
        : `The ${r.en}'s occupancy is always unknown, so this would never fire. It needs a presence sensor first.`,
  };
}

export interface Automation {
  id: string;
  kind: Bundle["kind"];
  room: RoomId;
  name: string;
  timeout: number;
  acToo: boolean;
  /** Sim time it was accepted. A trigger needs a transition after this. */
  created: number;
  firedSince: number | null;
}
