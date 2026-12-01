import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Claim2, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { bySlug } from "@/lib/work";
import { TalkToHouse } from "@/components/demos/ziggy/TalkToHouse";
import { Bench } from "./Bench";
import { Halves, RepairRights } from "./figures";
import { PowerCut } from "./Explorables";

const p = bySlug("ziggy");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Chapter({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`border-t border-rule py-8 md:py-24 ${className}`}>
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
      ledger={<>Live at ziggy-home.com in real homes. Pre-revenue: subscription published, billed to no one.</>}
    >
      {/* Hero: the kit on the bench */}
      <section aria-label="The kit" className="py-4 md:py-10">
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

      <Stage title="Talk to the house.">
        <TalkToHouse />
      </Stage>

      {/* 1. The matched set */}
      <Chapter id="ch-kit">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Claim2 className="max-w-[20ch]!">
              <span id="ch-kit">Paired at the bench. Either half swaps without re-pairing.</span>
            </Claim2>
            <Note>
              <Decision
                decision="Ship the dongle and the mini PC as a matched, pre-paired set."
                alternatives="The customer pairs devices at home, or sell only a hub or only devices, as competitors do."
                why="A fresh PC would not list the devices on its radio. The backup ties the halves together."
                tradeoff="Bench labour for every kit, and a replacement dongle must be the same adapter family."
                source="docs/KIT_ZIGBEE_AND_PREPAIR_MODEL.md, scripts/factory/ziggy-restore-device.sh"
              />
              <Decision
                decision="One tool-calling agent, with the device directory as ground truth and permission enforced in code."
                alternatives="Earlier versions stacked rules on the model: a regex confidence gate, a 12-word reply shape, classifier bans."
                why="Those rules made the chat useless. A gate below the model is one a hijacked prompt cannot talk past."
                tradeoff="More context every turn, and a stronger model with a fallback."
                source="core/agent/authz.py; tests/test_agent_autonomy_gate.py"
              />
              <Decision
                decision="Hide Home Assistant entirely."
                alternatives="Expose Home Assistant's vocabulary, as DIY setups do."
                why="The family never sees an entity id or the word Zigbee. An output filter enforces it, not the prompt."
                tradeoff="A translation layer to maintain. Leaks kept reappearing until November 2026."
                source="core/agent/output.py (sanitize_reply)"
              />
            </Note>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Halves />
          </div>
        </div>
      </Chapter>

      {/* 2. The power cut */}
      <Chapter id="ch-cut" className="bg-plate">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-5">
            <Claim2>
              <span id="ch-cut">A power cut faked an empty home. Now Ziggy waits.</span>
            </Claim2>
            <p className="prose-cat mt-6 hidden lg:block">A sudden mass loss is held for 15 minutes, not believed.</p>
            <Note title="Challenges solved">
              <Challenge title="All devices removed, for 19 hours.">
                On 2026-08-09 a hub reconciled 42 seconds before Zigbee2MQTT had registered its devices. The veto needs at least 3
                devices and half the healthy ones gone at once. Eleven regression tests pin it.
              </Challenge>
              <Challenge title="The relay repairs only what is safe.">
                <div className="mt-3">
                  <RepairRights />
                </div>
              </Challenge>
              <Challenge title="Bathroom lights went off mid-shower.">
                A closed door with a still person inside read as empty. A door-aware state machine now latches the room as
                occupied until the door opens.
              </Challenge>
              <p className="t-spec mt-4 text-ink-3">
                services/device_registry.py, tests/test_registry_mass_loss_guard.py, relay/app/remediator.py,
                services/room_presence_engine.py
              </p>
            </Note>
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <PowerCut />
          </div>
        </div>
      </Chapter>

      <Evidence p={p} items={p.evidence.filter((e) => /canary|Hebrew string/.test(e.claim))} />
    </World>
  );
}
