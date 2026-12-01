/**
 * A port of Ziggy's Hebrew spoken-text stage (services/speech_text.py,
 * 2026-09-05 Voice Lab): sanitize, pauses, normalize, wordfix. Same regexes,
 * same tables, pure functions. Checked against the Python on a fixed corpus.
 */

const STRIP = /[|*_`#]+/g;
const BULLET = /^\s*[-•·]\s+/gm;
const WS = /\s+/g;

export function sanitize(text: string): string {
  if (!text) return text;
  const out = text.replace(BULLET, "").replace(STRIP, " ").replace(WS, " ").trim();
  return out || text;
}

const COLON_LIST = /:\s+(?=[א-תA-Za-z"״'])/g;
const PAREN = /\s*\(([^)]*)\)/g;

export function pauses(text: string): string {
  return text.replace(COLON_LIST, ". ").replace(PAREN, ", $1");
}

const F_UNITS = ["אפס", "אחת", "שתיים", "שלוש", "ארבע", "חמש", "שש", "שבע", "שמונה", "תשע"];
const M_UNITS = ["אפס", "אחד", "שניים", "שלושה", "ארבעה", "חמישה", "שישה", "שבעה", "שמונה", "תשעה"];
const F_TEENS = ["עשר", "אחת עשרה", "שתים עשרה", "שלוש עשרה", "ארבע עשרה", "חמש עשרה", "שש עשרה", "שבע עשרה", "שמונה עשרה", "תשע עשרה"];
const M_TEENS = ["עשרה", "אחד עשר", "שנים עשר", "שלושה עשר", "ארבעה עשר", "חמישה עשר", "שישה עשר", "שבעה עשר", "שמונה עשר", "תשעה עשר"];
const TENS = ["", "", "עשרים", "שלושים", "ארבעים", "חמישים", "שישים", "שבעים", "שמונים", "תשעים"];

export function numberWords(n: number, gender: "f" | "m" = "f", construct = false): string {
  if (n < 0) return "מינוס " + numberWords(-n, gender, construct);
  const units = gender === "m" ? M_UNITS : F_UNITS;
  const teens = gender === "m" ? M_TEENS : F_TEENS;
  if (construct && n === 2) return gender === "m" ? "שני" : "שתי";
  if (n < 10) return units[n];
  if (n < 20) return teens[n - 10];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    return u === 0 ? TENS[t] : `${TENS[t]} ו${units[u]}`;
  }
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const hundreds = h === 1 ? "מאה" : h === 2 ? "מאתיים" : `${F_UNITS[h]} מאות`;
  return rest === 0 ? hundreds : `${hundreds} ו${numberWords(rest, gender)}`;
}

const NOUN_GENDER: Record<string, "m" | "f"> = {
  מכשירים: "m", מכשיר: "m", חלונות: "m", חלון: "m", אורות: "m", אור: "m",
  אחוז: "m", אחוזים: "m", ימים: "m", יום: "m", חדרים: "m", חדר: "m",
  מזגנים: "m", מזגן: "m", תריסים: "m", תריס: "m", חיישנים: "m", חיישן: "m",
  וואט: "m", ואט: "m", מטרים: "m", ליטר: "m", ליטרים: "m",
  מנורות: "f", מנורה: "f", דקות: "f", דקה: "f", שניות: "f", שנייה: "f",
  שעות: "f", שעה: "f", מעלות: "f", מעלה: "f", משימות: "f", משימה: "f",
  דלתות: "f", דלת: "f", פעמים: "f", פעם: "f", טלוויזיות: "f",
  מחוברים: "m", פעילים: "m", דולקים: "m", כבויים: "m", פתוחים: "m",
  סגורים: "m", שקטים: "m", שקט: "m",
  דולקות: "f", כבויות: "f", פתוחות: "f", סגורות: "f",
};
const ADJECTIVES = new Set(["מחוברים", "פעילים", "דולקים", "כבויים", "פתוחים", "סגורים", "שקטים", "שקט", "דולקות", "כבויות", "פתוחות", "סגורות"]);

const TIME = /(?<!\d)(\d{1,2}):(\d{2})(?!\d)/g;
const TEMP = /(?<![\d.])(-?\d{1,2}(?:\.\d)?)\s*°\s*C?/gi;
const PCT = /(?<![\d.])(\d{1,3}(?:\.\d)?)\s*%/g;
const DECIMAL = /(?<![\d.])(\d{1,3})\.(\d)(?!\d)/g;
const COUNT = /(?<![\d.:,])(\d{1,3})(?![\d:%°])(?!\.\d)(?!,\d)\s+([א-ת]+)/g;
const LONE = /(?<![\d.:,])(\d{1,3})(?![\d:%°])(?!\.\d)(?!,\d)/g;
const PREFIX = /([בלמכשוה])-(?=\d)/g;

const hour12 = (h: number) => (h % 12 === 0 ? 12 : h % 12);

function hourWords(h: number, m: number): string {
  const hw = numberWords(hour12(h), "f");
  if (m === 0) return hw;
  if (m === 30) return `${hw} וחצי`;
  if (m === 15) return `${hw} ורבע`;
  if (m === 45) return `רבע ל${numberWords(hour12(h + 1), "f")}`;
  return `${hw} ${numberWords(m, "f")}`;
}

export function normalize(text: string): string {
  let out = text.replace(PREFIX, "$1");
  out = out.replace(TIME, (_, h, m) => hourWords(Number(h), Number(m)));
  out = out.replace(TEMP, (_, t) => `${t} מעלות`);
  out = out.replace(PCT, (_, p) => `${p} אחוז`);
  out = out.replace(DECIMAL, (_, a, b) => `${numberWords(Number(a), "f")} נקודה ${numberWords(Number(b), "f")}`);
  out = out.replace(COUNT, (all, ns: string, noun: string) => {
    const n = Number(ns);
    let bare = noun;
    let g = NOUN_GENDER[bare];
    if (g === undefined && bare.length > 2 && "והבלמכש".includes(bare[0])) {
      bare = bare.slice(1);
      g = NOUN_GENDER[bare];
    }
    if (g === undefined) return all; // unknown noun: never guess gender
    if (n === 1) {
      const one = g === "m" ? "אחד" : "אחת";
      return ADJECTIVES.has(bare) ? `${one} ${noun}` : `${noun} ${one}`;
    }
    return `${numberWords(n, g, true)} ${noun}`;
  });
  const before = out;
  out = out.replace(LONE, (all, ns: string, offset: number) => {
    const end = offset + all.length;
    return /^\s+[א-ת]/.test(before.slice(end, end + 2)) ? all : numberWords(Number(ns), "f");
  });
  out = out.replace(/(?<![א-ת])([בלמכשוה])(?=\d)/g, "$1-");
  return out.replace(WS, " ").trim();
}

export const WORDFIX: Record<string, string> = {
  הדוד: "הדוּד",
  דוד: "דוּד",
  כוונתי: "כִּוַּנְתִּי",
  כיוונתי: "כִּיוַּנְתִּי",
  ירדו: "יֵרְדוּ",
  השלט: "הַשָּׁלָט",
  שלט: "שָׁלָט",
  מאיה: "מַאיָה",
  ומאיה: "וְמַאיָה",
  ריק: "רֵיק",
  יכבו: "יְכַבּוּ",
  בסלון: "בַּסָּלוֹן",
  במטבח: "בַּמִּטְבָּח",
  בחצר: "בַּחָצֵר",
};
const NIKUD = /[֑-ׇ]/g;
const EDGE = /^([^\p{L}\p{N}_֑-ׇ]*)(.*?)([^\p{L}\p{N}_֑-ׇ]*)$/su;

export function wordfix(text: string): string {
  return text.replace(/(\S+)/g, (tok) => {
    const m = EDGE.exec(tok);
    if (!m) return tok;
    const [, lead, core, tail] = m;
    const rep = WORDFIX[core.replace(NIKUD, "")];
    return rep ? `${lead}${rep}${tail}` : tok;
  });
}

export const STEPS = [
  { key: "sanitize", fn: sanitize, what: "Symbols a voice reads aloud by name are stripped." },
  { key: "pauses", fn: pauses, what: "A colon before a list becomes a full stop; brackets become a comma clause." },
  { key: "normalize", fn: normalize, what: "Times as spoken, units as words, counts in the noun's gender." },
  { key: "wordfix", fn: wordfix, what: "Words the engine misreads get nikud, one word at a time." },
] as const;

export function prepare(text: string) {
  const trail: { key: string; what: string; out: string; changed: boolean }[] = [];
  let cur = text;
  for (const s of STEPS) {
    const next = s.fn(cur);
    trail.push({ key: s.key, what: s.what, out: next, changed: next !== cur });
    cur = next;
  }
  return trail;
}
