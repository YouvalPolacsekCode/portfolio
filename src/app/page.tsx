import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Band } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Rack } from "@/components/home/Rack";
import { Phone, Screen, Shot } from "@/components/media/Media";
import { WORK } from "@/lib/work";
import { CTA } from "@/lib/site";
import { TOTALS } from "@/lib/totals";

const CAPABILITIES: { need: string; body: string; proof: { slug: string; name: string }[] }[] = [
  {
    need: "AI agents that act, safely",
    body: "Tool-using assistants with approval gates, grounding checks and budgets. An instruction hidden in an email can\u2019t make them send anything.",
    proof: [
      { slug: "jeff", name: "Jeff" },
      { slug: "keel", name: "Keel" },
    ],
  },
  {
    need: "Products where the numbers must be right",
    body: "Deterministic engines under the AI. Money in integers, accounting tested against scenarios, unknown values kept unknown.",
    proof: [
      { slug: "revach", name: "Revach" },
      { slug: "keel", name: "Keel" },
    ],
  },
  {
    need: "Hardware with software that survives real homes",
    body: "A hub, sensors and an app designed together, with local control, updates and fleet health.",
    proof: [{ slug: "ziggy", name: "Ziggy" }],
  },
  {
    need: "Marketing sites and 3D configurators",
    body: "Distinctive marketing sites, real-time 3D configurators and the pipelines that produce them at quality.",
    proof: [
      { slug: "sitesmith", name: "SiteSmith" },
      { slug: "define", name: "Define Your Home" },
    ],
  },
  {
    need: "Creative tools on top of models",
    body: "Media pipelines where the AI edits and the person keeps control, with Hebrew handled properly from speech to captions.",
    proof: [{ slug: "reelix", name: "Reelix" }],
  },
];

