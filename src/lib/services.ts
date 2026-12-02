import type { Slug } from "./work";

/**
 * What a client can hire for. Each service points at products on this site
 * that prove it, so every claim has a working example behind it. No prices,
 * client names or outcomes are claimed here.
 */
export type ServiceId = "product" | "apps" | "ai" | "integrations" | "mvp";

export interface Service {
  id: ServiceId;
  name: string;
  /** In-sentence form. */
  short: string;
  /** One plain sentence: what you get. */
  line: string;
  deliverables: string[];
  proof: Slug[];
}

export const SERVICES: Service[] = [
  {
    id: "product",
    name: "End-to-end product development",
    short: "end-to-end product builds",
    line: "One person from the first idea to a running, maintained product: scope, design, architecture, build and launch.",
    deliverables: ["Product scope and priorities", "UX and interface design", "Architecture and build", "Deployment, monitoring and handover"],
    proof: ["ziggy", "sitesmith"],
  },
  {
    id: "apps",
    name: "Custom web and mobile apps",
    short: "web and mobile apps",
    line: "Fast, accessible apps for the web, iOS and Android, in English, Hebrew or both.",
    deliverables: ["Installable web apps (PWA)", "iOS and Android builds", "Right-to-left and bilingual interfaces", "Interactive 3D and data views"],
    proof: ["revach", "define", "macterm"],
  },
  {
    id: "ai",
    name: "AI agents and automation",
    short: "AI agents and automation",
    line: "Agents and workflows that take real actions, on whichever model tests best, with orchestration, evaluation, approvals and cost limits built in.",
    deliverables: ["Tool-using agents, model chosen by evaluation", "Approval gates for anything outward", "Grounding so answers cite real data", "Evaluation sets, cost caps and monitoring"],
    proof: ["jeff", "reelix", "eon"],
  },
  {
    id: "integrations",
    name: "API integrations and internal systems",
    short: "API integrations and internal systems",
    line: "Connect the tools a business already uses, and build the internal system that sits between them.",
    deliverables: ["API and webhook integrations", "Data sync and reconciliation", "Internal dashboards and admin tools", "Secure connectors for systems without an API"],
    proof: ["keel", "jeff", "revach"],
  },
  {
    id: "mvp",
    name: "Rapid prototypes and MVPs",
    short: "prototypes and MVPs",
    line: "A working version in weeks, real enough to put in front of users or investors, built so it can grow.",
    deliverables: ["Clickable or working prototype", "A focused first release", "A short report on what to build next"],
    proof: ["kinetic", "define", "macterm"],
  },
];

export const ENGAGEMENTS = [
  { k: "Fixed-scope build", v: "A defined product or feature, agreed up front, delivered in weekly working releases." },
  { k: "Prototype sprint", v: "Two to four weeks to turn an idea into something people can use and react to." },
  { k: "Ongoing partner", v: "A few days a month to keep shipping, maintaining and improving a product." },
];

export const PROCESS = [
  { k: "Talk", v: "A short call about the problem, the users and what success looks like." },
  { k: "Scope", v: "A one-page plan: what gets built first, what waits, and the main risks." },
  { k: "Build", v: "Working releases you can try every week, not a reveal at the end." },
  { k: "Hand over", v: "Deployed, documented and tested, so it runs without me." },
];

export const serviceById = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;
