import { CORAL } from "@/components/demos/keel/tokens";

/** Static figures for the Keel case. Tool names are the product's own (src/server/ai/tools.ts). */

const BANNED = "order|trade|buy|sell|transfer|withdraw|deposit|execute|submit|cancel";

/** Chapter 1: the registry, counted. */
export function Registry({ className = "" }: { className?: string }) {
  const cells: [string, string, string?][] = [
    ["22", "Read tools"],
    ["5", "Writes, each an approval card", "accent"],
    ["0", "Can trade", "coral"],
  ];
  return (
    <figure className={`border border-rule-strong ${className}`}>
      <p className="t-label border-b border-rule px-4 py-2.5 text-ink-2">tools.ts · the assistant&apos;s registry</p>
      <dl className="grid grid-cols-3">
        {cells.map(([n, k, tone]) => (
          <div key={k} className="flex flex-col border-rule p-3 md:p-5 [&+&]:border-s">
            <dt className="t-label order-2 mt-2 text-ink-2">{k}</dt>
            <dd
              className={`font-guest order-1 text-[clamp(2.2rem,4vw,3.2rem)] leading-none ${tone === "accent" ? "text-accent" : "text-ink"}`}
              style={tone === "coral" ? { color: CORAL } : undefined}
            >
              {n}
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-dashed px-4 py-3 font-mono text-[0.78rem]" style={{ borderColor: CORAL }}>
        <p className="break-all text-ink-2">
          test: no tool name matches <span className="text-ink">/{BANNED}/</span>
        </p>
      </div>
    </figure>
  );
}

/** Chapter 2: home to server, one direction only. */
export function Connector({ className = "" }: { className?: string }) {
  return (
    <figure className={`grid border border-rule-strong md:grid-cols-[1fr_auto_1.3fr_auto_1fr] ${className}`}>
      <div className="p-3 md:p-5">
        <p className="t-label text-ink-3">Home machine</p>
        <p className="font-guest mt-1.5 text-[1.05rem] text-ink">Password in the OS keyring</p>
      </div>
      <Arrow />
      <div className="border-y border-rule p-4 md:border-y-0 md:p-5">
        <p className="t-label text-ink-3">Signed push</p>
        <p className="mt-1.5 font-mono text-[0.8rem] leading-relaxed break-all text-ink">HMAC-SHA256(ts.nonce.METHOD.path.sha256(body))</p>
      </div>
      <Arrow />
      <div className="p-3 md:p-5">
        <p className="t-label text-ink-3">Keel server</p>
        <p className="font-guest mt-1.5 text-[1.05rem] text-ink">Never connects in</p>
      </div>
    </figure>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="hidden items-center px-1 text-ink-3 md:flex">
      <svg width="28" height="10" viewBox="0 0 28 10">
        <path d="M0 5h25M21 1l4 4-4 4" fill="none" stroke="currentColor" />
      </svg>
    </div>
  );
}
