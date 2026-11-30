import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { bySlug } from "@/lib/work";
import { TalkToHouse } from "@/components/demos/ziggy/TalkToHouse";
import { AppGallery } from "@/components/demos/ziggy/AppGallery";
import { KitSchematic, Architecture } from "@/components/demos/ziggy/Diagrams";

const p = bySlug("ziggy");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const HALF: [string, string][] = [
  ["Alexa, Google Assistant", "No Hebrew."],
  ["Apple HomeKit", "Assumes everyone has an iPhone."],
  ["Hubs like HA Green", "A brain with no devices."],
  ["A local installer", "₪15,000 to ₪150,000."],
];

const PARTS: { part: string; model: string }[] = [
  { part: "Brain", model: "Beelink S12 Pro mini PC, running Ziggy and Home Assistant in Docker" },
  { part: "Zigbee coordinator", model: "SMLIGHT SLZB-07 or Sonoff Dongle-E" },
  { part: "Thread radio, optional", model: "A second SLZB-07 for Matter over Thread" },
  { part: "IR blaster", model: "Broadlink RM4, for the air conditioner and TV" },
  { part: "Sensors", model: "Sonoff door, temperature, motion and mmWave presence" },
  { part: "Light and power", model: "Three Zigbee bulbs and a plug" },
];

