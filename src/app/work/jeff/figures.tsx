import {
  ArrowDown,
  ArrowRight,
  Bell,
  Browser,
  CalendarBlank,
  ChatCircle,
  Envelope,
  Eye,
  GitPullRequest,
  InstagramLogo,
  MessengerLogo,
  Microphone,
  Receipt,
  Target,
  Toolbox,
  WhatsappLogo,
  Waveform,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

const IN: [Icon, string][] = [
  [Envelope, "Gmail"],
  [WhatsappLogo, "WhatsApp"],
  [MessengerLogo, "Messenger"],
  [InstagramLogo, "Instagram"],
  [Waveform, "Meeting transcripts"],
  [CalendarBlank, "Calendar"],
  [Receipt, "Money alerts"],
];

const OUT: [Icon, string][] = [
  [Bell, "Briefs at 08:00, 13:00, 18:00"],
  [ChatCircle, "Triage cards and drafted replies"],
  [Browser, "Browser errands"],
  [GitPullRequest, "Code fixes as pull requests"],
  [Microphone, "Voice and push"],
];

const NOTES = ["people/", "projects/", "home/", "finance/", "meetings/", "decisions/"];

function Col({ title, rows }: { title: string; rows: [Icon, string][] }) {
  return (
    <div>
      <p className="t-spec text-ink-3">{title}</p>
      <ul className="mt-3 grid gap-px border border-rule bg-rule">
        {rows.map(([I, t]) => (
          <li key={t} className="flex items-center gap-3 bg-paper px-4 py-2.5">
            <I size={18} aria-hidden className="shrink-0 text-ink-2" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Channels in, one memory, actions out. */
export function Flow() {
  const arrow = "flex items-center justify-center text-ink-3";
  return (
    <figure className="grid items-center gap-4 lg:grid-cols-[1fr_2.5rem_1.1fr_2.5rem_1fr]">
      <Col title="Reads" rows={IN} />
      <span className={arrow} aria-hidden>
        <ArrowRight size={22} className="hidden lg:block" />
        <ArrowDown size={22} className="lg:hidden" />
      </span>
      <div className="border border-accent bg-accent-wash p-6 md:p-8">
        <p className="t-h3">The brain</p>
        <p className="mt-2 text-ink-2">A private git repo of markdown notes. Every run pulls, works and commits.</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {NOTES.map((n) => (
            <li key={n} className="t-spec border border-rule-strong bg-paper px-2 py-0.5 text-ink">
              {n}
            </li>
          ))}
        </ul>
      </div>
      <span className={arrow} aria-hidden>
        <ArrowRight size={22} className="hidden lg:block" />
        <ArrowDown size={22} className="lg:hidden" />
      </span>
      <Col title="Does" rows={OUT} />
      <figcaption className="sr-only">
        Jeff reads mail, messages, meeting transcripts, the calendar and money alerts into one memory, then briefs, drafts, runs errands and
        opens pull requests from it.
      </figcaption>
    </figure>
  );
}

const CAPS: [Icon, string, string][] = [
  [Browser, "Browser errands", "A worker on a home box drives a real browser, screenshots every step and pauses for a code or a login."],
  [GitPullRequest, "Code jobs", "\"Fix the CI\" in chat: the box runs Claude Code in a clone, pushes a branch, opens a PR and reports back."],
  [Target, "Missions", "One goal that spans channels until it is done: wait for the shop, then arrange the return."],
  [Eye, "Watches and lookups", "Trains, flights, shipments and restaurant tables, looked up live or watched until they change."],
  [Toolbox, "48 skills", "Bundled know-how, from VAT and pensions to government forms, run in an isolated sandbox."],
  [Microphone, "Voice", "Talk to it, hear it answer, in Hebrew or English."],
];

export function Capabilities() {
  return (
    <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
      {CAPS.map(([I, h, b]) => (
        <li key={h} className="bg-paper p-6 md:p-8">
          <I size={26} aria-hidden className="text-accent-ink" />
          <p className="t-h3 mt-5">{h}</p>
          <p className="mt-2 text-ink-2">{b}</p>
        </li>
      ))}
    </ul>
  );
}

/** All 84 registered tools; the 9 that can reach a person in the accent. Counts from tools.tiers(). */
export function ToolStrip() {
  return (
    <figure className="mt-10">
      <div className="grid grid-cols-[repeat(21,minmax(0,1fr))] gap-[3px]" aria-hidden>
        {Array.from({ length: 84 }, (_, i) => (
          <span key={i} className={`aspect-square ${i >= 75 ? "bg-accent" : "border border-rule-strong"}`} />
        ))}
      </div>
      <figcaption className="t-spec mt-3 text-ink-3">84 tools. 75 run, 9 wait for Approve.</figcaption>
    </figure>
  );
}
