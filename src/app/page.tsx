import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Register } from "@/components/home/Register";
import { Featured } from "@/components/home/Featured";
import { Portrait } from "@/components/site/Portrait";
import { WORK } from "@/lib/work";
import { SERVICES } from "@/lib/services";
import { CTA, ME } from "@/lib/site";
import { CURRENT, DISCIPLINES, TITLE } from "@/lib/career";

const LEAD = ["jeff", "ziggy", "macterm"] as const;
const lead = LEAD.map((s) => WORK.find((p) => p.slug === s)!);
const rest = WORK.filter((p) => !(LEAD as readonly string[]).includes(p.slug));

export default function Home() {
  return (
    <>
      {/* Ten seconds: who he is, what he offers, the two ways forward */}
      <Wrap className="grid gap-10 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Portrait className="size-14 shrink-0 rounded-full" sizes="112px" priority />
            <p className="leading-tight">
              <span className="block font-[560]">{ME.name}</span>
              <span className="text-[0.92rem] text-ink-2">{TITLE}</span>
            </p>
          </div>
          <p className="t-label hidden text-ink-3 lg:block">
            {ME.name} · {TITLE}
          </p>
          <h1 className="mt-7 max-w-[20ch] text-balance pb-1 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-[520] tracking-[-0.04em] md:mt-9 lg:mt-6">
            Enterprise experience. Independent products. <em className="font-[440] italic">One partner from idea to production.</em>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[1.08rem] leading-snug text-ink-2 md:mt-7">
            I lead a Customer Solutions Engineering team, with years across solutions engineering, product management and technical account management. I
            also design and ship complete products on my own: AI agents, apps, integrations and connected hardware. I take on a few client projects at a
            time.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact/" className="btn btn-primary">
              {CTA.contact} <ArrowRight size={14} aria-hidden />
            </Link>
            <Link href="/services/" className="link font-[540]">
              {CTA.services}
            </Link>
          </div>
        </div>
        <figure className="hidden lg:col-span-4 lg:block">
          <Portrait className="w-full" sizes="(min-width:1024px) 400px, 1px" />
          <figcaption className="mt-3 grid gap-0.5 border-t border-ink pt-3 text-[0.95rem]">
            <span className="t-label text-ink-3">Now</span>
            <span className="font-[540] text-ink">{CURRENT.role}</span>
            <span className="flex flex-wrap gap-x-5 text-ink-2">
              <Link href="/about/" className="link">
                Career and background
              </Link>
              {ME.linkedin && (
                <a href={ME.linkedin} className="link" rel="me">
                  LinkedIn
                </a>
              )}
            </span>
          </figcaption>
        </figure>
      </Wrap>

      {/* Professional identity, before the products */}
      <section aria-labelledby="exp-h" className="border-t border-rule bg-plate py-8 md:py-12">
        <Wrap className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 id="exp-h" className="t-h3 max-w-[18ch]">
              Experience across the whole product lifecycle.
            </h2>
            <Link href="/about/" className="link mt-3 inline-flex items-center gap-2 text-[0.95rem]">
              About me <ArrowRight size={13} aria-hidden />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-rule lg:col-span-9 lg:grid-cols-4">
            {DISCIPLINES.map((d) => (
              <li key={d.t} className="bg-plate p-3 sm:p-4 lg:first:ps-0">
                <p className="flex flex-wrap items-baseline gap-x-2 font-[560] text-ink">
                  {d.t}
                  {d.now && <span className="t-label text-ink-3">Now</span>}
                </p>
                <p className="mt-1 hidden text-[0.92rem] leading-snug text-ink-2 sm:block">{d.b}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* The three lead works */}
      <section id="selected" aria-labelledby="selected-h" className="scroll-mt-14 border-t border-ink">
        <Wrap>
          <div className="flex items-baseline justify-between gap-4 py-4">
            <h2 id="selected-h" className="t-label text-ink">
              Selected work
            </h2>
            <span className="t-label text-ink-3">3 of {WORK.length}</span>
          </div>
          <Featured items={lead} />
        </Wrap>
      </section>

      {/* Everything else, compact */}
      <section id="works" aria-labelledby="works-h" className="mt-14 scroll-mt-14 md:mt-24">
        <Wrap>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id="works-h" className="t-h2">
              Seven more products.
            </h2>
            <Link href="/work/" className="link text-[0.95rem]">
              All {WORK.length} works
            </Link>
          </div>
          <Register items={rest} />
        </Wrap>
      </section>

      {/* What clients get */}
      <section aria-labelledby="svc-h" className="mt-14 border-t border-rule bg-plate py-12 md:mt-24 md:py-20">
        <Wrap className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="svc-h" className="t-h2 max-w-[16ch]">
              What I build for clients.
            </h2>
            <p className="mt-3 max-w-[38ch] text-ink-2">Every service has a working product on this site behind it.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/contact/" className="btn btn-primary">
                {CTA.contact} <ArrowRight size={14} aria-hidden />
              </Link>
              <Link href="/services/" className="link font-[540]">
                Services and process
              </Link>
            </div>
          </div>
          <ol className="grid gap-px bg-rule sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((s, i) => (
              <li key={s.id} className={`bg-plate py-4 sm:p-5 ${i === SERVICES.length - 1 ? "sm:col-span-2" : ""}`}>
                <Link href={`/services/#${s.id}`} className="group block">
                  <span className="num t-label text-ink-3">0{i + 1}</span>
                  <span className="mt-1 block text-[1.1rem] font-[560] text-ink group-hover:underline">{s.name}</span>
                  <span className="mt-1 hidden text-[0.95rem] leading-snug text-ink-2 sm:block">{s.line}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

    </>
  );
}
