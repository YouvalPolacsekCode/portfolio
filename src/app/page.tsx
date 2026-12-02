import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { Register } from "@/components/home/Register";
import { Featured } from "@/components/home/Featured";
import { Portrait } from "@/components/site/Portrait";
import { WORK } from "@/lib/work";
import { SERVICES } from "@/lib/services";
import { CTA, ME } from "@/lib/site";

const LEAD = ["jeff", "ziggy", "macterm"] as const;
const lead = LEAD.map((s) => WORK.find((p) => p.slug === s)!);
const rest = WORK.filter((p) => !(LEAD as readonly string[]).includes(p.slug));

export default function Home() {
  return (
    <>
      {/* Ten seconds: who, what, why hire, and the two ways forward */}
      <Wrap className="grid gap-10 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3">
            <Portrait className="size-11 shrink-0 rounded-full" sizes="88px" priority />
            <p className="leading-tight">
              <span className="block font-[560]">{ME.name}</span>
              <span className="text-[0.92rem] text-ink-2">Product and solutions engineer, {ME.location}</span>
            </p>
          </div>
          <h1 className="mt-7 max-w-[19ch] text-balance pb-1 text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-[520] tracking-[-0.04em] md:mt-9">
            I design and build complete products, <em className="font-[440] italic">from first idea to running system</em>.
          </h1>
          <p className="mt-5 max-w-[54ch] text-[1.08rem] leading-snug text-ink-2 md:mt-7">
            AI agents, web and mobile apps, integrations and connected hardware: designed, built and shipped by one person. By day I lead a Customer
            Solutions Engineering team. I take on a few independent projects at a time.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact/" className="btn btn-primary">
              {CTA.contact} <ArrowRight size={14} aria-hidden />
            </Link>
            <a href="#selected" className="link font-[540]">
              {CTA.work}
            </a>
          </div>
        </div>
        <nav aria-labelledby="hire-h" className="hidden lg:col-span-4 lg:block">
          <h2 id="hire-h" className="t-label text-ink-3">
            Hire me for
          </h2>
          <ul className="mt-3 border-t border-rule">
            {SERVICES.map((s) => (
              <li key={s.id} className="border-b border-rule">
                <Link href={`/services/#${s.id}`} className="group flex items-center justify-between gap-4 py-2.5 text-[0.98rem] text-ink hover:text-ink">
                  {s.name}
                  <ArrowRight size={13} aria-hidden className="shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Wrap>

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
            <Link href="/services/" className="link mt-5 inline-flex items-center gap-2 font-[540]">
              Services and process <ArrowRight size={14} aria-hidden />
            </Link>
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

      {/* The person */}
      <section aria-labelledby="me-h" className="border-t border-rule py-12 md:py-20">
        <Wrap className="grid items-center gap-6 sm:grid-cols-[8rem_1fr] md:grid-cols-[11rem_1fr] md:gap-10 lg:grid-cols-12">
          <Portrait className="w-24 sm:w-32 md:w-44 lg:col-span-2 lg:w-full" sizes="(min-width:1024px) 200px, 176px" />
          <div className="lg:col-span-8 lg:col-start-3">
            <h2 id="me-h" className="t-h2 max-w-[24ch]">
              Product vision and technical execution, in one person.
            </h2>
            <p className="mt-3 max-w-[56ch] text-ink-2">
              Years in solutions engineering, product management and technical account management, and now engineering team leadership. On my own, I take
              products from concept to tested, production-ready systems.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/about/" className="link font-[540]">
                About me
              </Link>
              <Link href="/method/" className="link">
                How I build with AI
              </Link>
              <Link href="/lab/" className="link">
                The Bench, my experiments
              </Link>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}
