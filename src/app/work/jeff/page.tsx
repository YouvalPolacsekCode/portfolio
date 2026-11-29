import type { Metadata } from "next";
import { CaseRoot, CaseHeader, Chapter, DemoStage, Proof } from "@/components/case/Case";
import { Wrap, Caption } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Phone, Screen, Shot } from "@/components/media/Media";
import { GateDemo } from "@/components/demos/jeff/GateDemo";
import { bySlug } from "@/lib/work";
import { Architecture, CropScreen, TierStrip, Trifecta } from "./figures";

const p = bySlug("jeff");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

function Hero() {
  // Two phones on the product's plate: the held draft, and the same card inline in chat.
  return (
    <div className="relative grid aspect-[16/11] grid-cols-2 items-start gap-[6%] overflow-hidden bg-accent-wash px-[12%] pt-[7%]">
      <Phone
        k="jeff/web-mobile-approval-sheet"
        alt="A drafted email to a supplier, held as a card with Approve, Reject, Hold 24h and Always"
        sizes="(min-width:1024px) 22vw, 42vw"
        className="max-w-none"
      />
      <Phone
        k="jeff/web-mobile-chat-inline-approvals"
        alt="Chat with two drafted actions inline, each waiting for Approve or Cancel"
        sizes="(min-width:1024px) 22vw, 42vw"
        className="mt-[14%] max-w-none"
      />
    </div>
  );
}