const METHOD = [
  {
    verb: "Frame",
    body: "Find the decision the product makes for someone, and what would make it wrong.",
    proof: { href: "/work/revach/", label: "Four ways budgeting apps get a household wrong" },
  },
  {
    verb: "Prototype",
    body: "Something real in days, on a phone, with honest data shapes. Throw it away if it's wrong.",
    proof: { href: "/work/define/", label: "Three architectures in eight days" },
  },
  {
    verb: "Ship",
    body: "Tests, accessibility, packaging and the dull parts that keep it running.",
    proof: { href: "/work/reelix/", label: "103 of 103 acceptance checks" },
  },
  {
    verb: "Run",
    body: "Heartbeats, staged releases and a written record of every failure.",
    proof: { href: "/work/ziggy/", label: "72 staged releases to real homes" },
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: a claim with nouns a client can picture, then straight into the catalogue */}
      <Wrap className="grid gap-8 pt-12 pb-10 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-12">
        <div className="lg:col-span-9">
          <h1 className="max-w-[23ch] text-balance text-[clamp(2.5rem,4.5vw,4.25rem)] leading-[1] font-[520] tracking-[-0.04em]">
            Seven <em className="font-[460] italic">working</em> products, from a smart-home kit to an AI chief of staff.
          </h1>
          <p className="t-lead mt-6 max-w-[48ch] text-ink-2">
            An independent studio for product design, engineering and operations. Every product below has a demo you can try.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">
              {CTA.contact}
            </Link>
            <Link href="#work" className="btn btn-ghost">
              {CTA.work}
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 border-t border-rule lg:col-span-3 lg:grid-cols-1 lg:border-t-0 lg:border-s lg:ps-6">
          {TOTALS.map((t) => (
            <div key={t.label} className="flex flex-col-reverse py-4 pe-3 lg:flex-row lg:items-baseline lg:gap-4 lg:py-2.5">
              <dt className="mt-1 text-[0.85rem] leading-snug text-ink-2 lg:mt-0">{t.label}</dt>
              <dd className="num text-[clamp(1.5rem,2.2vw,2rem)] leading-none font-[520] tracking-[-0.035em] lg:order-first lg:w-[6.25rem] lg:shrink-0">
                {t.value}
              </dd>
            </div>
          ))}
        </dl>
      </Wrap>

      {/* The catalogue */}
      <section id="work" aria-labelledby="work-h" className="border-t border-rule">
        <h2 id="work-h" className="sr-only">
          Work
        </h2>
        <Wrap className="px-0 sm:px-0 md:px-0 lg:px-[clamp(20px,4vw,64px)]">
          <div className="border-rule lg:border-x">
            <Rack items={WORK} />
          </div>
        </Wrap>
      </section>

      {/* Working, not mocked */}
      <Band label="Live demos">
        <Wrap>
          <Reveal>
            <h2 className="t-display max-w-[16ch]">Working software, not mockups.</h2>
            <p className="t-lead mt-6 max-w-[56ch] text-ink-2">
              Every case study has something to try. They run on fictional data in your browser, using the same rules as the
              real products.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px bg-rule md:grid-cols-6 md:grid-rows-[auto_auto]">
            <Link
              href="/work/jeff/#demo"
              className="group relative flex flex-col bg-night p-6 text-night-ink md:col-span-4 md:row-span-2 md:p-8"
            >
              <span className="t-label text-night-ink/60">Jeff</span>
              <span className="t-h2 mt-3 max-w-[20ch]">Try to make an AI assistant send an email without permission.</span>
              <div className="relative mt-8 flex-1 overflow-hidden border border-night-ink/15">
                <Shot
                  k="jeff/kinetic-desktop-drafted-and-held"
                  alt="Jeff's answer typeset in motion: drafted and held, nothing goes out until you tap approve"
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="aspect-[16/10] h-full"
                />
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-[540]">
                Open the approval gate <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link href="/work/revach/#demo" className="group grid grid-cols-[1fr_auto] gap-5 bg-plate p-6 md:col-span-2">
              <div>
                <span className="t-label text-ink-3">Revach</span>
                <span className="mt-3 block text-[1.15rem] leading-snug font-[540]">Can we afford it? Ask the ledger.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-ink-2 group-hover:text-ink">
                  Run the simulator <ArrowRight size={14} aria-hidden />
                </span>
              </div>
              <div className="w-[104px] shrink-0 sm:w-[120px]">
                <Phone k="revach/revach-m05-purchase-dont-buy" alt="Revach purchase decision on the demo household" sizes="120px" />
              </div>
            </Link>

            <Link href="/work/keel/#demo" className="group flex flex-col bg-paper p-6 md:col-span-2">
              <span className="t-label text-ink-3">Keel</span>
              <span className="mt-3 block text-[1.15rem] leading-snug font-[540]">Crash the market. Watch the portfolio.</span>
              <Screen k="keel/keel-d07-scenario" alt="Keel what-if scenario on synthetic holdings" sizes="30vw" className="mt-5" />
              <span className="mt-4 inline-flex items-center gap-2 text-sm text-ink-2 group-hover:text-ink">
                Stress-test it <ArrowRight size={14} aria-hidden />
              </span>
            </Link>
          </div>
        </Wrap>
      </Band>

      {/* What you can hire this for */}
      <Band tone="plate" label="Capabilities">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="t-display max-w-[11ch]">What I build for others.</h2>
              <p className="mt-6 max-w-[38ch] text-ink-2">
                Freelance builds, partnerships and product roles. Each capability below is backed by a product you can inspect.
              </p>
              <Link href="/contact/" className="btn btn-primary mt-8">
                {CTA.contact}
              </Link>
            </div>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {CAPABILITIES.map((c, i) => (
              <Reveal as="li" key={c.need} delay={i * 0.03} className="border-t border-rule-strong py-8 first:border-t-0 first:pt-0">
                <h3 className="t-h3">{c.need}</h3>
                <p className="mt-3 max-w-[58ch] text-ink-2">{c.body}</p>
                <p className="mt-4 flex flex-wrap gap-2">
                  {c.proof.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/work/${p.slug}/`}
                      className="t-label inline-flex items-center gap-1.5 border border-rule-strong px-2.5 py-1.5 text-ink hover:border-ink"
                    >
                      {p.name} <ArrowRight size={11} aria-hidden />
                    </Link>
                  ))}
                </p>
              </Reveal>
            ))}
          </ul>
        </Wrap>
      </Band>

      {/* The physical product: real app, honest about the hardware */}
      <section aria-label="Ziggy" className="border-t border-rule bg-night text-night-ink" style={{ ["--accent" as string]: "var(--ziggy)" }}>
        <Wrap className="grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <p className="t-label text-night-ink/60">Ziggy</p>
            <h2 className="t-display mt-4 max-w-[13ch]">A smart home that speaks Hebrew.</h2>
            <p className="mt-6 max-w-[44ch] text-night-ink/75">
              Off-the-shelf radios, sensors and a mini-PC, paired at the bench and shipped as one kit. Above them sits the part
              I designed: a bilingual app, a chat agent with 35 tools, and fleet updates that roll out in stages.
            </p>
            <Link href="/work/ziggy/" className="mt-8 inline-flex items-center gap-2 font-[540] text-night-ink underline decoration-night-ink/30 underline-offset-4 hover:decoration-[var(--ziggy)]">
              Inside Ziggy <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-2 items-end gap-6 md:col-span-7">
            <Phone video="ziggy/video/app-chat-mobile-en" poster="/media/ziggy/app/chat-mobile-en-780.webp" alt="Ziggy chat: turning off the living room and cooling the bedroom in one sentence" />
            <Phone k="ziggy/app/home-mobile-he" alt="Ziggy home screen in Hebrew with rooms and pinned devices" className="mb-12" />
          </div>
        </Wrap>
      </section>

      {/* Method */}
      <Band label="Method">
        <Wrap>
          <h2 className="t-h2 max-w-[24ch]">One person from the first sketch to the pager.</h2>
          <ol className="mt-12 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m) => (
              <li key={m.verb} className="flex flex-col bg-paper p-5 md:p-6">
                <p className="text-[1.5rem] font-[540] tracking-[-0.025em]">{m.verb}</p>
                <p className="mt-3 text-ink-2">{m.body}</p>
                <Link href={m.proof.href} className="link mt-auto inline-flex items-center gap-2 pt-6 text-[0.92rem]">
                  {m.proof.label} <ArrowRight size={13} aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/studio/" className="link mt-8 inline-flex items-center gap-2">
            How the studio works <ArrowRight size={14} aria-hidden />
          </Link>
        </Wrap>
      </Band>
    </>
  );
}
