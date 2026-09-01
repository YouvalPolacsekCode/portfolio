import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/site/Reveal";
import { Wrap, Section, Kicker, H2 } from "@/components/site/Bits";
import { PROJECTS } from "@/lib/projects";
import { LoopRail } from "@/components/site/LoopRail";

const [ziggy, jeff, define, defensible] = PROJECTS;

export default function HomePage() {
  return (
    <>
      {/* ───────────────────────── hero ─────────────────────────
          Asymmetric split. Three text elements only: headline, subtext,
          two CTAs of different intent. The visual is a real render from
          the Define configurator with a real app screenshot in front of
          it, not a mocked-up product frame. */}
      <section className="border-b border-rule">
        <Wrap className="grid items-center gap-12 pt-14 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h1 className="display text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.625rem]">
              My code runs in houses <em>I don&rsquo;t live in.</em>
            </h1>

            <p className="lede mt-7">
              Product engineer. I find hard problems, build systems around them,
              and debug them in production until they hold.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.9375rem] font-medium text-paper transition-transform active:scale-[0.98]"
              >
                See the work
                <ArrowRight aria-hidden size={16} weight="bold" />
              </a>
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-6 py-3 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-band active:scale-[0.98]"
              >
                How I work
              </Link>
            </div>
          </div>

          {/* Two real images, layered. On mobile the phone drops below the
              render instead of overlapping it. */}
          <div className="relative">
            <div className="overflow-hidden border border-rule bg-raised">
              <Image
                src={asset("/shots/define-full.jpg")}
                alt="A photoreal apartment render inside the Define Your Home configurator, with twelve rooms revealed as puzzle pieces"
                width={1600}
                height={967}
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-auto w-full"
              />
            </div>

            {/* Cropped to 462x585, on a card boundary, so the phone sits
                inside the render's height instead of spilling past it. */}
            <div className="mt-4 w-[42%] overflow-hidden border border-rule bg-raised shadow-xl shadow-black/15 sm:mt-6 sm:w-[34%] lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0 lg:w-[33%]">
              <Image
                src={asset("/shots/ziggy-rooms-crop.jpg")}
                alt="The Ziggy mobile app showing five rooms with live temperatures"
                width={462}
                height={585}
                priority
                sizes="(max-width: 1024px) 42vw, 16vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Wrap>
      </section>

      {/* ─────────────────── verified numbers band ───────────────────
          Sits under the hero, never inside it. Every figure here is
          counted from a repository, not estimated. */}
      <section className="border-b border-rule bg-band">
        <Wrap className="py-10 md:py-12">
          <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-14">
            <p className="max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              Four systems, three of them running in production. Every number on
              this site was counted from the repository.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
              {[
                // git rev-list --count --all, Ziggy 979 + Jeff 109
                { v: "1,088", l: "commits, Ziggy and Jeff" },
                { v: "13", l: "months of shipping" },
                { v: "3", l: "homes on the update channel" },
                // grep -c 'def test_' across both repos, plus Define's 37
                { v: "2,528", l: "test functions" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="sr-only">{s.l}</dt>
                  <dd>
                    <span className="num block text-[1.75rem] leading-none text-ink">
                      {s.v}
                    </span>
                    <span className="mt-1.5 block text-[0.75rem] leading-snug text-muted">
                      {s.l}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Wrap>
      </section>

      {/* ──────────────────── featured project ──────────────────── */}
      <Section id="work">
        <Wrap>
          <Reveal>
            <Kicker>Selected work</Kicker>
            <H2 className="mt-5 max-w-[21ch]">
              Four things I built because something was broken.
            </H2>
          </Reveal>

          <Reveal delay={0.08} className="mt-14">
            <Link
              href={ziggy.href}
              className="group block"
              style={{ ["--accent" as string]: ziggy.colorVar }}
            >
              <div className="overflow-hidden border border-rule bg-raised">
                <Image
                  src={asset("/shots/ziggy-device.png")}
                  alt={ziggy.coverAlt}
                  width={1400}
                  height={875}
                  sizes="(max-width: 768px) 100vw, 90vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
                />
              </div>

              <div
                className="mt-7 border-l-2 pl-5"
                style={{ borderColor: ziggy.colorVar }}
              >
                <p className="num text-[0.75rem]" style={{ color: ziggy.colorVar }}>
                  {ziggy.index}
                </p>
                <h3 className="display mt-2 text-[1.75rem] md:text-[2.25rem]">
                  {ziggy.name}
                </h3>
                <p className="mt-2 max-w-[56ch] text-[1.0625rem] leading-relaxed text-muted">
                  {ziggy.tagline}. It started when the air conditioner switched
                  itself off with someone still in the room.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
                  Read the case study
                  <ArrowRight
                    aria-hidden
                    size={16}
                    weight="bold"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </Wrap>
      </Section>

      {/* ─────────────── the other three, as a bento ───────────────
          Exactly three cells for three projects. The two image cells
          carry real screenshots; the third is typographic on purpose so
          the row is not three identical tiles. */}
      <Section className="pt-0 md:pt-0">
        <Wrap>
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {/* Jeff: no screenshot exists that can be shown publicly, so
                this cell is typographic and carries the tier split instead. */}
            <Reveal>
              <Link
                href={jeff.href}
                className="group flex h-full min-h-[340px] flex-col justify-between border border-rule bg-raised p-6 transition-colors hover:bg-band"
              >
                <div>
                  <p className="num text-[0.75rem]" style={{ color: jeff.colorVar }}>
                    {jeff.index}
                  </p>
                  <h3 className="display mt-2 text-[1.5rem]">{jeff.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {jeff.tagline}.
                  </p>

                  {/* No screenshot of this one can be shown publicly, so the
                      cell carries the thing that actually matters: which
                      tools are structurally unable to run on their own. */}
                  <ul className="mt-7 grid gap-2 border-t border-rule pt-5">
                    {["gmail_send", "calendar_create", "github_create_issue"].map(
                      (t) => (
                        <li
                          key={t}
                          className="flex items-baseline justify-between gap-3 font-mono text-[0.75rem]"
                        >
                          <span className="text-ink">{t}</span>
                          <span className="text-faint">drafted</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {/* Real tier split: 23 read, 17 write, 7 gated. */}
                <div className="mt-8">
                  <div className="flex h-2 w-full overflow-hidden">
                    <span
                      className="h-full"
                      style={{ width: "49%", background: jeff.colorVar, opacity: 0.3 }}
                    />
                    <span
                      className="h-full"
                      style={{ width: "36%", background: jeff.colorVar, opacity: 0.6 }}
                    />
                    <span
                      className="h-full"
                      style={{ width: "15%", background: jeff.colorVar }}
                    />
                  </div>
                  <p className="mt-3 font-mono text-[0.6875rem] leading-relaxed text-muted">
                    23 read · 17 write · 7 held for approval
                  </p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.07}>
              <Link
                href={define.href}
                className="group flex h-full min-h-[340px] flex-col border border-rule bg-raised transition-colors hover:bg-band"
              >
                <div className="overflow-hidden border-b border-rule">
                  <Image
                    src={asset("/shots/define-room.jpg")}
                    alt="A single living room zoomed in from the master apartment render, beside its configuration questions in Hebrew"
                    width={1600}
                    height={1000}
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <p className="num text-[0.75rem]" style={{ color: define.colorVar }}>
                    {define.index}
                  </p>
                  <h3 className="display mt-2 text-[1.5rem]">{define.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {define.tagline}.
                  </p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={0.14}>
              <Link
                href={defensible.href}
                className="group flex h-full min-h-[340px] flex-col border border-rule bg-raised transition-colors hover:bg-band"
              >
                <div className="overflow-hidden border-b border-rule">
                  <Image
                    src={asset("/shots/defensible-index.png")}
                    alt="The Defensible curriculum index, listing seventeen modules across three parts"
                    width={1600}
                    height={942}
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <p
                    className="num text-[0.75rem]"
                    style={{ color: defensible.colorVar }}
                  >
                    {defensible.index}
                  </p>
                  <h3 className="display mt-2 text-[1.5rem]">{defensible.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {defensible.tagline}.
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </Wrap>
      </Section>

      {/* ───────────────────── the working loop ───────────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <H2 className="max-w-[18ch]">
              Everything here followed the same six steps.
            </H2>
            <p className="lede mt-5">
              Not a methodology. Just what actually happens, in order, every
              time.
            </p>
          </Reveal>

          <LoopRail />
        </Wrap>
      </Section>

      {/* ───────────────────────── on AI ───────────────────────── */}
      <Section>
        <Wrap size="text" className="text-center">
          <Reveal>
            <Kicker>The obvious question</Kicker>
            <p className="display mt-6 text-[1.75rem] leading-[1.35] md:text-[2.25rem]">
              &ldquo;How much of this did you actually write?&rdquo;
            </p>
            <div className="prose-ed mx-auto mt-8 text-left">
              <p>
                Most of the characters were typed by a model. I use AI-assisted
                development as my primary tool and I am not going to pretend
                otherwise.
              </p>
              <p>
                What the model did not do: decide that presence detection needed
                a state machine instead of an OR gate. Sit with a Broadlink
                receiver and walk an air conditioner through 36 states to find
                out that the power bit was never a power bit. Notice that a
                comment in the code said &ldquo;nothing here calls useCart&rdquo;
                while four components called useCart. Choose to gate the send
                button structurally instead of asking a prompt nicely.
              </p>
              <p>
                <strong>
                  The interesting part of this work was never the typing.
                </strong>{" "}
                It was knowing what to build, noticing when it was quietly wrong,
                and being stubborn about it until it held up in someone
                else&rsquo;s house.
              </p>
            </div>
            <Link
              href="/approach"
              className="mt-9 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-accent"
            >
              How I work, in more detail
              <ArrowUpRight aria-hidden size={15} weight="bold" />
            </Link>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}
