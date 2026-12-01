import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap, Caption } from "@/components/site/Bits";
import { Phone } from "@/components/media/Media";
import { bySlug } from "@/lib/work";
import { TalkToHouse } from "@/components/demos/ziggy/TalkToHouse";
import { Bench } from "./Bench";
import { Halves, RepairRights, Parity, Speech } from "./figures";
import { Releases, PowerCut } from "./Explorables";

const p = bySlug("ziggy");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-16 md:py-24 ${className}`}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

function Challenge({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-rule py-4">
      <p className="font-[540] text-ink">{title}</p>
      <div className="mt-1 text-[0.95rem] leading-snug text-ink-2">{children}</div>
    </div>
  );
}

export default function Page() {
  return (
    <World
      p={p}
      ledger={<>Live at ziggy-home.com, running in real homes. Pre-revenue: the subscription is published and billed to no one yet.</>}
    >
      {/* Hero: the kit on the bench */}
      <section aria-label="The kit" className="py-6 md:py-10">
        <Wrap>
          <PlateMorph p={p}>
            <Bench>
              <Lockup p={p} />
              <p className="font-guest mt-2 text-[1.4rem] leading-none font-medium text-ink-3">
                <span lang="he" dir="rtl">
                  זיגי
                </span>
              </p>
              <Claim p={p} className="mt-8" />
            </Bench>
          </PlateMorph>
        </Wrap>
      </section>

      <Skim p={p} />

      {/* 1. The matched set */}
      <Chapter id="ch-kit">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Claim2 className="max-w-[20ch]!">
              <span id="ch-kit">The kit arrives paired, so nobody sets up a network at home.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Every sensor is joined to the coordinator at the bench, and either half can be replaced without re-pairing a
              device.
            </p>
            <Note minutes={2}>
              <p>
                <strong>Why it exists.</strong> An Israeli household could not buy a smart home that speaks its language. Alexa and
                Google have no Hebrew, HomeKit assumes an iPhone, an installer costs ₪15,000 to ₪150,000, and the air conditioner
                on an IR remote is everyone else&apos;s problem. The bet: everyone sells a hub or devices; Ziggy sends a home that is
                already paired.
              </p>
              <Decision
                decision="Ship the dongle and the mini PC as a matched, pre-paired set."
                alternatives="The customer pairs devices at home, or sell only a hub or only devices, as competitors do."
                why="The dongle alone is not enough: a fresh PC would not list the devices on its radio. The backup ties the halves together."
                tradeoff="Bench labour for every kit, and a replacement dongle must be the same adapter family."
                source="docs/KIT_ZIGBEE_AND_PREPAIR_MODEL.md, scripts/factory/ziggy-restore-device.sh"
              />
              <Decision
                decision="Hide Home Assistant entirely."
                alternatives="Expose Home Assistant's vocabulary, as DIY setups do."
                why="The family should never see an entity id, the word Zigbee or the engine's name. An output filter enforces it, not the prompt."
                tradeoff="A translation layer to maintain. Leaks kept reappearing and were fixed as late as November 2026."
                source="core/agent/output.py (sanitize_reply)"
              />
            </Note>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Halves />
          </div>
        </div>
      </Chapter>

      {/* 2. Talk to the house */}
      <Chapter id="ch-talk" className="bg-plate">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="order-2 grid grid-cols-2 items-start gap-5 sm:gap-8 lg:order-1 lg:col-span-6">
            <figure>
              <Phone
                video="ziggy/video/app-chat-mobile-en"
                poster="/media/ziggy/video/app-chat-mobile-en-poster.webp"
                alt="Ziggy chat: one sentence turns off the living room and cools the bedroom, then an automation request returns a preview"
              />
              <Caption>One sentence, two rooms.</Caption>
            </figure>
            <figure className="mt-16">
              <Phone k="ziggy/app/bundle-mobile-en" alt="Ziggy automation preview: each item has an Included toggle, and nothing is created until Accept" />
              <Caption>An automation comes back as a preview.</Caption>
            </figure>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8 lg:pt-8">
            <Claim2>
              <span id="ch-talk">One sentence can move two rooms, and the model only acts on devices that exist.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              One agent gets the home&apos;s live device list every turn. Permission is decided in code below the model: some
              actions run, some ask first, some are refused. Automations are previewed and written only after a yes.
            </p>
            <Note minutes={2}>
              <Decision
                decision="One tool-calling agent, with the device directory as ground truth and permission enforced in code."
                alternatives="Earlier versions stacked rules on the model in four rounds: a regex confidence gate, a 12-word reply shape, classifier bans and a muzzled prompt."
                why="Those rules made the chat useless. A gate that runs below the model is one a hijacked prompt cannot talk past. Policy decides permission; the model decides intent."
                tradeoff="More context every turn, and a stronger model with a fallback."
                source="docs/superpowers/specs/2026-09-06-ziggy-v3-conversational-brain-design.md; core/agent/authz.py; tests/test_agent_autonomy_gate.py"
              />
              <p>
                The autonomy ladder is act, confirm, ask, deny. Shell, configuration and pairing sit at ask; the host is denied
                outright. Automations compile into the hub, so they keep running when the internet drops; only the conversation
                needs the cloud.
              </p>
            </Note>
          </div>
        </div>
      </Chapter>

      <Stage title="Talk to the house.">
        <TalkToHouse />
        <p className="t-spec mt-4 text-ink-3">
          A scripted stand-in for the model. The real agent reads any phrasing in Hebrew or English.
        </p>
      </Stage>

      {/* 3. Releases */}
      <Chapter id="ch-ship">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Claim2>
              <span id="ch-ship">A release reaches the canary home first, and a failed deploy puts itself back.</span>
            </Claim2>
          </div>
          <p className="prose-cat lg:col-span-5 lg:col-start-8 lg:pt-2">
            Each hub pulls on a timer, checks itself after the deploy and returns to the last verified commit if the check fails.
            Try both outcomes.
          </p>
        </div>
        <div className="mt-10">
          <Releases />
        </div>
        <div className="lg:w-7/12">
          <Note minutes={2}>
            <Decision
              decision="Releases reach homes only by pull, in two cohorts, with automatic rollback."
              alternatives="Push deploys from CI, or one channel for every home."
              why="CI never touches a hub, Fly or a tag. ship.sh refuses a dirty tree, a branch other than main and a HEAD that differs from origin, so a release tag always sits on a commit the canary has already run."
              tradeoff="A release can take about 2 minutes to land, and the canary home takes the risk first."
              source="scripts/linux/ziggy-update.sh, ziggy-update.timer, scripts/ship.sh"
            />
            <Decision
              decision="Marketing may claim only what a capability catalog marks live in production."
              alternatives="Feature lists written by hand."
              why="The sales playbook is gated so it cannot describe a feature that is not live."
              tradeoff="The catalog drifts, so a weekly job refreshes it from code and opens a pull request."
              source="docs/CAPABILITY_CATALOG.md, .github/workflows/catalog-auto-merge.yml"
            />
            <Challenge title="An update silently dropped part of the stack.">
              One rebuild used the development topology and cut the canary off from Home Assistant; another left Matter off for a
              month. Declared profiles are now part of every rebuild, and a stack report lets the relay see a missing service.
            </Challenge>
            <Challenge title="CI never ran at all.">
              A Python version mismatch broke the install on every branch, every run. Each suite now runs on the Python version of
              its own production image, and known failures are pinned by test id so anything new still fails the build.
            </Challenge>
          </Note>
        </div>
      </Chapter>

      {/* 4. The power cut, and the relay */}
      <Chapter id="ch-cut" className="bg-plate">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PowerCut />
          </div>
          <div className="lg:col-span-5">
            <Claim2>
              <span id="ch-cut">After a power cut made a whole home look empty, Ziggy learned to distrust the shape of the loss.</span>
            </Claim2>
            <p className="prose-cat mt-6">
              Real deletions happen one device at a time. A radio stack that has not finished loading loses all of them at once,
              so a sudden mass disappearance is held for 15 minutes instead of believed.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-rule pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="t-h2 max-w-[18ch] text-ink">Hubs report to a relay, and it repairs only what is safe to repair.</h3>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <RepairRights />
          </div>
        </div>

        <div className="lg:w-7/12">
          <Note title="Challenges solved" minutes={2}>
            <Challenge title="All devices removed, for 19 hours.">
              On 2026-08-09 a hub reconciled 42 seconds before Zigbee2MQTT had registered its devices, and the delete buttons
              really unpaired. The veto needs at least 3 devices and half the healthy ones gone at once, and a real wipe still
              converges. The relay now repairs this case unattended. Eleven regression tests pin it.
            </Challenge>
            <Challenge title="Unattended repair could do damage.">
              An environment switch turns the remediator off. Wiped automations stay an alarm, because a false positive would
              overwrite a home&apos;s real configuration.
            </Challenge>
            <Challenge title="Bathroom lights went off mid-shower.">
              A presence sensor that ORs its sources reads a closed door with a still person inside as empty. A door-aware state
              machine now latches the room as occupied when motion follows the door closing, until the door opens. If Ziggy itself
              dies, the room reads unavailable rather than frozen on occupied.
            </Challenge>
            <Challenge title="False departures.">GPS now vetoes a Wi-Fi &quot;not home&quot; during the network grace window.</Challenge>
            <p className="t-spec mt-4 text-ink-3">
              services/device_registry.py, tests/test_registry_mass_loss_guard.py, relay/app/remediator.py,
              relay/app/fleet_health.py, services/room_presence_engine.py
            </p>
          </Note>
        </div>
      </Chapter>

      {/* 5. Hebrew */}
      <Chapter id="ch-he">
        <Claim2 className="max-w-[26ch]!">
          <span id="ch-he">Hebrew is never left behind: the build fails if a single string is missing.</span>
        </Claim2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Parity />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="prose-cat">
              A missing string never crashed anything: the app just showed the raw key. A test now scans every key in the code and
              fails if Hebrew does not mirror English.
            </p>
            <div className="mt-8">
              <Speech />
            </div>
            <p className="mt-3 text-[0.95rem] leading-snug text-ink-2">Rewritten for the voice: on 22 lines it got wrong, failures fell to 5.</p>
            <Note minutes={1}>
              <p>
                A settings link and a speaker button once showed raw keys to anyone with the feature on. <code>t()</code> falls
                back to the key, so nothing threw and no test noticed.
              </p>
              <p>
                The voice work kept its negative findings: pointing whole sentences with nikud is worse than none, whole-sentence
                phonetics sound bad, and the vendor&apos;s pronunciation dictionary made things worse. Single words are fixed one by
                one, after hearing them.
              </p>
              <p className="t-spec text-ink-3">frontend/src/lib/i18n/__tests__/keys.test.js, docs/RUNBOOK_VOICE.md</p>
            </Note>
          </div>
        </div>
      </Chapter>

      {/* Release, power-cut and Hebrew evidence are chapter headlines above; keep only what adds a fact. */}
      <Evidence p={{ ...p, evidence: p.evidence.filter((e) => !/canary|Hebrew string|power cut/.test(e.claim)) }} />
    </World>
  );
}
