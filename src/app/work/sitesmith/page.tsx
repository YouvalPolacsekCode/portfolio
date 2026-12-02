import type { Metadata } from "next";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Street } from "@/components/demos/sitesmith/Street";
import { SiteViewer } from "@/components/demos/sitesmith/SiteViewer";
import { CLAIMS } from "@/components/demos/sitesmith/factual";
import { bySlug } from "@/lib/work";

const p = bySlug("sitesmith");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const LAYERS: { k: string; person?: boolean }[] = [
  { k: "Copy deck" },
  { k: "Code rules" },
  { k: "Editor" },
  { k: "Checkers" },
  { k: "A person", person: true },
  { k: "Corpus" },
];

export default function Page() {
  return (
    <World p={p} ledger={<>Live at sitesmith-ai.com. Pre-revenue.</>}>
      {/* Hero: the shopfront street */}
      <section className="pt-10 md:pt-14">
        <Wrap className="grid items-end gap-8 lg:grid-cols-12">
          <Lockup p={p} className="lg:col-span-6" />
          <Claim p={p} className="lg:col-span-6 lg:pb-2" />
        </Wrap>
        <PlateMorph p={p} className="mt-10 md:mt-12">
          <Street />
        </PlateMorph>
        <Wrap>
          <p className="t-spec -mt-7 max-w-[56ch] pb-6 text-ink-3 md:-mt-8 md:pb-10">Fictional businesses. Stamps are the gates each demo passes.</p>
        </Wrap>
      </section>

      <Skim p={p} />

      <Stage title="Pick a business. See its site." intro={<>Scroll its whole page. A real demo takes 30 to 80 minutes.</>}>
        <SiteViewer />
      </Stage>

      {/* 1. Facts */}
      <section className="border-t border-rule py-12 md:py-24" aria-labelledby="c2">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Claim2>
              <span id="c2">Every fact on a site has a source.</span>
            </Claim2>
            <p className="prose-cat mt-6">Pages point at verified claims by id. A sparse business gets a sparse page, never an invented one.</p>
            <Note minutes={2}>
              <Decision
                decision="Facts reach a page only as verified claims, enforced by code."
                alternatives="Let the model write from research notes, then proofread."
                why="A demo shown to a real owner cannot invent facts. A fact from the business's own site counts only if the quoted evidence is found in the fetched page."
                tradeoff="Missing facts become gaps, and their sections are left out."
                source="ADR-0007 · packages/qa/src/factual.ts"
              />
              <Decision
                decision="The model writes each site's code, but only through deterministic gates."
                alternatives="Fixed templates composing about 19 scenes (V2)."
                why="An audit found every V2 site was a skin of one template. Gates protect words, media slots, the verified phone and external URLs instead."
                tradeoff="Builds aren't deterministic, so each version is immutable and stored. Two repairs, then the run stops."
                source="ADR-0015, ADR-0026 · packages/creative-v3/src/build/gates.ts"
              />
              <Decision
                decision="A Hebrew gate with no override flag."
                alternatives="Write copy inside the design pass and proofread the finished page."
                why="A review found Hebrew errors in all 18 live hand-made demos: design talk in copy, slogans, mixed forms of address, unbacked hours."
                tradeoff="Slower demos. The gate retries three times, then stops visibly with a fix box on the Desk."
                source="ADR-0038 · packages/core/src/hebrew-gate.ts, hebrew-signoff.ts"
              />
            </Note>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <div className="border border-rule-strong">
              <p className="t-label border-b border-rule-strong bg-plate px-4 py-2.5 text-ink-2">Verified claims · fictional tyre shop</p>
              <dl>
                {CLAIMS.slice(0, 4).map((c) => (
                  <div key={c.id} className="grid grid-cols-[2rem_1fr] items-baseline gap-3 border-b border-rule px-4 py-2.5 last:border-b-0 md:grid-cols-[2.4rem_6rem_1fr] md:py-3">
                    <dt className="t-spec text-ink-3">{c.id}</dt>
                    <dd className="t-label hidden text-ink-3 md:block">{c.label}</dd>
                    <dd className="min-w-0">
                      <span lang="he" dir="rtl" className="block text-[1.02rem] text-ink">
                        {c.text}
                      </span>
                      <span className="t-spec hidden text-ink-3 md:block">{c.source}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </figure>
        </Wrap>
      </section>

      {/* 2. Hebrew */}
      <section className="border-t border-rule bg-plate py-12 md:py-24" aria-labelledby="c3">
        <Wrap>
          <Claim2 className="max-w-[28ch]">
            <span id="c3">Six Hebrew checks. A person reads last.</span>
          </Claim2>
          <ol className="mt-8 grid grid-cols-3 border-s border-t border-rule-strong lg:grid-cols-6">
            {LAYERS.map((l, n) => (
              <li key={l.k} className={`border-e border-b border-rule-strong px-3 py-2.5 md:p-5 ${l.person ? "bg-ink text-paper" : ""}`}>
                <p className={`t-spec ${l.person ? "" : "text-ink-3"}`}>{String(n + 1).padStart(2, "0")}</p>
                <p className="font-guest mt-1 text-[0.98rem] leading-tight md:mt-3 md:text-[1.25rem] md:leading-none">{l.k}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <Evidence p={p} items={p.evidence.slice(1)} />
    </World>
  );
}