const SPEECH: { from: string; to: string; why: string }[] = [
  { from: "17:45", to: "רבע לשש", why: "Quarter to six." },
  { from: "2 דקות", to: "שתי דקות", why: "Numbers take the noun's gender." },
  { from: "24°", to: "24 מעלות", why: "Symbols become words." },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure className="border border-rule bg-plate px-4 pt-8 pb-6 sm:px-8 sm:pt-10">
            <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-3 sm:gap-6">
              <Phone k="ziggy/app/home-mobile-en" alt="Ziggy home screen: rooms and pinned devices" className="mb-10 hidden sm:block" sizes="(min-width:1024px) 16vw, 30vw" />
              <Phone
                video="ziggy/video/app-chat-mobile-en"
                poster="/media/ziggy/video/app-chat-mobile-en-poster.webp"
                alt="Ziggy chat: one sentence turns off the living room and cools the bedroom"
              />
              <Phone k="ziggy/app/room-mobile-en" alt="Ziggy living room: occupied, lights, air conditioner and TV" className="mb-10" sizes="(min-width:1024px) 16vw, 45vw" />
            </div>
            <Caption className="mt-5">The real app on a synthetic demo home.</Caption>
          </figure>
        }
      />

      {/* 1. The problem */}
      <Chapter
        title="Nobody sold a whole smart home that speaks Hebrew."
        aside={
          <Reveal className="lg:pt-2">
            <dl className="border-t border-ink">
              {HALF.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
                  <dt className="font-[540] text-ink">{k}</dt>
                  <dd className="text-ink-2">{v}</dd>
                </div>
              ))}
              <div className="grid gap-1 bg-accent-wash px-3 py-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
                <dt className="font-[600] text-ink">Ziggy</dt>
                <dd className="text-ink">App, hub, radios and devices, arriving already joined.</dd>
              </div>
            </dl>
          </Reveal>
        }
      >
        <p>
          Israeli families can buy half a smart home: a hub with no devices, or devices with no brain. None of it speaks their
          language, and none of it drives the old IR air conditioner that matters most.
        </p>
        <p>
          Ziggy is one box, paired at the bench, with an app, chat and voice that work in Hebrew first. Home Assistant runs
          underneath, out of sight.
        </p>
      </Chapter>

      {/* 2. Hardware spec sheet */}
      <section aria-labelledby="kit-h" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 id="kit-h" className="t-h2 max-w-[20ch]">
                Off-the-shelf parts. The pairing is the product.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-6 lg:col-start-7" delay={0.05}>
              <p>
                No custom boards, no custom shells. Every sensor is joined to the coordinator before the box ships, and either
                half can be replaced from backup without re-pairing anything.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-12 border border-rule bg-paper p-4 sm:p-8" delay={0.05}>
            <div className="scroll-x">
              <KitSchematic />
            </div>
          </Reveal>

          <div className="mt-px border border-t-0 border-rule bg-paper">
            <dl className="grid md:grid-cols-2">
              {PARTS.map((x, i) => (
                <div key={x.part} className={`grid grid-cols-[2.5rem_1fr] gap-x-3 border-rule px-4 py-4 md:px-5 ${i > 0 ? "border-t" : ""} ${i === 1 ? "md:border-t-0" : ""} ${i % 2 ? "md:border-s" : ""}`}>
                  <span className="t-spec text-ink-3" aria-hidden>
                    0{i + 1}
                  </span>
                  <div>
                    <dt className="font-[560]">{x.part}</dt>
                    <dd className="mt-0.5 text-[0.95rem] text-ink-2">{x.model}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 grid items-start gap-10 md:grid-cols-12">
            <dl className="grid grid-cols-2 gap-px border border-rule bg-rule md:col-span-6">
              <div className="bg-paper p-5">
                <dt className="text-[0.9rem] text-ink-2">Kit</dt>
                <dd className="num mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-[520] tracking-[-0.03em]">₪2,290</dd>
              </div>
              <div className="bg-paper p-5">
                <dt className="text-[0.9rem] text-ink-2">Subscription</dt>
                <dd className="num mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-[520] tracking-[-0.03em]">₪49/mo</dd>
              </div>
            </dl>
            <figure className="md:col-span-5 md:col-start-8">
              <div className="border border-rule">
                <Shot k="ziggy/renders/ai-render-hero" alt="AI-generated concept render of a Ziggy-branded kit: mini PC, dongle, IR puck and sensors" sizes="(min-width:768px) 36vw, 100vw" />
              </div>
              <Caption>AI concept render. The kit ships as the parts above.</Caption>
            </figure>
          </div>
        </Wrap>
      </section>

      {/* 3. The app */}
      <section aria-labelledby="app-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 id="app-h" className="t-h2 max-w-[20ch]">
                Two languages, written, not translated.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-5 lg:col-start-8" delay={0.05}>
              <p>
                <strong>4,821 strings</strong> in Hebrew and in English, matched key for key, with a fully mirrored layout. One
                React app for the home network, the phone and the wall tablet.
              </p>
            </Reveal>
          </div>
          <Reveal className="mt-12" delay={0.05}>
            <AppGallery />
          </Reveal>
          <Caption>The current build on a synthetic home. Room photos are stock.</Caption>
        </Wrap>
      </section>

      {/* 4. The agent */}
      <Chapter
        title="The model sees the real house, and nothing is written without a yes."
        aside={
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
            <Phone k="ziggy/app/bundle-mobile-en" alt="Ziggy automation preview: two automations and a voice command, each with an Included toggle, and Accept and Create" />
            <Phone k="ziggy/app/actions-mobile-en" alt="Ziggy actions list: automations the family can read" className="mt-14" />
          </div>
        }
      >
        <p>
          One agent with <strong>35 tools</strong> gets the home&apos;s full device list every turn, so it can only act on
          devices that exist. One sentence can carry several commands.
        </p>
        <p>
          Ask for an automation and you get a preview to edit and accept. Accepted automations compile onto the hub, so they
          keep running when the internet drops.
        </p>
      </Chapter>

      <DemoStage title="Talk to the house." intro="Tap a command. The floor plan reacts.">
        <TalkToHouse />
      </DemoStage>

      {/* 5. Hebrew out loud */}
      <section aria-labelledby="voice-h" className="bg-night py-16 text-night-ink md:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="voice-h" className="t-h2 max-w-[18ch]">
              Teaching a voice to read Hebrew numbers.
            </h2>
            <p className="mt-6 max-w-[48ch] text-[1.0625rem] leading-relaxed text-night-ink/75">
              Spoken replies pass through a pronunciation stage: times said the way people say them, numbers in the
              noun&apos;s gender. On the lines it got wrong, failures fell from <span className="text-night-ink">22 to 5</span>.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
            <table className="w-full border-collapse">
              <caption className="sr-only">Examples of the Hebrew speech normaliser</caption>
              <tbody>
                {SPEECH.map((s) => (
                  <tr key={s.from} className="border-b border-night-ink/15 align-baseline">
                    <td className="py-4 pe-3 text-[1.25rem] whitespace-nowrap text-night-ink/65 sm:text-[1.5rem]">
                      <span lang="he" dir="rtl" className="inline-block">
                        {s.from}
                      </span>
                    </td>
                    <td aria-hidden className="py-4 pe-3 text-night-ink/40">
                      →
                    </td>
                    <td className="py-4 pe-4 text-[1.25rem] sm:text-[1.5rem]">
                      <span lang="he" dir="rtl" className="inline-block whitespace-nowrap">
                        {s.to}
                      </span>
                    </td>
                    <td className="py-4 text-[0.9rem] text-night-ink/60">{s.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Wrap>
      </section>

      {/* 6. Rules from real failures */}
      <section aria-labelledby="fail-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <Reveal>
            <h2 id="fail-h" className="t-h2 max-w-[24ch]">
              Three failures, three rules in the code.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule lg:grid-cols-3">
            <Reveal as="li" className="bg-paper p-6 md:p-8">
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">19 h</p>
              <h3 className="t-h3 mt-5">Devices that vanished, but hadn&apos;t.</h3>
              <p className="mt-3 text-ink-2">
                A radio restart made a home report every device as removed for 19 hours. Now a sudden mass disappearance is
                distrusted, not believed.
              </p>
            </Reveal>
            <Reveal as="li" className="bg-paper p-6 md:p-8" delay={0.04}>
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">≠</p>
              <h3 className="t-h3 mt-5">Unknown is not empty.</h3>
              <p className="mt-3 text-ink-2">
                A room with dead sensors used to read empty, so &quot;lights off when empty&quot; could fire on a person. Rooms
                are now occupied, empty or unknown.
              </p>
            </Reveal>
            <Reveal as="li" className="bg-paper p-6 md:p-8" delay={0.08}>
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">36</p>
              <h3 className="t-h3 mt-5">An undocumented air conditioner.</h3>
              <p className="mt-3 text-ink-2">
                Its IR protocol was in no public database. 36 checksum-valid captures pinned the real layout, so it now works
                like any other device.
              </p>
            </Reveal>
          </ol>
        </Wrap>
      </section>

      {/* 7. Operations */}
      <section aria-labelledby="ops-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 id="ops-h" className="t-h2 max-w-[20ch]">
                Shipping into homes I can&apos;t walk into.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-6 lg:col-start-7" delay={0.05}>
              <p>
                Hubs pull tagged releases from GitHub, back up first, verify, and roll themselves back on failure:{" "}
                <strong>72 staged releases</strong> so far. A relay watches their health and fixes the safe cases on its own.
              </p>
              <p>
                I own the product, architecture and operations; the code is written with AI coding agents from my specs, checked
                by <strong>2,978 backend tests</strong>.
              </p>
            </Reveal>
          </div>
          <Reveal className="mt-12 border border-rule bg-raised p-4 sm:p-8" delay={0.05}>
            <div className="scroll-x">
              <Architecture />
            </div>
          </Reveal>
          <Caption>The hub at home, the relay in the cloud, and the app.</Caption>
        </Wrap>
      </section>

      <Proof p={p} note="Measured on main, 2026-11-24." />
    </CaseRoot>
  );
}
