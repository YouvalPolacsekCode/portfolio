import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Screen, Phone, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { SiteViewer } from "@/components/demos/sitesmith/SiteViewer";
import { Gates } from "@/components/demos/sitesmith/Gates";
import { CAPTION } from "@/components/demos/sitesmith/designs";
import { bySlug } from "@/lib/work";

const p = bySlug("sitesmith");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const PIPELINE: { step: string; person?: boolean }[] = [
  { step: "Find" },
  { step: "Score" },
  { step: "Brief" },
  { step: "Call", person: true },
  { step: "Build" },
  { step: "Gates" },
  { step: "Send", person: true },
];

const RULES: { rule: string; how: string }[] = [
  { rule: "No invented facts", how: "A number, price or promise reaches a page only if a verified claim backs it." },
  { rule: "Hebrew is edited, not rewritten", how: "An editor model changes as little as it can. Two checkers follow; the stricter wins." },
  { rule: "Compiling is not QA", how: "Every page is rendered at five widths with axe and Lighthouse, and a person looks." },
  { rule: "Images never pose as the work", how: "Generated imagery is labelled as illustration on the page." },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <div className="relative pe-[16%] pb-[6%]">
              <Screen
                k="sitesmith/sign-tyres/desktop-fold"
                alt="SiteSmith sample design for a fictional tyre shop: an enamel street sign on a street at night"
                priority
                sizes="(min-width:1024px) 50vw, 90vw"
              />
              <div className="absolute end-0 bottom-0 w-[27%]">
                <div className="border border-rule-strong bg-night p-[4px]">
                  <div className="relative aspect-[390/844] overflow-hidden">
                    <Shot k="sitesmith/sign-tyres/mobile-fold" alt="The same design on a phone" sizes="180px" priority className="absolute inset-0 h-full object-top" />
                  </div>
                </div>
              </div>
            </div>
            <Caption>{CAPTION}</Caption>
          </figure>
        }
      />

      <Chapter
        title="A site worth showing has to exist before the sale."
        aside={
          <figure className="max-w-[320px] lg:ms-auto">
            <Phone k="sitesmith/widgets-pilates/mobile-fold" alt="A SiteSmith sample design on a phone: a pilates studio as a home screen of widgets" sizes="(min-width:1024px) 22vw, 70vw" />
            <Caption>A demo the owner sees before paying anything. Fictional business.</Caption>
          </figure>
        }
      >
        <p>
          Israeli trades run on a phone number and an Instagram page. A template won&apos;t sell to them, and a hand-made
          site costs too much to build on spec.
        </p>
        <p>
          SiteSmith finds them, briefs a person to call, and after a yes builds a bespoke demo in{" "}
          <strong>30 to 80 minutes</strong>. A product I&apos;m taking to market, not client work.
        </p>
      </Chapter>

      {/* Featured: the building */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="building-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="building-h" className="t-display max-w-[14ch] lg:col-span-7">
              A salon that is a building.
            </h2>
            <p className="max-w-[44ch] text-ink-2 lg:col-span-5">
              Every floor is a section and the lift is the menu. Scroll down and you arrive at the salon&apos;s front door.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,28%)] items-start gap-4 md:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <Screen
                video="sitesmith/building-salon/scroll"
                alt="Sample design for a fictional hair salon in Kfar Saba, scrolling from the roof down to the street"
                ratio="16/10"
              />
            </div>
            <div className="lg:col-span-3">
              <Phone k="sitesmith/building-salon/mobile-fold" alt="The same design on a phone, with the lift as the menu" className="max-w-[300px]" sizes="(min-width:1024px) 22vw, 28vw" />
            </div>
          </div>
          <Caption>{CAPTION}</Caption>
        </Wrap>
      </section>

      {/* The rest of the range */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="designs-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="designs-h" className="t-h2 max-w-[18ch] lg:col-span-7">
              Fourteen styles, and one-offs beyond them.
            </h2>
            <p className="max-w-[44ch] text-ink-2 lg:col-span-5">
              SiteSmith&apos;s reference designs, the bar every real demo is built to. Pick one.
            </p>
          </Reveal>
          <div className="mt-10">
            <SiteViewer />
          </div>
        </Wrap>
      </section>

      {/* Pipeline */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="pipe-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="pipe-h" className="t-h2 max-w-[20ch] lg:col-span-7">
              Machines find and draft. People call and send.
            </h2>
            <p className="max-w-[44ch] text-ink-2 lg:col-span-5">
              Only a person can move a lead forward. SiteSmith sends nothing on its own.
            </p>
          </Reveal>
          <ol className="mt-10 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-4 lg:grid-cols-7">
            {PIPELINE.map((s, n) => (
              <li key={s.step} className={`relative p-4 md:p-5 ${s.person ? "bg-accent-wash" : "bg-paper"}`}>
                <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] ${s.person ? "bg-accent" : "bg-transparent"}`} />
                <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</p>
                <p className="t-h3 mt-2">{s.step}</p>
                <p className="mt-1 text-[0.85rem] font-[520] text-ink-2">{s.person ? "A person" : "SiteSmith"}</p>
              </li>
            ))}
            <li aria-hidden className="bg-paper lg:hidden" />
          </ol>
        </Wrap>
      </section>

      {/* Rules */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="rules-h">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="rules-h" className="t-h2 max-w-[16ch]">
              Taste, enforced in code.
            </h2>
            <p className="mt-6 max-w-[36ch] text-ink-2">Each rule is a gate in the pipeline, not a line in a prompt.</p>
          </Reveal>
          <dl className="border-t border-rule lg:col-span-8">
            {RULES.map((r) => (
              <div key={r.rule} className="grid gap-1 border-b border-rule py-5 md:grid-cols-[15rem_1fr] md:gap-6">
                <dt className="font-[560] text-ink">{r.rule}</dt>
                <dd className="text-ink-2">{r.how}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <Chapter
        title="Measured failures stay in the docs."
        aside={
          <figure className="border border-rule bg-paper p-5 md:p-8">
            <p className="font-[540]">First-look score over three rounds</p>
            <div className="mt-6 flex h-56 items-end gap-4 border-b border-rule md:gap-8" role="img" aria-label="First-look score rose from 4 to 6 to 7.5 out of 10 over three rounds; unattended runs scored 4">
              {[4, 6, 7.5].map((v, n) => (
                <div key={v} className="flex flex-1 flex-col items-center justify-end gap-2 self-stretch">
                  <span className="num text-[1.6rem] font-[520] leading-none">{v}</span>
                  <div className={`w-full ${n === 2 ? "bg-accent" : "bg-rule-strong"}`} style={{ height: `${(v / 10) * 100}%` }} />
                </div>
              ))}
              <div className="flex flex-1 flex-col items-center justify-end gap-2 self-stretch">
                <span className="num text-[1.6rem] font-[520] leading-none text-ink-3">4</span>
                <div className="w-full border border-dashed border-rule-strong" style={{ height: "40%" }} />
              </div>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-4 text-center md:gap-8">
              {["Round 1", "Round 2", "Round 3", "Auto runs"].map((l) => (
                <span key={l} className="t-spec text-ink-3">
                  {l}
                </span>
              ))}
            </div>
            <Caption>Out of 10, from the status doc.</Caption>
          </figure>
        }
      >
        <p>
          Unattended runs scored 4 out of 10, so they were switched off. Demos are now built by a supervised Claude Code
          session from a written brief, a pattern and a style.
        </p>
        <p>The critic has no praise channel: it can only report problems.</p>
      </Chapter>

      <DemoStage title="Run the factual gate." intro={<>Six lines a copy model wrote for a tyre shop. The gate is the product&apos;s own rules.</>}>
        <Gates />
      </DemoStage>

      <Proof
        p={p}
        note="Commits, decision records and the style count come from the repository. The five widths are the rendered-QA viewports."
      />
    </CaseRoot>
  );
}
