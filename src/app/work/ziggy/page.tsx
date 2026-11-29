import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Phone, Shot } from "@/components/media/Media";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { bySlug } from "@/lib/work";
import { TalkToHouse } from "@/components/demos/ziggy/TalkToHouse";
import { IrFrame } from "@/components/demos/ziggy/IrFrame";
import { AppGallery } from "@/components/demos/ziggy/AppGallery";
import { KitSchematic, Architecture } from "@/components/demos/ziggy/Diagrams";

const p = bySlug("ziggy");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const HALF: [string, string][] = [
  ["Alexa, Google Assistant", "No Hebrew."],
  ["Apple HomeKit", "Assumes every person in the family has an iPhone."],
  ["Tuya and retail devices", "Translated buttons, no assistant, no brain."],
  ["Hubs like HA Green", "A brain with no devices, and YAML weekends."],
  ["A local installer", "₪15,000 to ₪150,000."],
];

const PARTS: { n: string; part: string; model: string; job: string }[] = [
  {
    n: "01",
    part: "Brain",
    model: "Beelink S12 Pro mini PC",
    job: "Ubuntu 24.04 and Docker Compose: Ziggy (FastAPI and the app), Home Assistant, Zigbee2MQTT, Mosquitto.",
  },
  {
    n: "02",
    part: "Zigbee coordinator",
    model: "SMLIGHT SLZB-07, or Sonoff Dongle-E",
    job: "Holds the network key. Every sensor in the box is joined to it at the bench.",
  },
  {
    n: "03",
    part: "Thread radio, optional",
    model: "A second SLZB-07 on ot-rcp firmware",
    job: "Matter over Thread, through an OpenThread border router and python-matter-server.",
  },
  {
    n: "04",
    part: "IR blaster",
    model: "Broadlink RM4 Mini, RM4C or RM4 Pro",
    job: "Wi-Fi. Drives the air conditioner and TV with their own remote codes.",
  },
  {
    n: "05",
    part: "Sensors",
    model: "Sonoff SNZB door and temperature, motion, mmWave presence",
    job: "Each room's evidence for occupied, empty or unknown.",
  },
  {
    n: "06",
    part: "Light and power",
    model: "Three Zigbee bulbs, a plug for the Israeli socket",
    job: "The first things a family automates.",
  },
];

