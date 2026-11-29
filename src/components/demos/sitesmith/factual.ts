/**
 * A browser port of SiteSmith's deterministic factual gate
 * (packages/qa/src/factual.ts). The phrase list and the number rule are the
 * product's own; the business and its claims below are fictional.
 */

export type Claim = { id: string; key: string; label: string; text: string; source: string };

/** Fictional VERIFIED claims for the sample tyre shop. */
export const CLAIMS: Claim[] = [
  { id: "c1", key: "address", label: "Address", text: "רחוב המלאכה 14, חולון", source: "Places listing" },
  { id: "c2", key: "rating", label: "Rating", text: "4.7 · 112 ביקורות בגוגל", source: "Places listing" },
  { id: "c3", key: "hours", label: "Opens", text: "07:30", source: "Places listing" },
  { id: "c4", key: "phone", label: "Phone", text: "050-000-4417", source: "Owner, on the call" },
  { id: "c5", key: "services", label: "Services", text: "פנצ׳רים, צמיגים, איזון וכיוון פרונט", source: "Owner, on the call" },
];

/** Phrases that are claims in disguise, allowed only with a matching VERIFIED claim key. */
const RISKY: { re: RegExp; needs?: string; msg: string }[] = [
  { re: /הכי טוב|הטוב ביותר|מספר\s?1|#1|המוביל|מובילים בתחום|הזול ביותר|הכי זול/, msg: "Superlative or ranking" },
  { re: /אחריות|מובטח|מבטיחים|הבטחה|גרנטי/, needs: "guarantee", msg: "Guarantee" },
  { re: /24\/7|24 שעות|מסביב לשעון|זמינות מלאה/, needs: "hours_24_7", msg: "24/7 availability" },
  { re: /תוך\s+\d+\s*(דקות|שעות|שעה)|הגעה מהירה|מגיעים מהר|תוך שעה/, needs: "response_time", msg: "Response time" },
  { re: /שנות ניסיון|שנות ו?ותק|(?<![א-ת])[בה]?ו?ותק של/, needs: "since_year", msg: "Experience" },
  { re: /מוסמך|מורשה|רישיון|תעודת/, needs: "license", msg: "Licence or certificate" },
  { re: /\d+\s*%|אחוז/, msg: "Percentage or statistic" },
  { re: /לקוחות מרוצים|אלפי לקוחות|מאות לקוחות/, msg: "Customer count" },
  { re: /₪|ש"ח|שקל|מחיר(ים)? (החל|מ-)/, needs: "price", msg: "Price" },
];

export type Issue = { kind: string; match: string };

export function scan(text: string, claims: Claim[] = CLAIMS): Issue[] {
  const keys = new Set(claims.map((c) => c.key));
  const facts = claims.map((c) => c.text).join(" ");
  const issues: Issue[] = [];
  for (const r of RISKY) {
    const m = text.match(r.re);
    if (m && !(r.needs && keys.has(r.needs))) issues.push({ kind: r.msg, match: m[0] });
  }
  // Any number with two or more digits must appear in the verified facts.
  for (const n of text.match(/\d[\d,.:]*\d/g) ?? []) {
    if (!facts.includes(n)) issues.push({ kind: "Number with no claim", match: n });
  }
  return issues;
}

/** Draft lines a copywriter model might produce, with an English gloss. */
export const DRAFT: { he: string; en: string }[] = [
  { he: "תקר בדרך? עוצרים אצל עזרא.", en: "Flat on the road? Stop at Ezra's." },
  { he: "הפנצ׳רייה הכי טובה בחולון.", en: "The best tyre shop in Holon." },
  { he: "30 שנות ניסיון בצמיגים.", en: "30 years of experience with tyres." },
  { he: "4.7 כוכבים, 112 ביקורות בגוגל.", en: "4.7 stars, 112 Google reviews." },
  { he: "תיקון פנצ׳ר תוך 10 דקות, מובטח.", en: "A puncture fixed in 10 minutes, guaranteed." },
  { he: "פותחים ב-07:30.", en: "Open from 07:30." },
];
