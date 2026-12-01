import type { Metadata } from "next";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Screen, Phone } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Street } from "@/components/demos/sitesmith/Street";
import { SiteViewer } from "@/components/demos/sitesmith/SiteViewer";
import { Gates } from "@/components/demos/sitesmith/Gates";
import { CAPTION } from "@/components/demos/sitesmith/designs";
import { CLAIMS } from "@/components/demos/sitesmith/factual";
import { bySlug } from "@/lib/work";

const p = bySlug("sitesmith");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const LAYERS: { k: string; d: string; person?: boolean }[] = [
  { k: "Copy deck", d: "The words are written and checked before any HTML exists." },
  { k: "Code rules", d: "Banned phrases, number rules and a Hebrew spell check. No spell checker means fail." },
  { k: "Editor", d: "A model edits as little as it can. Code locks numbers and functional text." },
  { k: "Two checkers", d: "Two models read every line. The stricter one wins." },
  { k: "A person", d: "Reads the exact live version and signs off before it can be sent.", person: true },
  { k: "Corpus", d: "Every bad line that ever went live is now a test that must fail." },
];

const SCORES: { label: string; v: number; dashed?: boolean }[] = [
  { label: "Round 1", v: 4 },
  { label: "Round 2", v: 6 },
  { label: "Round 3", v: 7.5 },
  { label: "Unattended", v: 4, dashed: true },
];

