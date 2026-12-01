import type { ReactNode } from "react";

export function Fig({
  n,
  children,
  className = "",
}: {
  n: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`t-label flex flex-wrap items-baseline gap-x-3 gap-y-1 text-ink-3 ${className}`}
    >
      <span className="text-accent-ink">Fig. {n}</span>
      {children}
    </p>
  );
}

function Box({
  title,
  sub,
  strong,
  className = "",
}: {
  title: string;
  sub?: string;
  strong?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`border px-3 py-2.5 ${strong ? "border-ink bg-paper" : "border-rule-strong bg-paper"} ${className}`}
    >
      <p className="font-guest text-[0.85rem] text-ink">{title}</p>
      {sub && <p className="t-spec mt-0.5 text-[0.75rem] text-ink-3">{sub}</p>}
    </div>
  );
}

function Wire({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 py-1.5 ps-4" aria-hidden>
      <span className="h-6 w-px bg-ink" />
      {label && (
        <span className="t-spec text-[0.75rem] text-ink-3">{label}</span>
      )}
    </div>
  );
}

/** Chapter 1: the session lives in tmux on the Mac; both screens are clients. */
export function Architecture() {
  return (
    <figure
      role="img"
      aria-label="The phone app connects over Tailscale to tailscale serve, which forwards to the MacTerm daemon on 127.0.0.1. The daemon runs tmux attach in a pseudo-terminal. The tmux server holds the session. The Terminal.app mirror is another tmux client of the same session."
      className="border border-rule bg-plate p-5 md:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Box title="Phone · PWA" sub="xterm.js + MacTerm keyboard" />
          <Wire label="HTTPS / WSS over WireGuard, tailnet only" />
          <Box title="tailscale serve" sub="https://<mac>.<tailnet>.ts.net" />
          <Wire label="forwards to localhost" />
          <Box
            title="MacTerm daemon"
            sub="127.0.0.1:47821 · launchd, KeepAlive"
          />
          <Wire label="node-pty per phone tab" />
          <Box title="tmux -L macterm attach -t =orbit-api" />
        </div>
        <div className="flex flex-col justify-end">
          <Box title="Terminal.app window" sub="opened from a .command file" />
          <Wire label="just another tmux client" />
          <div className="border-2 border-accent bg-paper px-3 py-3">
            <p className="font-guest text-[0.9rem] text-ink">
              tmux server · own socket, own config
            </p>
            <p className="t-spec mt-1 text-[0.75rem] text-ink-2">
              session orbit-api → zsh -l → claude, vim, git…
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}

/** Chapter 2: what a request has to pass, outside in. */
export function Layers() {
  const rows: [string, string][] = [
    [
      "Network",
      "Your own Tailscale network: WireGuard, device-authenticated.",
    ],
    [
      "Listener",
      "The daemon binds 127.0.0.1 only. tailscale serve is the one way in.",
    ],
    [
      "Pairing",
      "A code that lasts 10 minutes and works once, traded for a device token.",
    ],
    [
      "Every call",
      "A 256-bit per-device token, plus an Origin check. Sockets must authenticate within 5 s.",
    ],
    [
      "At rest",
      "SHA-256 hashes only, compared in constant time.",
    ],
    ["Revoke", "Kills that device's terminals and closes its sockets at once."],
  ];
  return (
    <ol className="border-t border-ink">
      {rows.map(([k, v], i) => (
        <li
          key={k}
          className="grid grid-cols-[2.2rem_7rem_1fr] gap-x-3 border-b border-rule py-3 sm:grid-cols-[2.5rem_9rem_1fr]"
        >
          <span className="font-guest text-accent-ink">{i + 1}</span>
          <span className="t-label pt-0.5 text-ink">{k}</span>
          <span className="text-[0.95rem] leading-snug text-ink-2">{v}</span>
        </li>
      ))}
    </ol>
  );
}

function Chain({
  items,
  end,
  bad,
}: {
  items: string[];
  end: string;
  bad?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-2">
          <span className="font-guest border border-rule-strong bg-paper px-2 py-1 text-[0.8rem] text-ink">
            {t}
          </span>
          <span aria-hidden className="text-ink-3">
            →
          </span>
        </span>
      ))}
      <span
        className={`font-guest px-2 py-1 text-[0.8rem] ${bad ? "border border-dashed border-ink text-ink" : "border-2 border-accent bg-paper text-ink"}`}
      >
        {end}
      </span>
    </div>
  );
}

/** Chapter 4: why Claude Code froze, and the fix. */
export function TccChains() {
  return (
    <figure className="grid gap-px border border-rule bg-rule">
      <div className="bg-paper p-5 md:p-6">
        <p className="t-label text-ink-3">Before · started by launchd</p>
        <div className="mt-3">
          <Chain
            items={["launchd", "node", "tmux server", "zsh", "claude"]}
            end="~/Documents: prompt never shown"
            bad
          />
        </div>
        <p className="t-spec mt-3 text-ink-3">
          Background job. The privacy prompt waits on a screen nobody sees.
        </p>
      </div>
      <div className="bg-paper p-5 md:p-6">
        <p className="t-label text-accent-ink">
          After · started through Terminal.app
        </p>
        <div className="mt-3">
          <Chain
            items={[
              "open -a Terminal",
              "_start-server.command",
              "tmux server",
              "zsh",
              "claude",
            ]}
            end="Terminal's folder grants"
          />
        </div>
        <p className="t-spec mt-3 text-ink-3">
          The window closes itself. Every pane inherits Terminal&apos;s
          permissions.
        </p>
      </div>
    </figure>
  );
}

/** Chapter 5: when the Mac can be reached, from the README's own table. */
export function Availability() {
  const rows: [string, "yes" | "no" | "some", string][] = [
    ["Screen locked", "yes", "The LaunchAgent and tmux keep running."],
    [
      "Idle, on power",
      "yes",
      "The daemon holds caffeinate against idle sleep.",
    ],
    ["Idle, on battery", "some", "Only with keep-awake set to Always."],
    ["Network switch", "yes", "The phone reconnects; tmux never noticed."],
    [
      "Daemon crash",
      "yes",
      "launchd restarts it in about 5 s.",
    ],
    ["Lid closed", "no", "Unless an external display is attached."],
    [
      "After a restart",
      "no",
      "FileVault waits for someone to log in.",
    ],
  ];
  const mark = { yes: "●", some: "◐", no: "○" } as const;
  return (
    <table className="w-full border-collapse text-start">
      <caption className="sr-only">When the Mac is reachable</caption>
      <thead>
        <tr className="t-label text-ink-3">
          <th scope="col" className="py-2 text-start font-[500]">
            Mac state
          </th>
          <th scope="col" className="py-2 text-start font-[500]">
            Reachable
          </th>
          <th
            scope="col"
            className="hidden py-2 text-start font-[500] sm:table-cell"
          >
            Why
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v, why]) => (
          <tr key={k} className="border-t border-rule align-top">
            <th
              scope="row"
              className="py-2.5 pe-4 text-start font-[500] text-ink"
            >
              {k}
              <span className="mt-0.5 block text-[0.85rem] font-normal text-ink-3 sm:hidden">
                {why}
              </span>
            </th>
            <td className="font-guest py-2.5 pe-4 whitespace-nowrap text-ink">
              <span
                aria-hidden
                className={v === "no" ? "text-ink-3" : "text-accent-ink"}
              >
                {mark[v]}
              </span>{" "}
              {v === "some" ? "partly" : v}
            </td>
            <td className="hidden py-2.5 text-[0.95rem] text-ink-2 sm:table-cell">
              {why}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
