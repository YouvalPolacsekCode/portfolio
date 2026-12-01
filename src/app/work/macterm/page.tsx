import type { Metadata } from "next";
import type { ReactNode } from "react";
import { World, Lockup, Claim, Skim, Evidence, PlateMorph, Note, Decision, Stage } from "@/components/case/kit";
import { Wrap } from "@/components/site/Bits";
import { Loop } from "@/components/media/Loop";
import { Phone } from "@/components/media/Media";
import { Mirror } from "@/components/demos/macterm/Mirror";
import { StatusBar } from "@/components/demos/macterm/StatusBar";
import { bySlug } from "@/lib/work";
import { Architecture, Availability, Fig, Layers, TccChains } from "./figures";

const p = bySlug("macterm");
export const metadata: Metadata = { title: p.name, description: p.line, alternates: { canonical: "./" } };

const WINDOWS = [
  { id: "stage", name: "stage" },
  { id: "ch-session", name: "session" },
  { id: "ch-security", name: "security" },
  { id: "ch-keys", name: "keys" },
  { id: "ch-tcc", name: "tcc" },
  { id: "ch-limits", name: "limits" },
  { id: "demo", name: "demo" },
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

function Body({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-2">{children}</p>;
}

export default function Page() {
  return (
    <World
      p={p}
      ledger={
        <>
          Running on the owner&apos;s Mac. Verified through localhost; the Tailscale path, a physical phone and the Terminal.app window are not covered by tests.
          Android first; iOS is not addressed.
        </>
      }
    >
      {/* HERO: device stage, split terminal. */}
      <header id="stage" className="scroll-mt-14">
        <Wrap className="pt-12 md:pt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Lockup p={p} />
              <Claim p={p} className="mt-8" />
            </div>
            <dl className="font-guest border-t border-ink text-[0.82rem] lg:col-span-4 lg:col-start-9" aria-label="How it is wired">
              {(
                [
                  ["daemon", "127.0.0.1:47821"],
                  ["reach", "your tailnet only"],
                  ["sessions", "tmux -L macterm"],
                  ["clients", "phone + Mac window"],
                  ["auth", "per-device token"],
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

        <div className="mt-12 border-y border-rule bg-plate py-8 md:mt-16 md:py-12">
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
                <figcaption className="mt-4 grid gap-3 md:grid-cols-12">
                  <Fig n="1" className="md:col-span-4">
                    One tmux session, two clients, live
                  </Fig>
                  <p className="text-[0.95rem] leading-snug text-ink-2 md:col-span-8">
                    Scratch instance, demo project. The left window is MacTerm in a desktop browser, standing in for the Terminal.app mirror; the dots are
                    tmux filler.
                  </p>
                </figcaption>
              </figure>
            </PlateMorph>
          </Wrap>
        </div>
      </header>

      <div className="mt-16 md:mt-24">
        <Skim p={p} />
      </div>

      {/* 1 SESSION */}
      <section id="ch-session" aria-labelledby="ch-session-h" className="scroll-mt-14 py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H id="ch-session" n={1}>
              The session lives on the Mac. The phone is just another window onto it.
            </H>
            <Body>
              Every terminal is a real tmux session on its own socket. A phone tab is a pseudo-terminal running tmux attach; the Mac mirror is a Terminal.app
              window on the same session. Disconnects, network switches and even a daemon crash lose nothing.
            </Body>
            <Note title="Four architectures, one that met every requirement" minutes={3}>
              <Decision
                decision="A custom daemon: node-pty to tmux, a PWA with xterm.js, served only over Tailscale."
                alternatives="A. SSH, tmux and Tailscale with an Android SSH client. B. A hosted relay: a public tunnel, ngrok or sshx. D. tmux control mode with a custom renderer."
                why="Only this one meets every requirement: no public endpoint, no admin rights for the core, a true two-way Mac mirror, sessions that survive disconnects, a mobile-first UI, and a real PTY for Claude Code. A has a poor keyboard, no session UI and a mirror by hand. B makes the terminal publicly reachable and lets a third party see the traffic. D rebuilds a renderer for no gain on a phone."
                tradeoff="More code to own, and the phone needs the Tailscale app."
                source="docs/RESEARCH.md, architectures considered"
              />
              <p>
                Existing tools were reviewed first. VibeTunnel is heavy and its session model does not map onto Terminal.app. ttyd, wetty and gotty put one PTY
                on the web, with no multi-session UI or mobile keys. sshx shares through a public relay. mosh with Termux needs SSH and has no Mac mirror.
              </p>
              <Decision
                decision="The device typed on last decides the window size."
                alternatives="A fixed size, or always the smallest screen."
                why="Phone and Mac differ a lot in width. Whoever is typing gets a window that fits (window-size latest, aggressive-resize)."
                tradeoff="The other screen sees part of the window, or tmux's dotted filler, until it types again. The hero recording shows it."
                source="config/tmux.conf"
              />
              <Decision
                decision="Its own tmux socket and config."
                alternatives="Share the user's own tmux."
                why="It never touches a personal tmux setup. The prefix is Ctrl-] so it does not clash with Ctrl-B in shells, vim or Claude Code; history keeps 50,000 lines."
                tradeoff="A second tmux server on the Mac, reached only through MacTerm or its CLI."
                source="config/tmux.conf · server/tmux.js"
              />
            </Note>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Architecture />
            <Fig n="2" className="mt-4">
              Two clients, one tmux server
            </Fig>
          </div>
        </Wrap>
      </section>

      {/* 2 SECURITY */}
      <section id="ch-security" aria-labelledby="ch-security-h" className="scroll-mt-14 border-t border-rule bg-plate py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
            <H id="ch-security" n={2}>
              Nothing listens on the internet. A phone gets in only with a token the Mac handed it.
            </H>
            <Body>
              The daemon binds to localhost and is published only to your own Tailscale devices. From there, a request has to pass every layer in the
              figure.
            </Body>
            <Note title="Throttling, revocation, headers" minutes={2}>
              <Decision
                decision="A throttle that never locks the owner out."
                alternatives="Lock out after repeated failures, or answer every bad guess with 401."
                why="A valid token always passes. A throttled bad guess gets 429, not 401, so the phone never mistakes throttling for revocation and unpairs itself."
                tradeoff="Someone already on the tailnet still gets 20 guesses a minute, against a 256-bit token."
                source="server/auth.js · end-to-end test: a 30-request bad-token flood gets 429 while the valid token works"
              />
              <Decision
                decision="Revocation takes effect at once."
                alternatives="Let tokens expire, or check only new connections."
                why="Revoking kills that device's terminals, drops further input and closes its sockets. A 20 s heartbeat re-checks devices, which also covers revoke from the CLI."
                tradeoff="Every live connection carries a heartbeat."
                source="server/ · end-to-end test: its tmux client is gone within 3 s"
              />
              <p>
                Also: a strict content security policy with no framing, nosniff and no-referrer, a 64 KB body cap, validated session names, clamped terminal
                sizes, and an optional pin to a named Tailscale identity.
              </p>
            </Note>
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <Layers />
            <Fig n="3" className="mt-4">
              What a request has to pass, outside in
            </Fig>
          </div>
        </Wrap>
      </section>

      {/* 3 KEYBOARD */}
      <section id="ch-keys" aria-labelledby="ch-keys-h" className="scroll-mt-14 border-t border-rule py-20 md:py-28">
        <Wrap className="grid items-center gap-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-8 lg:col-span-6">
            <Phone k="macterm/macterm-m03-terminal-keyboard" alt="MacTerm on a phone: test output above the app's own keyboard with esc, control C, shift tab, a rotary dial and a microphone key" sizes="(min-width: 1024px) 20vw, 45vw" />
            <Phone k="macterm/macterm-m01-home" alt="MacTerm's home screen: open terminals and project bookmarks, each with a one-tap Claude button" sizes="(min-width: 1024px) 20vw, 45vw" className="mt-16" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <H id="ch-keys" n={3}>
              The app draws its own keyboard, because the phone&apos;s mangles terminal input.
            </H>
            <Body>
              Autocorrect, auto-caps and smart punctuation kept breaking commands, and Esc, Tab, Ctrl and the arrows were hard to reach. MacTerm draws its
              own: esc, ^C and shift-tab up front, a rotary dial for the arrows, locking modifiers, and voice input that corrects itself in place.
            </Body>
            <Fig n="4" className="mt-6">
              Phone captures · scratch instance, demo project
            </Fig>
            <Note title="Three keyboards considered" minutes={1}>
              <Decision
                decision="A keyboard inside the web app."
                alternatives="An Android keyboard app; the stock keyboard with workarounds."
                why="Full control and nothing to install. A keyboard app means a native build and sideloading, and it cannot easily see the terminal's modes. Workarounds are fragile and still have no Esc or Ctrl."
                tradeoff="The app owns a whole keyboard: repeat, modifiers, function keys, voice. A switch goes back to the phone keyboard, and a compose box handles dictation and multi-line paste."
                source="docs/superpowers/specs/2026-11-24-custom-keyboard · public/keyboard.js, public/keymap.js"
              />
              <p>
                Bookmarks open a terminal in a project folder with one tap, and a Claude button starts Claude Code there, or continues the last chat.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 4 TCC */}
      <section id="ch-tcc" aria-labelledby="ch-tcc-h" className="scroll-mt-14 border-t border-rule bg-plate py-20 md:py-28">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <H id="ch-tcc" n={4}>
                The hardest bug was a permission prompt nobody could see.
              </H>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-8">
              <Body>
                Started by launchd, the tmux server and every shell counted as background jobs, so the first touch of a protected folder waited on a privacy
                prompt that never appeared, and Claude Code froze on startup. The fix starts tmux through Terminal.app.
              </Body>
            </div>
          </div>
          <div className="mt-12">
            <TccChains />
            <Fig n="5" className="mt-4">
              Who the Mac thinks is asking
            </Fig>
          </div>
          <div className="max-w-[64ch]">
            <Note title="What else launchd and phones got wrong" minutes={2}>
              <p>
                <strong>A bare environment.</strong> launchd starts with no LANG and a minimal PATH. The daemon rebuilds it (Homebrew paths, ~/.local/bin, UTF-8,
                256 colours) so claude and Homebrew resolve as in a local Terminal.
              </p>
              <p>
                <strong>Typing too early.</strong> Keys sent before zsh&apos;s line editor starts are dropped, so a start command waits until the cursor leaves
                column 0 and the screen holds still for about 250 ms.
              </p>
              <p>
                <strong>Half-open sockets.</strong> After a network switch a phone socket can look alive and be dead. The client pings every 8 s, reconnects
                after 20 s without an answer, checks at once when the app returns, and backs off from 500 ms by 1.7 up to 8 s.
              </p>
              <p>
                <strong>Floods of output.</strong> The PTY pauses when a socket buffers more than 2 MB and resumes under 256 KB. A test pushes 300,000 lines
                through without wedging the session.
              </p>
              <p>
                <strong>A mirror without automation rights.</strong> Opening a .command file with Terminal needs no AppleScript grant, which is why both the mirror
                and the fix use one.
              </p>
            </Note>
          </div>
        </Wrap>
      </section>

      {/* 5 LIMITS */}
      <section id="ch-limits" aria-labelledby="ch-limits-h" className="scroll-mt-14 border-t border-rule py-20 md:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H id="ch-limits" n={5}>
              It works while the Mac is awake, and says plainly when it cannot.
            </H>
            <Body>
              The limits come from macOS, not from MacTerm, and each one is stated rather than hidden.
            </Body>
            <Note title="What the tests do not cover" minutes={1}>
              <p>
                Besides the gaps in the footer, voice input is not covered either, and a plain tmux client in a PTY stands in for the Terminal.app mirror.
              </p>
            </Note>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Availability />
            <Fig n="6" className="mt-4">
              Reachability by Mac state · from the README
            </Fig>
          </div>
        </Wrap>
      </section>

      <Stage
        title="Type on either screen."
        intro="One simulated session, two clients. Type on either; both screens change in the same frame."
      >
        <Mirror />
      </Stage>

      {/* Localhost-only and the pairing token are chapter 2 and its figure; keep only evidence that adds a fact. */}
      <Evidence p={{ ...p, evidence: p.evidence.filter((e) => !/^The daemon listens|^Every call needs/.test(e.claim)) }} />
      <StatusBar windows={WINDOWS} />
    </World>
  );
}