export default function Page() {
  return (
    <World p={p} ledger={<>Live at sitesmith-ai.com and being prepared for commercial use. No demo has led to a sale yet.</>}>
      {/* Hero: the shopfront street */}
      <section className="pt-10 md:pt-14">
        <Wrap className="grid items-end gap-8 lg:grid-cols-12">
          <Lockup p={p} className="lg:col-span-6" />
          <Claim p={p} className="lg:col-span-6 lg:pb-2" />
        </Wrap>
        <PlateMorph p={p} className="mt-12">
          <Street />
        </PlateMorph>
        <Wrap>
          <p className="t-spec -mt-7 max-w-[56ch] pb-10 text-ink-3 md:-mt-8">
            {CAPTION} The stamps are the gates every real demo must pass before a person may send it.
          </p>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. The lead: the tyre shop */}
      <section className="py-16 md:py-24" aria-labelledby="c1">
        <Wrap>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Claim2 className="lg:col-span-6">
              <span id="c1">A site worth showing has to exist before the sale.</span>
            </Claim2>
            <p className="prose-cat lg:col-span-5 lg:col-start-8">
              Israeli trades run on a phone number and an Instagram page. A template won&apos;t persuade them, and a hand-made
              site costs too much to build on spec. SiteSmith makes the bespoke demo cheap: 30 to 80 minutes, measured.
            </p>
          </div>
          <figure className="mt-12 grid grid-cols-[minmax(0,1fr)_minmax(0,26%)] items-end gap-4 md:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <Screen video="sitesmith/sign-tyres/scroll" alt="Sample design for a fictional tyre shop in Holon: an enamel street sign, a street that turns to night, a neon sign set by the opening hours" ratio="16/10" />
            </div>
            <div className="lg:col-span-3">
              <Phone k="sitesmith/sign-tyres/mobile-fold" alt="The same tyre shop design on a phone" className="max-w-[280px]" sizes="(min-width:1024px) 20vw, 26vw" />
            </div>
            <Caption className="col-span-2 lg:col-span-12">
              Ezra Tyres, Holon. The street turns to night and the neon sign follows the opening hours. {CAPTION}
            </Caption>
          </figure>
          <figure className="mt-16 grid grid-cols-[minmax(0,26%)_minmax(0,1fr)] items-end gap-4 md:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Phone k="sitesmith/building-salon/mobile-fold" alt="Sample design for a fictional hair salon on a phone, with the lift as the menu" className="max-w-[260px]" sizes="(min-width:1024px) 20vw, 26vw" />
            </div>
            <div className="lg:col-span-9">
              <Screen video="sitesmith/building-salon/scroll" alt="Sample design for a fictional hair salon in Kfar Saba, scrolling from the roof down to the street" ratio="16/10" />
            </div>
            <Caption className="col-span-2 lg:col-span-12">
              Noy Salon, Kfar Saba, as a whole building: every floor is a section and the lift is the menu. {CAPTION}
            </Caption>
          </figure>
        </Wrap>
      </section>

      {/* The range: the site viewer */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="range-h" id="range">
        <Wrap>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Claim2 className="lg:col-span-7">
              <span id="range-h">Fourteen styles, and one-offs beyond them.</span>
            </Claim2>
            <p className="max-w-[44ch] text-ink-2 lg:col-span-5">
              The reference designs every real demo is built to. Pick a trade and scroll the whole page.
            </p>
          </div>
          <div className="mt-10">
            <SiteViewer />
          </div>
        </Wrap>
      </section>

      {/* 3. Facts */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="c3">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Claim2>
              <span id="c3">No fact reaches a page unless a source backs it.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Every number, price and promise is a claim with a source. Pages point at claims by id, and a gate blocks
              anything unbacked. A sparse business gets a sparse page, not an invented one.
            </p>
            <Note minutes={2}>
              <Decision
                decision="Facts reach a page only as verified claims, enforced by code."
                alternatives="Let the model write copy from research notes and proofread it afterwards."
                why="A demo shown to a real owner cannot contain invented facts. A fact from the business's own site counts as verified only when the model's quoted evidence is found in the fetched page."
                tradeoff="Missing facts are recorded as gaps and their sections are left out."
                source="ADR-0007 · packages/qa/src/factual.ts · tests/unit/factual.test.ts"
              />
              <Decision
                decision="The model writes each site's code, but only through deterministic gates."
                alternatives="Keep templates that compose fixed scenes (about 19 in V2)."
                why="An audit found every V2 site was a skin of the same template. Composition can't be chosen from a list; facts and safety can be protected directly: words only from the approved deck, media only through marked slots, the phone link equal to the verified phone, no external URLs."
                tradeoff="Builds are not deterministic, so every version is immutable and its source is stored with it. Two repairs, then the run stops."
                source="ADR-0015, ADR-0026 · packages/creative-v3/src/build/gates.ts"
              />
            </Note>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <div className="border border-rule-strong">
              <p className="t-label border-b border-rule-strong bg-plate px-4 py-2.5 text-ink-2">Verified claims · fictional tyre shop</p>
              <dl>
                {CLAIMS.map((c) => (
                  <div key={c.id} className="grid grid-cols-[2.4rem_6rem_1fr] items-baseline gap-3 border-b border-rule px-4 py-3 last:border-b-0">
                    <dt className="t-spec text-ink-3">{c.id}</dt>
                    <dd className="t-label text-ink-3">{c.label}</dd>
                    <dd className="min-w-0">
                      <span lang="he" dir="rtl" className="block text-[1.02rem] text-ink">
                        {c.text}
                      </span>
                      <span className="t-spec text-ink-3">{c.source}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <Caption>The only facts the page may use. Anything else is stopped; try it in the demo below.</Caption>
          </figure>
        </Wrap>
      </section>

      {/* 4. Hebrew */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="c4">
        <Wrap>
          <Claim2 className="max-w-[28ch]">
            <span id="c4">Hebrew passes six layers, and a person reads it last.</span>
          </Claim2>
          <p className="prose-cat mt-6">
            The words are separated from the design and checked before any page exists, and the server enforces the last step.
          </p>
          <ol className="mt-10 grid border-s border-t border-rule-strong sm:grid-cols-2 lg:grid-cols-6">
            {LAYERS.map((l, n) => (
              <li key={l.k} className={`border-e border-b border-rule-strong p-4 md:p-5 ${l.person ? "bg-ink text-paper" : ""}`}>
                <p className={`t-spec ${l.person ? "" : "text-ink-3"}`}>{String(n + 1).padStart(2, "0")}</p>
                <p className="font-guest mt-3 text-[1.25rem] leading-none">{l.k}</p>
                <p className={`mt-2 text-[0.92rem] leading-snug ${l.person ? "" : "text-ink-2"}`}>{l.d}</p>
              </li>
            ))}
          </ol>
          <div className="max-w-[64ch]">
            <Note minutes={2}>
              <Decision
                decision="A Hebrew gate with no override flag: deck first, code rules, an editor, two checkers, a person's sign-off."
                alternatives="Write copy inside the design pass and proofread the finished page."
                why="A review found Hebrew errors in all 18 live hand-made demos: design talk leaking into copy, slogans, mixed forms of address, unbacked claims about hours."
                tradeoff="Slower demos, and early on the gate stopped on small findings for half an hour. It now retries up to three times, then stops visibly with a fix box on the Desk."
                source="ADR-0038 · packages/core/src/hebrew-gate.ts, hebrew-signoff.ts · scripts/t1/copy.ts"
              />
              <p>
                Rewriting pages that were already live made them worse: the editor deleted functional text and changed a
                rating. Code now locks numbers and functional text, and old demos go through verify, then publish.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 5. Judging */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="c5">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-6">
            <div className="border border-rule-strong p-5 md:p-8">
              <p className="t-label text-ink-3">First-look score, out of 10</p>
              <div className="relative mt-8 flex h-56 items-end gap-4 border-b border-rule-strong md:gap-8" role="img" aria-label="First-look scores over three supervised rounds: 4, 6, then 7.5, below the pass mark of 8. Unattended runs scored 4.">
                <div aria-hidden className="absolute inset-x-0 border-t border-dashed border-ink-3" style={{ bottom: "80%" }}>
                  <span className="t-label absolute -top-5 end-0 text-[0.75rem] text-ink-3">Pass 8</span>
                </div>
                {SCORES.map((s) => (
                  <div key={s.label} className="flex flex-1 flex-col items-center justify-end gap-2 self-stretch">
                    <span className={`font-guest num text-[1.7rem] leading-none ${s.dashed ? "text-ink-3" : "text-ink"}`}>{s.v}</span>
                    <div className={`w-full ${s.dashed ? "border-2 border-dashed border-rule-strong" : "bg-ink"}`} style={{ height: `${s.v * 10}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-4 gap-4 text-center md:gap-8">
                {SCORES.map((s) => (
                  <span key={s.label} className="t-spec text-[0.75rem] text-ink-3">
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
            <Caption>A practice lawyer fixture, recorded as rounds exhausted. From the status doc.</Caption>
          </figure>
          <div className="lg:col-span-5 lg:col-start-8">
            <Claim2>
              <span id="c5">Design is judged against pages the founder scored blind.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              The critic doesn&apos;t invent a score; it ranks a page against fourteen anchors. Unattended runs scored 4, so
              they were switched off, and demos are now built by a supervised Claude Code session.
            </p>
            <Note minutes={2}>
              <Decision
                decision="Judge the first look against blind-scored anchors, in at most three rounds."
                alternatives="A free 1 to 10 model score, which drifts to 6 or 7. Regenerating every stage each round, which made each round a new page with new defects."
                why="Pass is the median of three judges at 8 or more, a majority calling it a wow, and no defect seen by two judges. Rounds 2 and 3 freeze the concept and only patch."
                tradeoff="Library moments trade some originality for reliability, and three judge calls per round."
                source="ADR-0017 · packages/creative-v3/src/critics/firstlook.ts · library/anchors.json"
              />
              <Decision
                decision="Demos are made by supervised headless Claude Code sessions, not the API pipeline."
                alternatives="The automatic API path, then the API builder with render and gate tools."
                why="Two automatic runs scored 4; with tools it passed its gates and still scored 4. A supervised session whose helpers could render and inspect their own page reached 7.5."
                tradeoff="The Mac must be awake and signed in. One blocked demo was restarted about 250 times in a night, so short sessions now count as strikes, three strikes skip the project, and a session silent for 10 minutes is killed."
                source="ADR-0023, ADR-0026 · scripts/supervisor/run.sh"
              />
            </Note>
          </div>
        </Wrap>
      </section>

      <Stage title="Run the factual gate." intro={<>Six lines a copy model drafted for a fictional tyre shop. The rules are the product&apos;s own, ported to the browser.</>}>
        <Gates />
      </Stage>

      <Evidence p={p} />
    </World>
  );
}
