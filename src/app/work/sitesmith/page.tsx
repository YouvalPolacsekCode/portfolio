import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Screen, Phone, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { SiteViewer } from "@/components/demos/sitesmith/SiteViewer";
import { Gates } from "@/components/demos/sitesmith/Gates";
import { DESIGNS, CAPTION, type Design } from "@/components/demos/sitesmith/designs";
import { bySlug } from "@/lib/work";

const p = bySlug("sitesmith");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const PIPELINE: { step: string; who: "machine" | "person"; body: string }[] = [
  { step: "Find", who: "machine", body: "Google Places and web mentions surface local trades with no site, a dated one, or only Instagram." },
  { step: "Score", who: "machine", body: "Deterministic scoring with a factor breakdown: growth, friction and intent, each scored on its own." },
  { step: "Brief", who: "machine", body: "A Hebrew call brief with a pain-first guide, written before anyone picks up the phone." },
  { step: "Call", who: "person", body: "Only a person can mark a lead interested, won, lost or sent. Every change is logged." },
  { step: "Build", who: "machine", body: "After a yes, a supervised Claude Code session builds the demo in 30 to 80 minutes." },
  { step: "Gates", who: "machine", body: "Facts, Hebrew, build and rendered checks. A failure stops the line." },
  { step: "Send", who: "person", body: "The founder sends the link by hand. SiteSmith sends nothing on its own." },
];

const RULES: { rule: string; how: string }[] = [
  {
    rule: "No invented facts",
    how: "A fact reaches a page only as a VERIFIED claim with a source and verbatim evidence. A deterministic gate blocks unbacked numbers, superlatives, guarantees and prices.",
  },
  {
    rule: "Hebrew is edited, not generated twice",
    how: "A copy deck comes first, then code rules and hspell, then an editor model that changes as little as it can, then two checkers. The stricter one wins; a STOP needs a person.",
  },
  {
    rule: "Hand-written HTML is held to the deck",
    how: "Build gates allow only the deck's words, no external URLs, and only phone numbers that were verified.",
  },
  {
    rule: "Compiling is not QA",
    how: "Playwright renders 360, 390, 768, 1280 and 1440 wide, with axe, Lighthouse and DOM metrics. Someone must look at the screenshots.",
  },
  {
    rule: "Taste has no praise channel",
    how: "The critic can only report problems. First-look judges score as a median of three, calibrated against anchors the founder scored blind.",
  },
  {
    rule: "Images never pose as the work",
    how: "Generated imagery is labelled as illustration (הדמיה) on the page, and an image that isn't real in the trade is rejected.",
  },
];

function Plate({ d, n, flip }: { d: Design; n: number; flip: boolean }) {
  return (
    <section className="border-t border-rule py-14 md:py-20" aria-labelledby={`sd-${d.slug}`}>
      <Wrap>
        <Reveal className="grid gap-x-8 gap-y-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")} / 08</p>
            <h3 id={`sd-${d.slug}`} className="t-h2 mt-3">
              {d.trade}, <span className="text-ink-3">{d.town}</span>
            </h3>
          </div>
          <p className="max-w-[44ch] text-ink-2 md:col-span-5">{d.idea}</p>
          <p lang="he" dir="rtl" className="text-xl text-ink-2 md:col-span-2 md:text-end">
            {d.he}
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)_minmax(0,28%)] items-start gap-4 md:gap-8 lg:grid-cols-12">
          <div className={`lg:col-span-9 ${flip ? "lg:order-2" : ""}`}>
            <Screen
              k={`sitesmith/${d.slug}/desktop-fold`}
              video={d.loop ? `sitesmith/${d.slug}/scroll` : undefined}
              alt={`${d.trade} sample design, desktop${d.loop ? ", recorded in motion" : ""}`}
              ratio={d.loop ? "16/10" : "1440/900"}
              sizes="(min-width:1024px) 68vw, 72vw"
            />
          </div>
          <div className={`lg:col-span-3 ${flip ? "lg:order-1" : ""}`}>
            <Phone k={`sitesmith/${d.slug}/mobile-fold`} alt={`${d.trade} sample design, phone`} className="max-w-[300px]" sizes="(min-width:1024px) 22vw, 28vw" />
          </div>
        </div>
        <Caption>{CAPTION}</Caption>
      </Wrap>
    </section>
  );
}