const SPEECH: { from: string; to: string; why: string }[] = [
  { from: "23:00", to: "אחת עשרה", why: "Times are said the way people say them." },
  { from: "17:45", to: "רבע לשש", why: "Quarter to six, not seventeen forty-five." },
  { from: "2 דקות", to: "שתי דקות", why: "Numbers take the noun's gender." },
  { from: "2 מכשירים", to: "שני מכשירים", why: "Masculine noun, masculine two." },
  { from: "24°", to: "24 מעלות", why: "Symbols become words." },
  { from: "דוד", to: "dud, not dod", why: "The water heater, which the voice read as 'uncle'." },
];

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader
        p={p}
        media={
          <figure className="border border-rule bg-plate px-4 pt-8 pb-6 sm:px-8 sm:pt-10">
            <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-3 sm:gap-6">
              <Phone k="ziggy/app/home-mobile-he" alt="Ziggy home screen in Hebrew: rooms and pinned devices" className="mb-10 hidden sm:block" sizes="(min-width:1024px) 16vw, 30vw" />
              <Phone
                video="ziggy/video/app-chat-mobile-en"
                poster="/media/ziggy/video/app-chat-mobile-en-poster.webp"
                alt="Ziggy chat: one sentence turns off the living room and cools the bedroom, then an automation request returns a bundle preview"
              />
              <Phone k="ziggy/app/room-mobile-en" alt="Ziggy living room detail: occupied, lights, air conditioner and TV" className="mb-10" sizes="(min-width:1024px) 16vw, 45vw" />
            </div>
            <Caption className="mt-5">The real app on a synthetic demo home. Hebrew on the left, English in the middle and right.</Caption>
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
                <dd className="text-ink">The app, the hub, the radios and the devices, as one matched set that arrives already joined.</dd>
              </div>
            </dl>
          </Reveal>
        }
      >
        <p>
          Israeli families can buy half a smart home. A hub with no devices, or devices with no brain, and none of it talks in
          their language.
        </p>
        <p>
          The typical apartment is also cooled by an old air conditioner that only has an infrared remote. Mass-market
          products ignore it. For most families it is the one device that matters.
        </p>
        <p>
          Ziggy is my own product: one box with everything paired at the bench, and an app, chat and voice that work in
          Hebrew first. Home Assistant runs underneath as the hidden engine. The family never sees it.
        </p>
      </Chapter>

      {/* 2. The hardware: honest spec sheet */}
      <section aria-labelledby="kit-h" className="border-t border-rule bg-plate py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="t-label text-ink-3">Spec sheet</p>
              <h2 id="kit-h" className="t-h2 mt-4 max-w-[20ch]">
                The hardware is bought, not built. The pairing is the product.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-6 lg:col-start-7" delay={0.05}>
              <p>
                Every part in the kit is off the shelf. There is no custom circuit board and no custom enclosure. What makes it
                one product is how the parts arrive: <strong>joined to each other before they leave the bench.</strong>
              </p>
              <p>
                The Zigbee network key lives on the dongle. The device list and a coordinator backup live on the mini PC. They
                ship as a pair, and either half can be replaced from backup without re-pairing a single sensor.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-12 border border-rule bg-paper p-4 sm:p-8" delay={0.05}>
            <div className="scroll-x">
              <KitSchematic />
            </div>
          </Reveal>

          <div className="mt-px overflow-hidden border border-t-0 border-rule bg-paper">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Parts list</caption>
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-rule">
                  <th scope="col" className="t-spec w-16 px-5 py-3 font-normal text-ink-3">
                    No.
                  </th>
                  <th scope="col" className="t-spec px-5 py-3 font-normal text-ink-3">
                    Part
                  </th>
                  <th scope="col" className="t-spec px-5 py-3 font-normal text-ink-3">
                    Off-the-shelf model
                  </th>
                  <th scope="col" className="t-spec px-5 py-3 font-normal text-ink-3">
                    Its job in the home
                  </th>
                </tr>
              </thead>
              <tbody>
                {PARTS.map((x) => (
                  <tr key={x.n} className="grid grid-cols-[3rem_1fr] border-b border-rule last:border-b-0 md:table-row">
                    <td className="t-spec row-span-3 px-4 pt-4 align-top text-ink md:px-5 md:py-4">{x.n}</td>
                    <th scope="row" className="px-4 pt-4 text-left align-top font-[560] md:px-5 md:py-4">
                      {x.part}
                    </th>
                    <td className="px-4 pt-1 align-top text-ink md:px-5 md:py-4">{x.model}</td>
                    <td className="px-4 pt-1 pb-4 align-top text-[0.95rem] text-ink-2 md:px-5 md:py-4">{x.job}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <dl className="grid grid-cols-2 gap-px border border-rule bg-rule">
                <div className="bg-paper p-5">
                  <dt className="text-[0.9rem] text-ink-2">Kit as priced on the site</dt>
                  <dd className="num mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-[520] tracking-[-0.03em]">₪2,290</dd>
                </div>
                <div className="bg-paper p-5">
                  <dt className="text-[0.9rem] text-ink-2">Subscription, published</dt>
                  <dd className="num mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-[520] tracking-[-0.03em]">₪49/mo</dd>
                </div>
              </dl>
              <p className="mt-4 max-w-[52ch] text-[0.95rem] text-ink-2">
                Brain, gateway, mmWave, temperature, motion and door sensors, three bulbs, a plug and the IR blaster. Commerce is
                switched off on the site and the subscription is billed to no one yet.
              </p>
            </div>
            <figure className="md:col-span-5 md:col-start-8">
              <div className="border border-rule">
                <Shot k="ziggy/renders/ai-render-hero" alt="AI-generated concept render of a Ziggy-branded kit: mini PC, dongle, IR puck and sensors" sizes="(min-width:768px) 36vw, 100vw" />
              </div>
              <Caption>
                Concept render, AI-generated for marketing. These Ziggy-branded shells do not exist; the kit ships as the
                off-the-shelf parts listed above.
              </Caption>
            </figure>
          </div>
        </Wrap>
      </section>

      {/* 3. The app, both languages */}
      <section aria-labelledby="app-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 id="app-h" className="t-h2 max-w-[20ch]">
                Hebrew is the default, and it was written, not translated.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-5 lg:col-start-8" delay={0.05}>
              <p>
                The app has <strong>4,821 strings in Hebrew and 4,821 in English</strong>, matched key for key. The Hebrew addresses the family in gender-neutral forms and the whole layout mirrors. It is one React app,
                served on the home network, through a per-home tunnel, or wrapped for iOS and Android.
              </p>
            </Reveal>
          </div>
          <Reveal className="mt-12" delay={0.05}>
            <AppGallery />
          </Reveal>
          <Caption>Captured from the current build, running against a synthetic home. Room photos are stock images bundled with the app.</Caption>
        </Wrap>
      </section>

      {/* 4. The agent */}
      <Chapter
        title="The model gets the house as ground truth, and nothing is written without a yes."
        aside={
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8">
            <figure>
              <Phone
                video="ziggy/video/app-chat-mobile-he"
                poster="/media/ziggy/video/app-chat-mobile-he-poster.webp"
                alt="Ziggy chat in Hebrew: a two-part command, a reply with action chips, then an automation preview"
              />
              <Caption className="text-center">The same flow in Hebrew.</Caption>
            </figure>
            <figure className="mt-14">
              <Phone k="ziggy/app/bundle-mobile-en" alt="Ziggy automation bundle preview: two automations and a voice command, each with Included toggles, and Accept and Create" />
              <Caption className="text-center">A bundle preview, before anything exists.</Caption>
            </figure>
          </div>
        }
      >
        <p>
          One tool-calling agent with <strong>35 tools</strong>. Every turn it receives the home&apos;s full device directory,
          rebuilt from scratch, so it can only act on devices that are really there. It never sees Home Assistant&apos;s ids;
          they are translated on the way out. One sentence can carry several intents: turn off the living room and cool the
          bedroom.
        </p>
        <p>
          Models are routed by purpose (chat, intent, design, vision, translation, speech to text), each with its own fallback.
          Hubs never hold the model key; the relay does.
        </p>
        <p>
          Ask for an automation and you get a <strong>bundle preview</strong>: automations, modes and voice commands, with the
          reasoning. Include, exclude, rename, change a timeout. Nothing is written until you accept, and accepted bundles
          compile to native automations on the hub, so they keep running when the internet drops.
        </p>
      </Chapter>

      {/* 5. Hebrew out loud: the one night plate */}
      <section aria-labelledby="voice-h" className="bg-night py-16 text-night-ink md:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="voice-h" className="t-h2 max-w-[18ch]">
              Teaching a voice engine to read Hebrew numbers.
            </h2>
            <div className="mt-6 max-w-[52ch] space-y-4 text-[1.0625rem] leading-relaxed text-night-ink/75">
              <p>
                Ziggy talks back. The text it speaks is not the reply text: Hebrew replies go through a pronunciation stage
                first. Numbers take the gender of their noun, times are said the way people say them, and a per-word dictionary
                fixes words the engine gets wrong.
              </p>
              <p>
                On the 22 lines it mispronounced, failures went from <span className="text-night-ink">22 to 5</span>, with no
                regressions on control lines. Pointing whole sentences with nikud made it worse, so words are pointed one at a
                time, and only after hearing them.
              </p>
              <p>
                Listening is push-to-talk or an optional &quot;Hey Ziggy&quot; wake word, trained as a custom OpenWakeWord model.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
            <table className="w-full border-collapse">
              <caption className="sr-only">Examples of the Hebrew speech normaliser</caption>
              <thead>
                <tr className="border-b border-night-ink/25 text-left">
                  <th scope="col" className="t-spec pb-3 font-normal text-night-ink/60">
                    Reply text
                  </th>
                  <td aria-hidden />
                  <th scope="col" className="t-spec pb-3 font-normal text-night-ink/60">
                    What the voice says
                  </th>
                  <th scope="col" className="t-spec hidden pb-3 font-normal text-night-ink/60 sm:table-cell">
                    Why
                  </th>
                </tr>
              </thead>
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
                      {s.to.startsWith("dud") ? (
                        <span className="t-spec text-[1rem]">{s.to}</span>
                      ) : (
                        <span lang="he" dir="rtl" className="inline-block whitespace-nowrap">
                          {s.to}
                        </span>
                      )}
                      <span className="mt-1 block text-[0.85rem] text-night-ink/60 sm:hidden">{s.why}</span>
                    </td>
                    <td className="hidden py-4 text-[0.9rem] text-night-ink/60 sm:table-cell">{s.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Wrap>
      </section>

      {/* 6. Incidents that became rules */}
      <section aria-labelledby="fail-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <Reveal>
            <h2 id="fail-h" className="t-h2 max-w-[24ch]">
              Three failures in real homes, and the rules they left in the code.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-px border border-rule bg-rule lg:grid-cols-3">
            <Reveal as="li" className="bg-paper p-6 md:p-8">
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">19 h</p>
              <h3 className="t-h3 mt-5">The house that lost all its devices, but didn&apos;t.</h3>
              <p className="mt-3 text-ink-2">
                When Zigbee2MQTT restarts, devices vanish from Home Assistant&apos;s snapshot until they re-register. One
                design-partner home spent 19 hours telling its owner that all 23 devices had been removed.
              </p>
              <p className="mt-3 text-ink">
                Now, if at least 3 devices and at least half of the healthy ones vanish in one snapshot, Ziggy distrusts the
                snapshot and changes nothing for up to 15 minutes, so a genuine reset can still converge.
              </p>
            </Reveal>
            <Reveal as="li" className="bg-paper p-6 md:p-8" delay={0.04}>
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">≠</p>
              <h3 className="t-h3 mt-5">Unknown is not empty.</h3>
              <p className="mt-3 text-ink-2">
                Room occupancy used to be a yes or a no. A room with no sensors read empty, and so did a room whose sensors had
                died, so &quot;lights off when empty&quot; could fire on a person.
              </p>
              <p className="mt-3 text-ink">
                Now every room is occupied, empty or unknown. Occupied is immediate, empty needs a timer to run out, and unknown
                reaches Home Assistant as unavailable, so an &quot;off&quot; trigger can&apos;t fire from it. Each conclusion
                carries its reason, shown as &quot;How Ziggy knows&quot;, with no model involved.
              </p>
            </Reveal>
            <Reveal as="li" className="bg-paper p-6 md:p-8" delay={0.08}>
              <p className="num text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-[520] tracking-[-0.04em]">36</p>
              <h3 className="t-h3 mt-5">The power bit that was never a power bit.</h3>
              <p className="mt-3 text-ink-2">
                The Tadiran air conditioner&apos;s protocol wasn&apos;t in any public database. The first decoder found a
                &quot;power bit&quot; that fit its few captures, then the setup wizard flapped on and off as the temperature
                moved.
              </p>
              <p className="mt-3 text-ink">
                36 checksum-valid captures, walking every temperature, mode, fan and swing state, pinned the real layout. The
                learned AC then works inside automations like any other device. Try the frame below.
              </p>
            </Reveal>
          </ol>
          <Reveal className="mt-10" delay={0.05}>
            <IrFrame />
            <Caption>A port of the real encoder and checksum. Move the temperature and watch byte 2.</Caption>
          </Reveal>
        </Wrap>
      </section>

      <DemoStage
        title="Talk to the house."
        intro={
          <>
            A demo home with six rooms. Type in English or Hebrew, or tap a suggestion. Rooms react on the plan, two-part
            sentences change two rooms, and an automation request comes back as a preview you accept or discard. Select a room
            to see how Ziggy decides it is occupied, empty or unknown, then move the clock.
          </>
        }
      >
        <TalkToHouse />
        <p className="t-spec mt-4 max-w-[90ch] text-ink-3">
          The occupancy rules are ported from Ziggy&apos;s engine, with its real 30 s clear delay and 2-minute walk-out grace.
          The language side is a scripted matcher over a fixed set of phrasings; the real Ziggy hands the sentence to a
          tool-calling model.
        </p>
      </DemoStage>

      {/* 7. Operations */}
      <section aria-labelledby="ops-h" className="border-t border-rule py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 id="ops-h" className="t-h2 max-w-[20ch]">
                Shipping software into homes I can&apos;t walk into.
              </h2>
            </Reveal>
            <Reveal className="prose-cat lg:col-span-6 lg:col-start-7" delay={0.05}>
              <p>
                Code reaches a hub from GitHub, not from my laptop. Each hub runs a 2-minute systemd timer: the canary cohort
                follows main, production follows the newest <code className="t-spec text-ink">release-*</code> tag. An update
                backs up Home Assistant&apos;s config, rebuilds only the Ziggy service, verifies the new version and rolls
                itself back if that fails. There have been <strong>72 staged releases</strong> so far.
              </p>
              <p>
                Hubs report health and drift to the relay, which judges them with a pure function. Silence outranks anything a
                payload claims, and named signatures cover the failures that actually happened. A remediator fixes the safe
                cases on its own and logs every attempt; the rest go to a support tunnel and written runbooks.
              </p>
            </Reveal>
          </div>
          <Reveal className="mt-12 border border-rule bg-raised p-4 sm:p-8" delay={0.05}>
            <div className="scroll-x">
              <Architecture />
            </div>
          </Reveal>
          <Caption>Three parts: the hub in the apartment, the relay in the cloud, and the app. Scroll sideways on a phone.</Caption>

          <div className="mt-14 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 className="t-h3">How it was made</h3>
            </div>
            <div className="prose-cat md:col-span-7">
              <p>
                My role is product owner, architect and operator. The code is written with AI coding agents, working from my
                specs and decisions and checked against <strong>2,978 backend tests</strong>. What I own is what it should do,
                how the pieces fit, the rules above, and keeping three real homes running.
              </p>
              <p>
                A capability catalogue keeps the marketing honest: every capability is classed live, canary, orphaned or
                abandoned, and only live ones may be claimed. The architecture document lists the places where its own README is
                wrong.
              </p>
            </div>
          </div>
        </Wrap>
      </section>

      <Proof
        p={p}
        note="Measured on main, last commit 2026-11-24. Status: three hubs run today, my own home (the canary) and two design-partner homes that use it for free. Ziggy is pre-revenue."
      />
    </CaseRoot>
  );
}
