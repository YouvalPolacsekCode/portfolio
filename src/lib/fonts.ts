// Guest display faces: one per product, used only for its name, hero claim
// and its own artefacts (never body or chrome). next/font self-hosts each and
// only pages that apply the class load the files.
import {
  Rubik,
  Bellefair,
  Newsreader,
  EB_Garamond,
  Bricolage_Grotesque,
  Heebo,
  Suez_One,
  Frank_Ruhl_Libre,
  Martian_Mono,
  JetBrains_Mono,
} from "next/font/google";
import type { Slug } from "./work";

const ziggy = Rubik({ subsets: ["latin", "hebrew"], weight: ["500", "700"], variable: "--guest-face", display: "swap", preload: false });
const define = Bellefair({ subsets: ["latin", "hebrew"], weight: "400", variable: "--guest-face", display: "swap", preload: false });
const jeff = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--guest-face", display: "swap", preload: false });
const eon = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--guest-face", display: "swap", preload: false });
const kinetic = Bricolage_Grotesque({ subsets: ["latin"], variable: "--guest-face", display: "swap", preload: false });
const reelix = Heebo({ subsets: ["latin", "hebrew"], weight: ["800", "900"], variable: "--guest-face", display: "swap", preload: false });
const sitesmith = Suez_One({ subsets: ["latin", "hebrew"], weight: "400", variable: "--guest-face", display: "swap", preload: false });
const revach = Frank_Ruhl_Libre({ subsets: ["latin", "hebrew"], weight: ["400", "500", "700"], variable: "--guest-face", display: "swap", preload: false });
const keel = Martian_Mono({ subsets: ["latin"], variable: "--guest-face", display: "swap", preload: false });
const macterm = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--guest-face", display: "swap", preload: false });

export const GUEST: Record<Slug, string> = {
  ziggy: ziggy.variable,
  define: define.variable,
  jeff: jeff.variable,
  eon: eon.variable,
  kinetic: kinetic.variable,
  reelix: reelix.variable,
  sitesmith: sitesmith.variable,
  revach: revach.variable,
  keel: keel.variable,
  macterm: macterm.variable,
};
