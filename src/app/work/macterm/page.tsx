import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { Mirror } from "@/components/demos/macterm/Mirror";
import { StatusBar } from "@/components/demos/macterm/StatusBar";
import { bySlug } from "@/lib/work";
import { Layers } from "./figures";

const p = bySlug("macterm");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const WINDOWS = [
  { id: "stage", name: "stage" },
  { id: "demo", name: "demo" },
  { id: "ch-security", name: "security" },
];

function H({ id, n, children }: { id: string; n: number; children: ReactNode }) {
  return (
    <div>
      <p className="font-guest text-[0.8rem] text-accent-ink">
        {n}:{WINDOWS[n].name}
      </p>
      <h2 id={`${id}-h`} className="t-h2 mt-3 max-w-[22ch] text-ink">
        {children}
      </h2>
    </div>
  );
}

export default function Page() {
  return (
    <World p={p} ledger={<>Runs on my Mac, Android first. Tests skip Tailscale and a real phone.</>}>
      {/* HERO: device stage, split terminal. */}
      <header id="stage" className="scroll-mt-14">
        <Wrap className="pt-10 md:pt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Lockup p={p} />
              <Claim p={p} className="mt-6 md:mt-8" />
            </div>
            <dl className="font-guest hidden border-t border-ink text-[0.82rem] lg:col-span-4 lg:col-start-9 lg:block" aria-label="How it is wired">
              {(
                [
                  ["daemon", "127.0.0.1:47821"],
                  ["reach", "your tailnet only"],
                  ["sessions", "tmux -L macterm"],
                  ["clients", "phone + Mac window"],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-rule py-2">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-end text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Wrap>

        <div className="mt-8 border-y border-rule bg-plate py-6 md:mt-16 md:py-12">
          <Wrap>
            <PlateMorph p={p}>
              <figure>
                <div className="relative overflow-hidden border border-ink bg-[#0d1117]" style={{ aspectRatio: "1600 / 900" }}>
                  <Loop
                    src="macterm/macterm-sync-loop"
                    label="A desktop client and a phone attached to the same tmux session: the phone types git log, the desktop runs npm test, the phone lists src, and both screens update live"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <figcaption className="t-label mt-3 text-ink-3">One tmux session, two clients, live. Demo project.</figcaption>
              </figure>
            </PlateMorph>
          </Wrap>
        </div>
      </header>

      <Skim p={p} />

      <Stage title="Type on either screen.">
        <Mirror />
        <div className="max-w-[64ch]">
          <Note title="Daemon, tmux, keyboard" minutes={3}>
            <Decision
              decision="A custom daemon: node-pty to tmux, a PWA with xterm.js, served only over Tailscale."
              alternatives="SSH with an Android client; a hosted relay such as ngrok or sshx; tmux control mode with a custom renderer."
              why="Only this meets every requirement: no public endpoint, a true two-way Mac mirror, sessions that survive disconnects, and a real PTY for Claude Code."
              tradeoff="More code to own, and the phone needs the Tailscale app."
              source="docs/RESEARCH.md, architectures considered"
            />
            <Decision
              decision="The device typed on last decides the window size."
              alternatives="A fixed size, or always the smallest screen."
              why="Phone and Mac differ a lot in width. Whoever is typing gets a window that fits."
              tradeoff="The other screen sees tmux's dotted filler until it types again."
              source="config/tmux.conf"
            />
            <Decision
              decision="A keyboard inside the web app."
              alternatives="An Android keyboard app; the stock keyboard with workarounds."
              why="Autocorrect and smart punctuation broke commands, and Esc, Tab and Ctrl were hard to reach. Nothing to install."
              tradeoff="The app owns a whole keyboard: repeat, modifiers, voice. A compose box handles dictation and paste."
              source="public/keyboard.js, public/keymap.js"
            />
            <p>
              The hardest bug: started by launchd, tmux and every shell counted as background jobs, so Claude Code froze on a privacy prompt
              nobody could see. tmux now starts through Terminal.app and inherits its folder grants.
            </p>
          </Note>
        </div>
      </Stage>

      {/* 1 SECURITY */}
      <section id="ch-security" aria-labelledby="ch-security-h" className="scroll-mt-14 border-t border-rule py-12 md:py-28">
        <Wrap className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
            <H id="ch-security" n={2}>
              Nothing listens on the internet.
            </H>
            <Note title="Throttling, revocation, limits" minutes={1}>
              <Decision
                decision="A throttle that never locks the owner out."
                alternatives="Lock out after repeated failures, or answer every bad guess with 401."
                why="A valid token always passes. A bad guess gets 429, so the phone never mistakes throttling for revocation."
                tradeoff="Someone on the tailnet still gets 20 guesses a minute, against a 256-bit token."
                source="server/auth.js"
              />
              <p>It works while the Mac is awake: not with the lid closed, or after a restart until someone logs in.</p>
            </Note>
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <Layers />
          </div>
        </Wrap>
      </section>

      <Evidence p={p} items={[p.evidence[2], p.evidence[3]]} />
      <StatusBar windows={WINDOWS} />
    </World>
  );
}
