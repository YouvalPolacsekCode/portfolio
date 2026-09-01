import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  Wrap,
  Section,
  Kicker,
  H2,
  H3,
  StatRow,
  Figure,
  VideoSlot,
  Note,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { KitRecommender } from "@/components/interactive/KitRecommender";
import { byId } from "@/lib/projects";

const p = byId("define");

export const metadata: Metadata = {
  title: "Define Your Home",
  description:
    "An interactive configurator that reveals a photoreal apartment room by room and recommends a smart home kit it can honestly justify.",
};

export default function DefinePage() {
  return (
    <div style={{ ["--accent" as string]: "var(--define)" }}>
      <Section className="pb-0 md:pb-0">
        <Wrap>
          <Reveal>
            <Kicker>Case study {p.index}</Kicker>
            <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">
              Define Your Home
            </h1>
            <p className="lede mt-5 max-w-[48ch]">
              Answer questions about your home and watch it assemble itself out
              of a single photoreal render, one room at a time.
            </p>
            <div className="mt-7">
              <a
                href="https://ziggy-home.com/#/define"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-accent-ink transition-transform active:scale-[0.98]"
              >
                Try it
                <ArrowUpRight aria-hidden size={15} weight="bold" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <StatRow stats={p.stats} />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── the visual problem ───────────────── */}
      <Section>
        <Wrap>
          <Reveal>
            <H2 className="max-w-[24ch]">
              Every configurator I looked at made the home feel like a form
            </H2>
            <div className="prose-ed mt-6">
              <p>
                The job is to turn &ldquo;I have a three bedroom flat and the
                lights keep getting left on&rdquo; into a specific list of
                hardware with a price. That is a form. The problem is that
                filling in a form about your home does not feel like anything,
                and the thing being sold is supposed to feel like something.
              </p>
              <p>
                The first attempt was an isometric illustration that grew as you
                added rooms. It worked, and it looked like clip art. Rooms drawn
                separately never quite belong to the same building.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <Figure
                src="/shots/define-full.jpg"
                alt="The complete twelve-room apartment revealed in the configurator, seen from above"
                width={1600}
                height={967}
                caption="The whole master render, with every piece revealed. Nothing here is composited: it is one image generated once, and the configurator only decides how much of it you are allowed to see."
              />
              <div>
                <H3>One render, cut into pieces</H3>
                <div className="prose-ed mt-4">
                  <p>
                    The fix was to stop drawing rooms and start hiding them.
                    There is exactly one master image of an apartment. Every
                    room type is a traced polygon over that image, and adding a
                    room does not draw anything, it uncovers a piece.
                  </p>
                  <p>
                    <strong>
                      That is why the furniture, the floorboards and the light
                      all agree between views.
                    </strong>{" "}
                    They agree because they are literally the same pixels. The
                    close-up you get while configuring a room is the same image
                    with the viewport pushed into that polygon&rsquo;s bounding
                    box.
                  </p>
                  <p>
                    The master has a hub layout, living room in the centre with
                    everything bordering it, so that any subset of rooms a
                    visitor picks still reads as a plausible floor plan rather
                    than a scatter of tiles.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-14">
            <div className="grid gap-6 md:grid-cols-3">
              <Figure
                src="/shots/define-splash.jpg"
                alt="The opening screen of the configurator in Hebrew, reading build the home, watch it wake up"
                width={1600}
                height={1000}
                caption="The opening. Hebrew, right to left, on a dark ground that the rest of the flow leaves behind."
              />
              <Figure
                src="/shots/define-room.jpg"
                alt="A living room close-up beside its configuration questions"
                width={1600}
                height={1000}
                caption="Configuring one room. The camera has pushed into that polygon; the questions are in plain language and never mention a protocol."
              />
              <Figure
                src="/shots/define-home.jpg"
                alt="Four rooms revealed, forming a partial apartment"
                width={1600}
                height={1000}
                caption="Four rooms in. The home grows as you go, and rooms can be dragged into an order that matches the real flat."
              />
            </div>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── the engine ───────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[24ch]">
              A recommendation engine that is allowed to say no
            </H2>
            <div className="prose-ed mt-6">
              <p>
                The visual half is the part people notice. The half that decides
                whether the thing is honest is a few hundred lines of plain
                JavaScript with no dependencies and no framework.
              </p>
              <p>
                It reads prices from one place, the site catalogue, so a price
                can never be right on the pricing page and stale here. It is
                fully deterministic, which matters more than it sounds: the same
                answers always produce the same kit, so a customer who comes back
                is not quoted something different.
              </p>
              <p>
                <strong>And it is built to under-sell.</strong> A pack is only
                recommended once about two thirds of it would actually be used.
                A pack that falls one item short does not get quietly added; it
                becomes a line that says so. Fixed ceiling lighting and more
                than one infrared air conditioner are surfaced as limitations,
                on the page, before anyone pays.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <KitRecommender />
          </Reveal>

          <Reveal delay={0.05} className="mt-4">
            <p className="text-[0.8125rem] leading-relaxed text-faint">
              A reduced port of the shipped engine, with the real prices and
              rules. The production version counts individual devices from the
              site catalogue rather than rooms, and is covered by 15 of the
              project&rsquo;s 37 tests.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-12">
            <Figure
              src="/shots/define-result.jpg"
              alt="The recommendation screen in Hebrew, listing the starter kit, an extra room pack and add-ons with prices, above a note explaining what is nearly covered"
              width={1600}
              height={942}
              caption="The real output. The box at the bottom is the nearly-covered note: two bulbs short of the lighting pack, one plug short of the plugs pack. It says so instead of rounding up."
            />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── rtl + testing ───────────────── */}
      <Section>
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <H3>Hebrew first, not Hebrew later</H3>
            <div className="prose-ed mt-4">
              <p>
                This ships to an Israeli market, so Hebrew is the default and
                English is the translation, which is the opposite of how most
                bilingual sites are built and considerably less painful than
                retrofitting it.
              </p>
              <p>
                Right to left is not a stylesheet flag when the layout contains
                a floor plan. Text direction flips, and the spatial arrangement
                of the rooms must not, because a kitchen does not move to the
                other side of the building when you change language. Room chips,
                progress and the reading order all mirror; the render and its
                polygons stay exactly where they are.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <H3>Tests on the parts that can be wrong quietly</H3>
            <div className="prose-ed mt-4">
              <p>
                Thirty-seven tests, no test framework, just{" "}
                <span className="font-mono text-[0.9375rem]">node --test</span>{" "}
                and zero dependencies. They cover the three things that fail
                without looking like they failed.
              </p>
            </div>
            <ul className="mt-5 grid gap-4">
              {[
                ["15", "engine", "Pack thresholds, the nearly-covered boundary, and that the total always matches the lines above it."],
                ["16", "home matcher", "That a given set of rooms resolves to the right master render out of the library."],
                ["6", "puzzle geometry", "That every room type has a traced polygon of at least three points, and that revealed pieces stay inside the master frame."],
              ].map(([n, name, what]) => (
                <li key={name} className="flex gap-4 border-t border-rule pt-4">
                  <span className="num shrink-0 text-[1.25rem] text-accent">
                    {n}
                  </span>
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink">
                      {name}
                    </p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                      {what}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────── close ───────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <H2>What I would say in an interview</H2>
                <div className="prose-ed mt-6">
                  <p>
                    That the good decision here was a constraint, not a feature.
                    Committing to one master image forced the composition
                    problem to be solved once, in the render, instead of forever,
                    in code. Everything that makes the flow feel coherent falls
                    out of that.
                  </p>
                  <p>
                    That the engine being boring is the point. No framework, no
                    dependencies, deterministic, and its prices come from one
                    file. It is the piece a customer would be hurt by if it
                    drifted, so it is the piece with the fewest moving parts.
                  </p>
                  <p>
                    That I would defend the under-selling rule commercially, not
                    just morally. This product needs the first hundred customers
                    to trust it more than it needs a larger average order.
                  </p>
                </div>
              </div>

              <div>
                <VideoSlot
                  title="The full flow"
                  note="Splash to recommendation, in Hebrew, including the wake-up moment."
                />
                <Note label="Live, with a caveat">
                  <p>
                    The configurator is deployed at ziggy-home.com/#/define. At
                    the time this page was written the site was failing to
                    render in production, for a reason unrelated to this
                    project: a cart context that only mounts when commerce is
                    enabled, with a component that calls it unconditionally.
                    Screenshots on this page are from the current code running
                    locally.
                  </p>
                </Note>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </div>
  );
}
