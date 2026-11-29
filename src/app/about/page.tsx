import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Section, Kicker, H2, H3 } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { ME, PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Youval Polacsek. Solutions engineer moving into product engineering, currently at a B2B marketing-technology SaaS company, building smart home hardware and AI agents on the side.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pb-0 md:pb-0">
        <Wrap size="text">
          <Reveal>
            <Kicker>About</Kicker>
            <h1 className="display mt-5 text-[2.5rem] md:text-[3.5rem]">
              I came to engineering from the other side of the table.
            </h1>
          </Reveal>
        </Wrap>
      </Section>

      <Section>
        <Wrap size="text">
          <Reveal>
            <div className="prose-ed">
              <p>
                I am a post-sale solutions engineer at a B2B marketing-technology SaaS company. That job is
                mostly the space between what a product can do and what a
                customer needs it to do, which turns out to be excellent
                training for building products: you spend your days watching
                exactly where software fails real people, and it is almost never
                where the engineering team expected.
              </p>
              <p>
                I have no formal software engineering education. What I have is
                thirteen months of building things that other people now depend
                on, and a fairly unusual amount of evidence about what happens
                when they break.
              </p>
              <p>
                <strong>
                  Ziggy is the main one. It is a smart home platform that ships
                  as physical hardware and runs in houses that are not mine.
                </strong>{" "}
                There is a release channel, an update timer, a fleet health
                report, and a set of rules at the top of the repository that
                exist because I have personally caused each of the failures they
                prevent.
              </p>
              <p>
                Jeff is the other one, and it is the one I think about most. An
                always-on agent with real credentials to my mail and calendar,
                built so that the boundary between what it may do alone and what
                needs my thumb is enforced in a function wrapper rather than
                requested in a prompt.
              </p>
              <p>
                Everything else on this site is downstream of those two: a
                configurator that had to make buying honest, and a curriculum
                built out of the bugs in both.
              </p>
            </div>
          </Reveal>
        </Wrap>
      </Section>

      <Section band>
        <Wrap size="text">
          <Reveal>
            <H2>What I am looking for</H2>
            <p className="lede mt-5">
              Product engineering, primarily. Roles where deciding what to build
              and building it are the same job.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <H3>Also a good fit</H3>
                <ul className="mt-4 grid gap-3">
                  {[
                    "Applied AI, especially agent design and the boundaries around it",
                    "Forward-deployed engineering",
                    "Solutions engineering with a build mandate",
                  ].map((t) => (
                    <li
                      key={t}
                      className="border-t border-rule pt-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <H3>Where I am strongest</H3>
                <ul className="mt-4 grid gap-3">
                  {[
                    "Taking a vague real-world irritation to a shipped, maintained system",
                    "Debugging production behaviour that nobody has a clean reproduction for",
                    "Working across a whole stack, including the physical parts",
                    "Writing down why a decision was made, in a form the next person can argue with",
                  ].map((t) => (
                    <li
                      key={t}
                      className="border-t border-rule pt-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>

      <Section>
        <Wrap size="text">
          <Reveal>
            <H2>Start anywhere</H2>
            <ul className="mt-8 grid gap-px bg-rule sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <li key={p.id} className="bg-paper">
                  <Link
                    href={p.href}
                    className="flex h-full flex-col gap-1 px-5 py-5 transition-colors hover:bg-band"
                  >
                    <span
                      className="num text-[0.75rem]"
                      style={{ color: p.colorVar }}
                    >
                      {p.index}
                    </span>
                    <span className="display text-[1.25rem]">{p.name}</span>
                    <span className="text-[0.875rem] leading-relaxed text-muted">
                      {p.tagline}.
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12 border-t border-rule-strong pt-8">
              <H3>Get in touch</H3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {ME.currently}, based in {ME.location}. The fastest way to reach
                me is email.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${ME.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-accent-ink transition-transform active:scale-[0.98]"
                >
                  {ME.email}
                  <ArrowUpRight aria-hidden size={15} weight="bold" />
                </a>
                <a
                  href={ME.github}
                  className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-band active:scale-[0.98]"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}
