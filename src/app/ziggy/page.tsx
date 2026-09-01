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
  Code,
  Note,
} from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { IrDecoder } from "@/components/interactive/IrDecoder";
import { PresenceMachine } from "@/components/interactive/PresenceMachine";
import { byId } from "@/lib/projects";

const p = byId("ziggy");

export const metadata: Metadata = {
  title: "Ziggy",
  description:
    "A consumer smart home platform running in real houses: hardware, fleet updates, IR protocol reverse engineering, and the presence bugs that shaped it.",
};

export default function ZiggyPage() {
  return (
    /* Page-level accent lock: everything below is teal, nothing else. */
    <div style={{ ["--accent" as string]: "var(--ziggy)" }}>
      {/* ───────────────────────── header ───────────────────────── */}
      <Section className="pb-0 md:pb-0">
        <Wrap>
          <Reveal>
            <Kicker>Case study {p.index}</Kicker>
            <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">
              Ziggy
            </h1>
            <p className="lede mt-5 max-w-[46ch]">
              A smart home you can buy in a box. Hardware, an app, a cloud
              relay, and an update channel that reaches three houses I do not
              live in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://ziggy-home.com"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-accent-ink transition-transform active:scale-[0.98]"
              >
                ziggy-home.com
                <ArrowUpRight aria-hidden size={15} weight="bold" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <StatRow stats={p.stats} />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────────── the problem ───────────────────────── */}
      <Section>
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <H2 className="max-w-[20ch]">
              Smart homes are sold as products and delivered as projects.
            </H2>
            <div className="prose-ed mt-6">
              <p>
                You can buy a smart bulb in any supermarket in Israel. What you
                cannot buy is a house that behaves. The bulb comes with an app,
                the air conditioner speaks infrared, the door sensor speaks
                Zigbee, and nothing agrees on whether anybody is home.
              </p>
              <p>
                Home Assistant solves the protocol problem and hands you a new
                one: it expects an owner who enjoys YAML. My mother is not that
                owner. Neither is anyone who would actually pay for this.
              </p>
              <p>
                <strong>
                  So Ziggy treats Home Assistant as an engine and never shows it
                  to anyone.
                </strong>{" "}
                No entity IDs, no integrations page, no YAML. A customer sees
                rooms, devices and plain sentences. The mini PC arrives with the
                radios already paired.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Figure
              src="/shots/ziggy-device.png"
              alt={p.coverAlt}
              width={1400}
              height={875}
              caption="A device page on a wall tablet. The customer sees a lamp, a brightness slider and a warmth slider. Underneath it is a Zigbee bulb with a power-on-behaviour attribute that took an incident to get right."
            />
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── what it looks like ───────────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <H2>What the customer actually gets</H2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                src: "/shots/ziggy-rooms.jpg",
                alt: "The Rooms screen listing five rooms with live temperatures and device counts",
                cap: "Rooms, with live temperature. Rooms are never auto-created; a house that invents rooms is a house you cannot trust.",
              },
              {
                src: "/shots/ziggy-chat.jpg",
                alt: "The chat screen, where the assistant answers a question about who is home",
                cap: "One tool-calling agent with the device list as ground truth. It answers from state, not from a guess.",
              },
              {
                src: "/shots/ziggy-automations.jpg",
                alt: "The automations screen, listing the automatic and on-demand routines in the home",
                cap: "Automations compile down to native Home Assistant automations, so they keep running if Ziggy is restarting.",
              },
            ].map((s, i) => (
              <Reveal key={s.src} delay={i * 0.08}>
                <Figure
                  src={s.src}
                  alt={s.alt}
                  width={462}
                  height={1000}
                  caption={s.cap}
                />
              </Reveal>
            ))}
          </div>
        </Wrap>
      </Section>

      {/* ═══════════════════ deep dive 1: the IR story ═══════════════════ */}
      <Section>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[24ch]">
              The power bit that was never a power bit
            </H2>
            <div className="prose-ed mt-6">
              <p>
                Most air conditioners in Israel are dumb. They have no network
                interface at all, only an infrared remote, so the only way to
                control one is to learn its protocol and replay it through a
                blaster. Mine is a Tadiran inverter, and its protocol was not in
                any public database.
              </p>
              <p>
                In May 2026 I built a first decoder from three captures and a
                GitHub reference. The hypothesis was that bit 1 of byte 2 carried
                the power state. It fit all three captures.
              </p>
              <p>
                Then the setup wizard started flapping. Walking the temperature
                up produced on, off, on, off, with the unit never changing power
                at all.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <Note label="The actual cause">
              Byte 2 is the temperature, doubled. Bit 1 of an even number
              doubled flips on every single degree. The hypothesis had not found
              the power bit. It had found the low bit of a multiplication.
            </Note>
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <IrDecoder />
          </Reveal>

          <Reveal delay={0.05} className="mt-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <H3>How it got resolved</H3>
                <div className="prose-ed mt-4">
                  <p>
                    Three captures cannot disprove a hypothesis that was built
                    from three captures. So on 27 July I stopped theorising and
                    walked the hardware: a Broadlink RM4 in receive mode, and
                    the remote taken through every state it has. The full
                    temperature ladder from 16 to 31, all five modes, the whole
                    fan cycle, swing on and off, power.
                  </p>
                  <p>
                    Thirty-six captures, every one checksum-valid. That was
                    enough to pin the real layout, and enough to overturn two
                    things the reference had wrong: auto mode is nibble 5, not 0,
                    and the unit goes to 31 degrees, not 30.
                  </p>
                  <p>
                    Power turned out not to be a bit anywhere. The remote
                    alternates two flavours of byte 5 on power presses, but the
                    flavour does not encode direction. A controlled pair proved
                    it: a frame that should have meant on turned the unit off.
                    <strong>
                      {" "}
                      The air conditioner toggles on any power press and tells
                      power presses apart from settings presses by checking
                      whether the settings are identical.
                    </strong>
                  </p>
                </div>
              </div>

              <div>
                <H3>What came out of it</H3>
                <ul className="mt-4 grid gap-4">
                  {[
                    [
                      "A corrected decoder",
                      "Refuses to emit state when the checksum fails, so a noisy read never stamps a wrong temperature onto a live device.",
                    ],
                    [
                      "A transmitter",
                      "Returns nothing for any state outside the validated envelope. Guessing a frame changes someone's real air conditioner.",
                    ],
                    [
                      "A walk analyser",
                      "The part that generalises. Point it at a captured walk of any unknown remote and it proposes the byte map.",
                    ],
                    [
                      "Two more brands",
                      "Toshiba and Midea, which cover Electra and Tornado, the other dominant units in this market.",
                    ],
                  ].map(([t, d]) => (
                    <li key={t} className="border-t border-rule pt-4">
                      <p className="text-[0.9375rem] font-medium text-ink">
                        {t}
                      </p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                        {d}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-12">
            <Code filename="services/ir_protocol.py" lang="python">{`# byte 5: power-press toggle marker. The remote alternates 0xc0/0x30 on
# POWER presses only (never on temp/mode/fan/swing presses, which always
# carry 0x30). The flavor does NOT encode direction - a controlled pair
# (2026-07-27, AC visibly on) showed a c0 frame turning the AC OFF. The AC
# toggles on any power press; it distinguishes power presses from settings
# presses by settings-equality (identical settings -> toggle; changed
# settings -> apply). State callers mirror that logic.
_TADIRAN_POWER_TOGGLE_MARKER = 0xC0

_TADIRAN_TEMP_MIN = 16
_TADIRAN_TEMP_MAX = 31  # walked to 31 - the unit goes above the assumed 30`}</Code>
          </Reveal>
        </Wrap>
      </Section>

      {/* ═══════════════ deep dive 2: presence ═══════════════ */}
      <Section band>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[26ch]">
              Two failures in one day, in opposite directions
            </H2>
            <div className="prose-ed mt-6">
              <p>
                On 14 August 2026, at 13:49, Leave Home fired while I was
                sitting in my own living room. The air conditioner switched off.
                Nothing was wrong with the automation; it did exactly what it
                was told. Presence had told it the house was empty.
              </p>
              <p>
                The chain: my phone had moved to cellular, so the LAN probe went
                quiet. GPS put me thirteen metres from the centre of the house,
                but the reading was half an hour old. After thirty minutes of
                silence the fused state decayed from home to unknown, a sweep
                expiry committed that to not home, and Leave Home fired.
              </p>
              <p>
                That morning at 07:15 the same system had failed the other way.
                I actually left, and Leave Home never fired at all. A fix I had
                written to stop false departures was so aggressive that it
                counted twelve-hour-old GPS as still being home.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <Note label="The thing that made it hard">
              A phone dozing on a kitchen counter and a phone that walked out of
              the building produce exactly the same observation: LAN silent, GPS
              stale. There is no threshold that separates them, because there is
              no difference in the evidence. Every fix that tuned a timeout was
              moving which of the two failures I got.
            </Note>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <div className="prose-ed">
              <p>
                <strong>So the system stopped inferring and started asking.</strong>{" "}
                When presence is about to commit a departure it sends a push
                probe to the phone. If the phone answers, the answer decides. If
                it stays silent through the grace window, that silence is now
                evidence rather than an absence, because something specific was
                asked and nothing came back.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-14">
            <H3>The same class of bug, one floor down</H3>
            <div className="prose-ed mt-4">
              <p>
                Room presence had it too. The original room sensor was a plain
                OR of its sources, which fails in both directions at once: an
                open door reads occupied forever, and a closed door with a still
                person behind it reads empty. In a bathroom that means the
                lights go out while someone is in the shower.
              </p>
              <p>
                The replacement is a real state machine with a latch. Send both
                engines the same five events below and watch them disagree.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <PresenceMachine />
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <p className="prose-ed">
              The latch is the load-bearing part, and it arms carefully. It arms
              on a fresh motion edge after the door closes, or on motion still
              held when the grace window expires. It never arms on motion that
              merely lingered from before the close, which is exactly what makes
              walking out and pulling the door shut behind you release correctly
              instead of latching an empty room as occupied.
            </p>
          </Reveal>
        </Wrap>
      </Section>

      {/* ═══════════════ deep dive 3: fleet ═══════════════ */}
      <Section>
        <Wrap>
          <Reveal>
            <Kicker>Deep dive</Kicker>
            <H2 className="mt-5 max-w-[24ch]">
              The rule I wrote after breaking someone else&rsquo;s house
            </H2>
            <div className="prose-ed mt-6">
              <p>
                Code reaches a customer home exactly one way: a release tag on
                main, which each hub&rsquo;s update timer pulls. That rule is
                written at the top of the repository in language I would not use
                about anything I had not personally broken.
              </p>
              <p>
                On 10 August, hand-pushing had left one customer hub with 105
                uncommitted files sitting off its tag. Uncommitted files block
                the updater, which means that house could no longer receive
                fixes at all. A second hub was running a commit that existed
                nowhere in the repository. Both had to be rescued by hand.
              </p>
              <p>
                A separate incident taught the harsher lesson. I amended a
                commit and force-pushed its tag. Once a hub has fetched a tag,
                <span className="font-mono text-[0.9375rem]"> git fetch --tags</span>{" "}
                refuses to clobber it, exits non-zero, and the updater aborts
                before it can see any newer tag. Every two minutes. Forever. A
                hub that cannot fetch is a hub you cannot send the fix to.
              </p>
              <p>
                <strong>Published tags are now immutable.</strong> If a release
                is wrong, the answer is a new tag. The updater also fetches with
                force now, so current hubs survive the mistake, but hubs running
                older builds do not, and that is the whole reason the rule is
                phrased as a rule instead of a preference.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                [
                  "Cohorts",
                  "Customer homes follow the newest release tag. Exactly one hub, mine, follows main. Nobody's cohort gets changed to make a deploy go faster.",
                ],
                [
                  "Health, inverted",
                  "Hubs report their tag, cohort and a drift flag. The relay judges and repairs. Silence outranks payload: a hub that stops reporting is a louder signal than one reporting a problem.",
                ],
                [
                  "Customer state out of git",
                  "Automations, scripts and scenes are the customer's, not the repo's. They used to be tracked, and a checkout wiped them. Now the tree move backs them up and restores them around itself.",
                ],
              ].map(([t, d]) => (
                <div key={t} className="border-t-2 border-accent pt-4">
                  <p className="text-[0.9375rem] font-medium text-ink">{t}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {d}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-12">
            <Note label="The one that still stings">
              Four features shipped and ran nowhere for months. They were
              started in{" "}
              <span className="font-mono">core/ziggy_main.py</span>, which looks
              like the entry point and is not: production runs uvicorn against
              the FastAPI app. Reminders, sensor alerts, pattern learning and an
              IR backfill were all dead on arrival. There is now a test that
              fails if a background service is registered anywhere the
              production entry point will not reach.
            </Note>
          </Reveal>
        </Wrap>
      </Section>

      {/* ───────────────────── stack + video + learned ───────────────────── */}
      <Section band>
        <Wrap>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <div>
                <H2>What I would say in an interview</H2>
                <div className="prose-ed mt-6">
                  <p>
                    That the interesting failures were never in the code I was
                    thinking about. The IR bug was a hypothesis that fit its own
                    evidence. The presence bug was two observations that are
                    genuinely identical. The fleet bug was a git behaviour I did
                    not know until it locked a customer out of receiving fixes.
                  </p>
                  <p>
                    That I would not describe myself as someone who could
                    reconstruct the pulse-pair inversion decoder from memory on
                    a whiteboard. I would describe myself as someone who
                    noticed the wizard was flapping, refused to accept a
                    plausible explanation, and went and walked 36 states of real
                    hardware to find out what was actually true.
                  </p>
                  <p>
                    And that the rules at the top of that repository are all
                    scar tissue. Every one of them is written in the imperative
                    because a house full of people was affected when it was not.
                  </p>
                </div>
              </div>

              <div>
                <VideoSlot
                  title="Ziggy, end to end"
                  note="A walk through the hardware, the app, the fleet dashboard, and the two bugs above."
                />
                <div className="mt-8">
                  <p className="kicker">Stack</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-rule-strong px-3 py-1 font-mono text-[0.75rem] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </div>
  );
}