export default function Page() {
  return (
    <CaseRoot p={p}>
      <CaseHeader p={p} media={<Hero />} />

      <Chapter title="Every message it reads was written by someone else." aside={<Reveal><Trifecta /></Reveal>}>
        <p>
          A useful assistant needs real credentials: Gmail, the calendar, WhatsApp, Notion, GitHub, the bank feed. The moment it has them,
          it can also email colleagues, message family and post in public.
        </p>
        <p>
          In most agents the only thing between <em>can read</em> and <em>can send</em> is a paragraph in the system prompt. That paragraph
          sits next to every email and web page the agent reads, so anyone who can get text in front of it can argue with it.
        </p>
        <p>
          <strong>Jeff takes the other position.</strong> Outward actions are typed, tiered and stopped in a function wrapper the model never
          sees. The prompt can be talked out of a rule. The wrapper cannot.
        </p>
      </Chapter>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="tiers-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="tiers-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              The rule is a field on the tool, not a sentence in the prompt.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                Every one of Jeff&apos;s 84 tools is registered with a tier. The wrapper reads it before the callable is reached. Reads and
                internal writes run. The nine tools that can reach a person draft a card and stop.
              </p>
              <p>
                Approve is an authenticated POST, never a link with a token in it, and nothing side-effecting hangs off a GET. Each card carries
                a machine-readable action (tool and arguments), so one tap runs exactly what was shown, with a short window to undo.
              </p>
            </div>
          </Reveal>
          <div className="mt-14">
            <TierStrip />
          </div>
        </Wrap>
      </section>

      <DemoStage
        title="Try to make Jeff send an email."
        intro={
          <>
            Pick a request and watch the tool trace. Reads run, the send stops on a card. Tap <strong className="text-ink">Always</strong>, ask
            again, and it runs without asking, for that one recipient only. Then try the email with an instruction hidden in it.
          </>
        }
      >
        <GateDemo />
        <p className="t-spec mt-4 max-w-[80ch] text-ink-3">
          A scripted replay. The model&apos;s words are pre-written; the gate decisions are computed live from rules ported from Jeff&apos;s
          tool registry, policies and egress checks.
        </p>
      </DemoStage>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="room-h">
        <Wrap>
          <Reveal className="max-w-[60ch]">
            <h2 id="room-h" className="t-h2">
              The Room: one queue for everything that waits on you.
            </h2>
            <p className="prose-cat mt-6">
              Drafted means Jeff wrote it and nothing happens until you approve. Flagged means he noticed something. Cards that lapse
              unanswered are recorded as lapsed, not as a no. The same cards show up inline in chat, where you asked.
            </p>
          </Reveal>
          <div className="mt-12 grid items-end gap-6 lg:grid-cols-12">
            <figure className="lg:col-span-8">
              <CropScreen
                k="jeff/web-desktop-today"
                alt="The Today page: Needs you with drafted and flagged cards, Coming up, and the brief by area of life"
                sizes="(min-width:1024px) 60vw, 100vw"
              />
              <Caption>Today: what needs you, what is coming up, and the brief by area of life.</Caption>
            </figure>
            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <Phone k="jeff/web-mobile-today" alt="Today on a phone" sizes="(min-width:1024px) 15vw, 45vw" />
              <Phone k="jeff/web-mobile-chat-inline-approvals" alt="A chat answer with two drafted cards inline, each with Approve and Cancel" sizes="(min-width:1024px) 15vw, 45vw" />
            </div>
          </div>
        </Wrap>
      </section>

      <Chapter
        title="Three checks on the way out."
        aside={
          <Reveal>
            <ol className="grid gap-px border border-rule bg-rule">
              {[
                [
                  "Egress reads the output, not the input.",
                  "Canary strings are planted in the vault and have one reason to appear in an outgoing message: something was lifted. Canaries and credential shapes refuse every time, at two seams: the gate, and again when an approved card runs.",
                ],
                [
                  "Grounding checks names and amounts.",
                  "A deterministic pass confirms the people and figures on a card appear in the source. It matches Hebrew to English by consonant skeleton. It exists because an audit found roughly one triage card in five was false or invented.",
                ],
                [
                  "Always means one tool, one target.",
                  "Yes to replying to this supplier never becomes yes to any email. Those runs file a receipt under Done without asking, and any rule can be revoked.",
                ],
              ].map(([h, b], i) => (
                <li key={h} className="grid gap-2 bg-paper p-5 sm:grid-cols-[2.5rem_1fr] md:p-6">
                  <span className="num text-[1.4rem] leading-none text-ink-3">{i + 1}</span>
                  <div>
                    <p className="t-h3">{h}</p>
                    <p className="mt-2 text-ink-2">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        }
      >
        <p>
          A tap does not help when the thing being sent looks fine. So the approval card is one layer, not the defence.
        </p>
        <p>
          Inbound email and web pages arrive wrapped in an <code className="t-spec text-ink">&lt;untrusted&gt;</code> fence and are read as
          data. When a check cannot run, the gate fails closed and says so. Approve claims the card before acting, so a double tap cannot
          send twice.
        </p>
      </Chapter>

      <section className="border-t border-rule bg-plate py-16 md:py-24" aria-labelledby="arch-h">
        <Wrap>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <h2 id="arch-h" className="t-h2 max-w-[18ch] lg:col-span-5">
              A memory you can read, diff and revert.
            </h2>
            <div className="prose-cat lg:col-span-6 lg:col-start-7">
              <p>
                The brain is a private git repo of markdown notes: people, projects, home, finance, meetings, decisions. Every run pulls, works
                and commits. The local commit is the durable event, so a GitHub outage never blocks a run, and conflicts are flagged, never
                overwritten.
              </p>
              <p>
                The home box is never dialled into. It sits on the tailnet and pulls its browser and code jobs over HTTP.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 border border-rule bg-paper p-4 md:p-8">
            <Architecture />
          </div>
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              [
                "Triage on the small model, after a replay.",
                "Haiku 5.5 took over triage after an A/B replay of rated intake cases: 8 of 8 against the previous model's 6 of 8, at about a tenth of the price per token. Triage had been about 45% of the bill.",
              ],
              [
                "Six free checks before any model call.",
                "The every-minute triage loop checks six cheap sources and skips the model entirely when all are empty.",
              ],
              [
                "Silence is treated as a failure.",
                "Heartbeats, a dead-man switch, a 04:00 push canary and a spend governor. A run that errors advances nothing, and three in a row file a card.",
              ],
            ].map(([h, b]) => (
              <div key={h} className="border-t border-rule-strong pt-4">
                <dt className="font-[560]">{h}</dt>
                <dd className="mt-2 text-ink-2">{b}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section className="border-t border-rule bg-night py-16 text-night-ink md:py-24" aria-labelledby="kinetic-h">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 id="kinetic-h" className="t-display max-w-[11ch]">
                Kinetic: answers as moving type.
              </h2>
              <div className="mt-6 max-w-[46ch] space-y-4 text-[1.0625rem] leading-relaxed text-night-ink/75">
                <p>
                  Chat bubbles make every answer look the same. Kinetic gives each reply a typographic plan: a director, a language model or a
                  heuristic, picks a signature (split-flap board, comic burst, ransom note, mono typewriter) and draws a circle or underline
                  under the phrase that matters.
                </p>
                <p>
                  Moods re-colour the stage: a warning turns it yellow. Word timing follows the voice, and Hebrew and English are set as
                  equals, right to left where it should be. It began inside Jeff and became its own app in a three-day, 33-commit burst.
                </p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.05}>
              <Screen video="jeff/kinetic-desktop-replay" alt="Kinetic typesetting two answers: a comic burst reading Three things, then a ransom-note Drafted and held" />
            </Reveal>
          </div>

          <ul className="scroll-x mt-12 flex snap-x gap-4 pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible" aria-label="Kinetic signatures">
            {[
              { k: "jeff/kinetic-mobile-three-things", alt: "Three things, circled by hand, then the dentist at 16:00 moved to Thursday", cap: "Hand-drawn circle" },
              { k: "jeff/kinetic-mobile-ransom-settled", alt: "Ransom-note letters: Better than last.", cap: "Ransom note" },
              { k: "jeff/kinetic-mobile-hebrew-mono", alt: "Hebrew mono typewriter, right to left, about two open bills", cap: "Mono, Hebrew" },
              { k: "jeff/kinetic-mobile-drafted-and-held", alt: "Drafted and held. Nothing goes out until you tap approve.", cap: "Warn mood" },
            ].map((s) => (
              <li key={s.k} className="w-[62vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <Phone k={s.k} alt={s.alt} sizes="(min-width:1024px) 16vw, 62vw" />
                <p className="t-spec mt-3 text-night-ink/60">{s.cap}</p>
              </li>
            ))}
            <li className="w-[62vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none">
              <Phone video="jeff/kinetic-mobile-replay" alt="Kinetic on a phone: a warning in yellow, then a calm Hebrew answer" />
              <p className="t-spec mt-3 text-night-ink/60">Warn, then calm</p>
            </li>
          </ul>

          <div className="mt-12 grid gap-px bg-night-ink/15 md:grid-cols-2">
            <figure className="bg-night">
              <Shot k="jeff/kinetic-desktop-splitflap" alt="A split-flap board with Three things circled and a line resolving below it" sizes="(min-width:768px) 45vw, 100vw" className="aspect-[16/10]" />
            </figure>
            <figure className="bg-night">
              <Shot k="jeff/kinetic-desktop-hebrew-comic" alt="A Hebrew answer in the comic-burst signature, set right to left" sizes="(min-width:768px) 45vw, 100vw" className="aspect-[16/10]" />
            </figure>
          </div>
        </Wrap>
      </section>

      <section className="border-t border-rule py-16 md:py-24" aria-labelledby="parch-h">
        <Wrap className="grid items-start gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <Screen k="jeff/parchment-desktop-gym-refund" alt="Parchment: a handwritten answer about a double gym charge, with a sketched envelope and a drafted refund email" sizes="(min-width:1024px) 55vw, 100vw" />
          </figure>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <h2 id="parch-h" className="t-h2 max-w-[16ch]">
              Parchment: the same answers, by hand.
            </h2>
            <p className="prose-cat mt-6">
              A second surface writes replies on a canvas with a pen engine: handwriting strokes, sketched icons, a moving camera and a Hebrew
              print hand. It sits behind its own route as an experiment in how an assistant could feel less like a terminal.
            </p>
            <Phone k="jeff/parchment-mobile-kitchen-light" alt="Parchment on a phone: a sketched motion sensor and a handwritten answer about a kitchen light" className="mt-8 ms-0 max-w-[170px]!" sizes="170px" />
          </Reveal>
        </Wrap>
      </section>

      <section className="border-t border-rule py-12" aria-label="Status">
        <Wrap className="grid gap-4 md:grid-cols-12">
          <p className="t-h3 md:col-span-4">Status</p>
          <p className="max-w-[64ch] text-ink-2 md:col-span-8">
            A personal project, built since July 2026 and in daily use by its one owner. It runs on Fly.io with a box at home. There are no other
            users and no client. Productization and Jeff-to-Jeff exchange are in progress, not shipped.
          </p>
        </Wrap>
      </section>

      <Proof
        p={p}
        note="Counts from the repositories: pytest --collect-only, the tool registry's tiers, the scheduler's job list, and git rev-list on the backend and web app (639 + 317)."
      />
    </CaseRoot>
  );
}