function Pair({ d, n }: { d: Design; n: number }) {
  return (
    <figure className="bg-paper p-5 md:p-8" aria-labelledby={`sd-${d.slug}`}>
      <div className="relative pe-[18%]">
        <Screen k={`sitesmith/${d.slug}/desktop-fold`} alt={`${d.trade} sample design, desktop`} sizes="(min-width:1024px) 40vw, 90vw" />
        <div className="absolute end-0 bottom-[-8%] w-[28%]">
          <div className="border border-rule-strong bg-night p-[4px]">
            <div className="relative aspect-[390/844] overflow-hidden">
              <Shot k={`sitesmith/${d.slug}/mobile-fold`} alt={`${d.trade} sample design, phone`} sizes="160px" className="absolute inset-0 h-full object-top" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-[12%] grid gap-2">
        <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")} / 08</p>
        <h3 id={`sd-${d.slug}`} className="t-h3">
          {d.trade}, {d.town}{" "}
          <span lang="he" dir="rtl" className="ms-1 font-[460] text-ink-3">
            {d.he}
          </span>
        </h3>
        <p className="max-w-[48ch] text-ink-2">{d.idea}</p>
        <Caption className="mt-1">{CAPTION}</Caption>
      </div>
    </figure>
  );
}

export default function Page() {
  const hero = DESIGNS[0];
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure>
            <div className="relative pe-[16%] pb-[6%]">
              <Screen
                k={`sitesmith/${hero.slug}/desktop-fold`}
                alt="SiteSmith sample design for a fictional piano teacher: the site set as a sheet of music with a keyboard at the bottom"
                priority
                sizes="(min-width:1024px) 50vw, 90vw"
              />
              <div className="absolute end-0 bottom-0 w-[27%]">
                <div className="border border-rule-strong bg-night p-[4px]">
                  <div className="relative aspect-[390/844] overflow-hidden">
                    <Shot k={`sitesmith/${hero.slug}/mobile-fold`} alt="The same design on a phone" sizes="180px" priority className="absolute inset-0 h-full object-top" />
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
          <figure className="max-w-[560px] lg:ms-auto">
            <div className="frame overflow-hidden">
              <Shot
                k="sitesmith/_product/site-desktop-fold"
                alt="SiteSmith's own Hebrew landing page: see your site before you pay a shekel"
                sizes="(min-width:1024px) 50vw, 100vw"
                className="aspect-[6/7]"
                position="100% 40%"
              />
            </div>
            <Caption>SiteSmith&apos;s own landing page: &quot;See your site before you pay a shekel.&quot; Contact details masked.</Caption>
          </figure>
        }
      >
        <p>
          Plumbers, garages, salons and lawyers across Israel run on a phone number and an Instagram page. A template
          doesn&apos;t sell to them, and a hand-made site costs too much to build before you know they want one.
        </p>
        <p>
          SiteSmith closes that gap. It finds the businesses, briefs a person to call them, and after a yes builds a
          bespoke Hebrew demo in <strong>30 to 80 minutes</strong> for a few dollars of images. The owner sees their own
          site before paying anything. The price on the landing page is one time, <strong>₪3,000</strong>.
        </p>
      </Chapter>

      {/* The showcase */}
      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="designs-h">
        <Wrap className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 id="designs-h" className="t-display max-w-[14ch]">
              Eight designs, eight ideas.
            </h2>
          </Reveal>
          <Reveal className="prose-cat self-end lg:col-span-6" delay={0.05}>
            <p>
              These are SiteSmith&apos;s reference demos: designed by Claude in SiteSmith design sessions and approved by
              the founder. Every real demo is built to this bar. Each takes one of <strong>5 patterns</strong> in one of{" "}
              <strong>14 styles</strong>, or goes further as a one-off.
            </p>
            <p>The businesses are invented, the numbers are placeholders, and every page carries a ribbon saying so.</p>
          </Reveal>
        </Wrap>
      </section>
      {DESIGNS.slice(0, 4).map((d, n) => (
        <Plate key={d.slug} d={d} n={n} flip={n % 2 === 1} />
      ))}
      <section className="border-t border-rule" aria-label="Four more sample designs">
        <div className="grid gap-px bg-rule md:grid-cols-2">
          {DESIGNS.slice(4).map((d, n) => (
            <Pair key={d.slug} d={d} n={n + 4} />
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="pipe-h">
        <Wrap>
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <h2 id="pipe-h" className="t-h2 max-w-[20ch] lg:col-span-6">
              Machines find and draft. People call and send.
            </h2>
            <div className="prose-cat lg:col-span-6">
              <p>
                Outreach is permission-first. A person makes every call and sends every WhatsApp intro by hand, and only a
                person can move a lead forward. Google data other than the place ID expires after 30 days, as the Places
                terms require. Without API keys the whole pipeline runs on fictional businesses and the desk says so in a
                banner.
              </p>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-7">
            {PIPELINE.map((s, n) => (
              <li key={s.step} className={`relative p-4 md:p-5 ${s.who === "person" ? "bg-accent-wash" : "bg-paper"}`}>
                <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] ${s.who === "person" ? "bg-accent" : "bg-transparent"}`} />
                <p className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</p>
                <p className="t-h3 mt-2">{s.step}</p>
                <p className="mt-1 text-[0.82rem] font-[520] text-ink-2">{s.who === "person" ? "A person" : "SiteSmith"}</p>
                <p className="mt-3 text-[0.92rem] leading-snug text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <figure className="md:col-span-5">
              <div className="frame overflow-hidden">
                <Shot
                  k="sitesmith/_product/desk-practice-phone-OLD-reused"
                  alt="Five phone screens of the operator desk on practice data: call list, a call brief, demos, a demo review and find businesses"
                  sizes="(min-width:768px) 36vw, 100vw"
                />
              </div>
              <Caption>The operator desk on practice data (an earlier English version; the current desk is Hebrew).</Caption>
            </figure>
            <div className="prose-cat md:col-span-6 md:col-start-7">
              <p>
                The desk is where a person works the list: who to call, what to say, which demos are ready. It is a
                Next.js app in Hebrew, beside a multi-tenant site runtime and a worker that polls a Postgres job table.
                Every external call writes a cost event and every model call writes an agent run, under recorded budget
                caps.
              </p>
            </div>
          </div>
        </Wrap>
      </section>

      {/* Rules */}
      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="rules-h">
        <Wrap className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="rules-h" className="t-h2 max-w-[16ch]">
              Taste, enforced in code.
            </h2>
            <p className="prose-cat mt-6">
              Nothing ships without passing. Each rule below is a gate in the pipeline, not a line in a prompt.
            </p>
          </Reveal>
          <dl className="border-t border-rule lg:col-span-8">
            {RULES.map((r, n) => (
              <div key={r.rule} className="grid gap-2 border-b border-rule py-5 md:grid-cols-[2.5rem_14rem_1fr] md:gap-6">
                <dt className="contents">
                  <span className="t-spec text-ink-3">{String(n + 1).padStart(2, "0")}</span>
                  <span className="font-[560] text-ink">{r.rule}</span>
                </dt>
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
            <div className="mt-6 flex h-56 items-end gap-4 border-b border-rule md:gap-8" role="img" aria-label="First-look score rose from 4 to 6 to 7.5 out of 10 over three rounds">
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
            <Caption>Out of 10, from the status doc. Unattended V3 runs scored 4 and were switched off.</Caption>
          </figure>
        }
      >
        <p>
          SiteSmith has three engines. The first picks typed slots in four React templates. The second is a staged
          creative pipeline with stored artifacts, image and video generation, a plan critic and a technical critic in a
          GPU browser.
        </p>
        <p>
          The status doc keeps a section called &quot;what is verified and what is not&quot;. When the unattended runs
          scored 4 out of 10, they were turned off. The engine in use now is a supervised Claude Code session that builds
          each demo by hand from a written brief, a pattern and a style, and offers up to four options with an Instagram
          mock and a cover page.
        </p>
        <p>
          In session mode the exact API request is written to disk, answered by a fresh-context agent, validated against
          the same zod schema and bound to the request&apos;s digest. Nothing gets in through a side door.
        </p>
      </Chapter>

      <DemoStage
        title="Flip through the designs."
        intro={
          <>
            Pick a design, then switch between the desktop and phone frames. Full pages scroll inside the frame, and four
            designs have a recording of the page in motion. Below it, walk one fictional business through the gates.
          </>
        }
      >
        <SiteViewer />
        <div className="mt-16">
          <h3 className="t-h2 max-w-[24ch]">Then the gates decide what the page may say.</h3>
          <p className="mt-4 max-w-[60ch] text-ink-2">
            The factual gate here is the product&apos;s own rule set, ported to the browser. Edit the line at the bottom of
            step 2 and it runs as you type.
          </p>
          <div className="mt-8">
            <Gates />
          </div>
        </div>
      </DemoStage>

      <section className="border-t border-rule py-16 md:py-20" aria-labelledby="status-h">
        <Wrap className="grid gap-6 lg:grid-cols-12">
          <h2 id="status-h" className="t-h2 lg:col-span-5">
            Status: a product I&apos;m taking to market.
          </h2>
          <div className="prose-cat lg:col-span-7">
            <p>
              SiteSmith is self-initiated and not client work. The landing page, the price and the call flow are built,
              and outreach has started. No one has bought yet. When 29 prebuilt demos led to no yes, the sales strategy was
              rewritten to score growth, friction and intent separately and to lead calls with the owner&apos;s problem.
            </p>
          </div>
        </Wrap>
      </section>

      <Proof
        p={p}
        note="Commits, decision records and the style count come from the repository (git rev-list, docs/decisions, docs/tier1/bespoke-prompt.md). The five widths are the rendered-QA viewports."
      />
    </CaseRoot>
  );
}
