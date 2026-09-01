/**
 * Project index.
 *
 * Every number in this file was counted from the actual repository, not
 * estimated. The command that produced each one is recorded next to it so any
 * figure on the site can be re-derived in about ten seconds. Counts are as of
 * 2026-08-31.
 */

export type ProjectId = "ziggy" | "jeff" | "define" | "defensible";

export interface Stat {
  value: string;
  label: string;
}

export interface Project {
  id: ProjectId;
  index: string;
  name: string;
  tagline: string;
  /** One sentence: what broke in the real world to start this. */
  pain: string;
  href: string;
  /** CSS custom property that carries this project's identity colour. */
  colorVar: string;
  cover: string;
  coverAlt: string;
  stats: Stat[];
  stack: string[];
  live?: { label: string; href: string };
}

export const PROJECTS: Project[] = [
  {
    id: "ziggy",
    index: "01",
    name: "Ziggy",
    tagline: "A smart home you can buy in a box, running in real houses",
    pain: "The air conditioner switched itself off while someone was still in the room.",
    href: "/ziggy",
    colorVar: "var(--ziggy)",
    cover: "/shots/ziggy-device.png",
    coverAlt:
      "Ziggy's device control page on a wall tablet, showing a dimmable office lamp at 20 percent with brightness and colour temperature sliders",
    stats: [
      // git rev-list --count --all
      { value: "979", label: "commits" },
      // ls backend/routers/*.py | wc -l
      { value: "50", label: "API routers" },
      // ls services/*.py | wc -l
      { value: "134", label: "service modules" },
      // ls tests/test_*.py | wc -l
      { value: "151", label: "test files" },
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "React 18",
      "Home Assistant",
      "Zigbee",
      "Matter",
      "MQTT",
      "Capacitor",
      "Fly.io",
    ],
    live: { label: "ziggy-home.com", href: "https://ziggy-home.com" },
  },
  {
    id: "jeff",
    index: "02",
    name: "Jeff",
    tagline: "An AI chief of staff that cannot email anyone without a tap",
    pain: "An assistant with real credentials is only useful if it is also structurally unable to misuse them.",
    href: "/jeff",
    colorVar: "var(--jeff)",
    cover: "",
    coverAlt: "",
    stats: [
      // git rev-list --count --all
      { value: "109", label: "commits" },
      // grep -oE '"(A1|A2|A3)"' jeff/tools.py | sort | uniq -c
      { value: "47", label: "tools, tiered" },
      // git ls-files 'tests/*' | grep -c test_
      { value: "40", label: "test files" },
      // find data_local/brain -name '*.md' | wc -l
      { value: "167", label: "vault notes" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Claude tool use",
      "Gmail API",
      "Google Calendar",
      "Notion",
      "GitHub",
      "Obsidian",
      "Fly.io",
    ],
  },
  {
    id: "define",
    index: "03",
    name: "Define Your Home",
    tagline: "A configurator where the house assembles itself as you answer",
    pain: "Nobody knows which smart home kit they need, and every buying guide is really a sales funnel.",
    href: "/define",
    colorVar: "var(--define)",
    cover: "/shots/define-home.jpg",
    coverAlt:
      "The Define Your Home builder with four rooms revealed as puzzle pieces cut from one photoreal apartment render",
    stats: [
      // find src/define -type f | wc -l
      { value: "12", label: "source files" },
      // node --test src/define/*.test.mjs
      { value: "37", label: "tests, all green" },
      { value: "0", label: "runtime deps" },
      { value: "2", label: "languages, RTL and LTR" },
    ],
    stack: [
      "React",
      "Vanilla JS engine",
      "SVG clip paths",
      "node:test",
      "Hebrew RTL",
      "Plausible",
    ],
    live: {
      label: "ziggy-home.com/#/define",
      href: "https://ziggy-home.com/#/define",
    },
  },
  {
    id: "defensible",
    index: "04",
    name: "Defensible",
    tagline: "A curriculum built from the bugs in my own systems",
    pain: "I could ship things I could not fully explain. That is a short-term advantage and a long-term problem.",
    href: "/defensible",
    colorVar: "var(--defensible)",
    cover: "/shots/defensible-module.png",
    coverAlt:
      "A Defensible module on trust boundaries, showing the Concept, Case, Check, Defend and Fix it tabs above a diagram of untrusted inputs reaching one prompt",
    stats: [
      { value: "17", label: "modules" },
      { value: "3", label: "parts" },
      { value: "5", label: "stages per module" },
      { value: "2", label: "codebases audited" },
    ],
    stack: ["React", "Inline SVG", "Static hosting"],
    live: {
      label: "Open the curriculum",
      href: "https://youvalpolacsekcode.github.io/defensible/",
    },
  },
];

export const byId = (id: ProjectId): Project =>
  PROJECTS.find((p) => p.id === id)!;

/** Contact and identity, in one place so nothing drifts between pages. */
export const ME = {
  name: "Youval Polacsek",
  role: "Product Engineer",
  currently: "Solutions Engineer at Optimove",
  location: "Israel",
  email: "silentyouval@gmail.com",
  github: "https://github.com/YouvalPolacsekCode",
};
