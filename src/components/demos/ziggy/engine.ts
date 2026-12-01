/**
 * "Talk to the house": a fictional home and a scripted intent matcher, all
 * pure functions.
 *
 * The home is the same synthetic "Demo Home" used for the app captures
 * (research/scripts/ziggy/mocks.cjs): six rooms, invented devices.
 *
 * The intent matcher is a demo stand-in. The real Ziggy hands the sentence
 * to one tool-calling model that sees the full device directory every turn
 * (core/agent/runner.py); this file only recognises a fixed set of phrasings
 * in English and Hebrew.
 */

export type Lang = "en" | "he";
export type RoomId = "living" | "kitchen" | "bathroom" | "bedroom" | "kids" | "office";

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

/** What the demo home's sensors say at 19:40. The office has no sensor. */
export type OccState = "occupied" | "empty" | "nosensor";
export const INITIAL_OCC: Record<RoomId, { state: OccState; since: string }> = {
  living: { state: "occupied", since: "19:18" },
  kitchen: { state: "empty", since: "19:00" },
  bathroom: { state: "empty", since: "18:45" },
  bedroom: { state: "empty", since: "18:10" },
  kids: { state: "empty", since: "19:00" },
  office: { state: "nosensor", since: "" },
};
/* ---------------------------------------------------------- intent matching */

export type Device = "light" | "ac" | "tv" | "boiler" | "all";
export interface Action {
  room: RoomId;
  device: Device;
  op: "on" | "off" | "pct" | "cool" | "heat";
  value?: number;
}

export type Intent =
  | { kind: "do"; lang: Lang; actions: Action[]; notes: string[] }
  | { kind: "ask"; lang: Lang; topic: "occupancy" | "temp"; rooms: RoomId[] }
  | { kind: "automation"; lang: Lang }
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
    return { kind: "automation", lang };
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
export function occReply(rooms: RoomId[], o: typeof INITIAL_OCC, lang: Lang): string {
  const list = rooms.length ? rooms : ROOMS.map((r) => r.id);
  const one = (id: RoomId) => {
    const r = room(id);
    const x = o[id];
    if (lang === "he") {
      if (x.state === "occupied") return `יש מישהו ב${r.heDef}, מאז ${x.since}.`;
      if (x.state === "empty") return `אין אף אחד ב${r.heDef}, מאז ${x.since}.`;
      return `אין ב${r.heDef} חיישן נוכחות, אז אני לא יודע.`;
    }
    if (x.state === "occupied") return `Someone is in the ${r.en}, since ${x.since}.`;
    if (x.state === "empty") return `The ${r.en} is empty, since ${x.since}.`;
    return `The ${r.en} has no presence sensor, so I can't tell.`;
  };
  return list.map(one).join(" ");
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
  en: "I didn't catch a room or a device there. This demo only knows a fixed set of phrasings; the real Ziggy hands the sentence to a model. Try a suggestion.",
  he: "לא זיהיתי חדר או מכשיר. ההדגמה מכירה רק משפטים מסוימים; זיגי האמיתי מעביר את המשפט למודל. נסו אחת ההצעות.",
};
export const AUTOMATION = {
  en: "That one is an automation. In Ziggy it comes back as a preview you can edit, and nothing is written until you accept it.",
  he: "זו אוטומציה. בזיגי היא חוזרת כתצוגה מקדימה שאפשר לערוך, ושום דבר לא נכתב עד שמאשרים.",
};
