import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CaseRoot, CaseHeader, DemoStage, Proof } from "@/components/case/Case";
import { Wrap } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Phone } from "@/components/media/Media";
import { DayDemo } from "@/components/demos/jeff/DayDemo";
import { bySlug } from "@/lib/work";
import { Capabilities, Flow, ToolStrip } from "./figures";

const p = bySlug("jeff");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Hero() {
  // Today, and the morning brief in chat: what Jeff does before anything else.
  return (
    <div className="relative grid aspect-[16/11] grid-cols-2 items-start gap-[6%] overflow-hidden bg-accent-wash px-[12%] pt-[7%]">
      <Phone
        k="jeff/web-mobile-today"
        alt="Today: six things that need you, from a water heater fault to a duplicate charge, each drafted or flagged"
        sizes="(min-width:1024px) 22vw, 42vw"
        className="max-w-none"
      />
      <Phone
        k="jeff/web-mobile-chat-inline-approvals"
        alt="The morning answer in chat: three things, with a drafted email and a drafted WhatsApp inline"
        sizes="(min-width:1024px) 22vw, 42vw"
        className="mt-[14%] max-w-none"
      />
    </div>
  );
}

function Head({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12">
      <h2 id={id} className="t-h2 max-w-[18ch] lg:col-span-5">
        {title}
      </h2>
      {children && <div className="prose-cat lg:col-span-6 lg:col-start-7">{children}</div>}
    </Reveal>
  );
}

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader p={p} media={<Hero />} />

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="flow-h">
        <Wrap>
          <Head id="flow-h" title="Every channel in, one memory, then action.">
            <p>
              Jeff reads everything that reaches me and files what matters into one memory: who people are, what I promised, what is due.
              Everything it does starts from there.
            </p>
            <p>The memory is plain markdown in git, so I can read it, diff it and roll it back.</p>
          </Head>
          <div className="mt-12">
            <Flow />
          </div>
        </Wrap>
      </section>

      <DemoStage title="A day with Jeff." intro={<>Step through one day. Anything that reaches another person waits for your tap.</>}>
        <DayDemo />
      </DemoStage>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="caps-h">
        <Wrap>
          <Head id="caps-h" title="It runs errands, not just replies.">
            <p>
              Jeff on the server can&apos;t drive a home browser or a laptop, so a box at home pulls the jobs: shopping returns, bookings,
              forms, code fixes. Each job reports back into the same chat thread.
            </p>
          </Head>
          <div className="mt-12">
            <Capabilities />
          </div>
        </Wrap>
      </section>

      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="gate-h">
        <Wrap className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="gate-h" className="t-h2 max-w-[16ch]">
              Everything outward waits for a tap.
            </h2>
            <div className="prose-cat mt-6">
              <p>
                Of Jeff&apos;s 84 tools, the 9 that can reach a person never run on their own. They draft a card, and Approve runs exactly what
                the card shows.
              </p>
              <p>The rule lives in code, not in the prompt, so no email it reads can talk it out of it.</p>
            </div>
            <ToolStrip />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Phone k="jeff/web-mobile-approval-sheet" alt="A drafted email to a supplier, with what Approve does, and Approve, Reject, Hold 24h and Always" sizes="(min-width:1024px) 22vw, 70vw" className="max-w-[300px]" />
          </div>
        </Wrap>
      </section>

      <section className="border-t border-rule py-10" aria-label="Kinetic">
        <Wrap>
          <Link href="/work/kinetic/" className="group inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 text-ink-2 hover:text-ink">
            Jeff&apos;s answers can also play as moving type. That grew into its own product,
            <span className="inline-flex items-center gap-1.5 font-[560] text-ink">
              Kinetic <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </Wrap>
      </section>

      <Proof p={p} note="Counts from the repositories: the tool registry, the skills folder, pytest --collect-only, and git rev-list on the backend and web app." />
    </CaseRoot>
  );
}
