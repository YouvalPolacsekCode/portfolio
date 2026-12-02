/**
 * Verified professional information, as the owner wrote it. Nothing here is
 * inferred: no employer name, no years, no titles beyond what he gave.
 * Dated roles go in HISTORY once he supplies them; the timeline renders only
 * when it has entries.
 */
export const TITLE = "Technology leader and independent product builder";

export const CURRENT = {
  role: "Leads a Customer Solutions Engineering team",
  org: "A global B2B marketing technology SaaS company",
};

export const DISCIPLINES = [
  { t: "Engineering leadership", b: "Leading a Customer Solutions Engineering team through enterprise integrations and technical strategy.", now: true },
  { t: "Solutions engineering", b: "Designing how a product fits a customer's real systems, and proving it works there." },
  { t: "Product management", b: "Deciding what to build, for whom, and what to leave out." },
  { t: "Technical account management", b: "Keeping complex enterprise customers running, and turning their needs into direction." },
];

export const STRENGTHS = [
  "Enterprise-scale integrations",
  "Technical strategy",
  "Complex problem-solving",
  "Team leadership",
  "Cross-functional execution",
];

export const HISTORY: { years: string; role: string; org?: string }[] = [];
