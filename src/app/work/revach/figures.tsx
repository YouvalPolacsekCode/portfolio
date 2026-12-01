import { AMBER } from "@/components/demos/revach/tokens";

/**
 * Static figures for the Revach case. Every figure is the seeded demo
 * household (Avi and Noa are invented), the same numbers the screenshots and
 * the demos show.
 */

/** The night-shift field: a quiet facade, a few lamps still on. Decorative. */
export function NightWindows() {
  const cols = 16;
  const rows = 7;
  const lit = new Set([3, 9, 18, 22, 27, 36, 41, 50, 61, 66, 75, 83, 90, 101, 107]);
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute end-0 top-0 hidden h-[340px] w-[560px] md:block"
      viewBox="0 0 560 340"
      style={{
        maskImage: "linear-gradient(to left, black 10%, transparent 80%), linear-gradient(to bottom, black 20%, transparent 90%)",
        maskComposite: "intersect",
      }}
    >
      {Array.from({ length: cols * rows }, (_, k) => {
        const c = k % cols;
        const r = Math.floor(k / cols);
        const on = lit.has(k);
        return (
          <rect
            key={k}
            x={20 + c * 34}
            y={24 + r * 44}
            width={14}
            height={22}
            fill={on ? AMBER : "none"}
            fillOpacity={on ? 0.22 : 0}
            stroke="var(--rule)"
            strokeOpacity={0.7}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}

const g = "font-guest leading-none text-ink";

/** Chapter 1: how ₪35,620 in the bank becomes ₪1,959 safe to spend. */
export function Ledger({ className = "" }: { className?: string }) {
  const rows = [
    {
      acct: "Avi's checking",
      low: "₪11,240",
      when: "today",
      buffer: "₪2,000",
      room: "₪9,240",
      counts: "₪1,512",
      note: "capped by Avi's budget left",
    },
    {
      acct: "Joint checking",
      low: "₪10,447",
      when: "12 Jan",
      buffer: "₪10,000",
      room: "₪447",
      counts: "₪447",
      note: "the tight one",
    },
  ];
  return (
    <figure className={className}>
      <div className="flex items-baseline justify-between gap-6 border-b border-rule-strong pb-3">
        <span className="t-label text-ink-3">In the bank, two accounts</span>
        <span className={`${g} text-[1.6rem] text-ink-2`}>₪35,620</span>
      </div>
      <div className="scroll-x">
        <table className="w-full min-w-[520px] text-start">
          <thead>
            <tr className="t-label text-ink-3">
              <th className="py-3 pe-4 text-start font-[500]">Account</th>
              <th className="py-3 pe-4 text-end font-[500]">Lowest point ahead</th>
              <th className="py-3 pe-4 text-end font-[500]">Buffer</th>
              <th className="py-3 pe-4 text-end font-[500]">Room</th>
              <th className="py-3 text-end font-[500]">Counts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.acct} className="border-t border-rule align-baseline">
                <td className="py-4 pe-4">
                  {r.acct}
                  <span className="t-spec block text-ink-3">{r.note}</span>
                </td>
                <td className="py-4 pe-4 text-end">
                  <span className={`${g} text-[1.25rem]`}>{r.low}</span>
                  <span className="t-spec block text-ink-3">{r.when}</span>
                </td>
                <td className={`py-4 pe-4 text-end ${g} text-[1.25rem] text-ink-2`}>{r.buffer}</td>
                <td className={`py-4 pe-4 text-end ${g} text-[1.25rem] text-ink-2`}>{r.room}</td>
                <td className={`py-4 text-end ${g} text-[1.25rem]`}>{r.counts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-baseline justify-between gap-6 border-t-2 border-double border-rule-strong pt-4">
        <span className="t-label text-ink">Safe to spend, until 1 Dec</span>
        <span className={`${g} text-[clamp(2.6rem,4.6vw,3.8rem)] text-accent`}>₪1,959</span>
      </div>
      <figcaption className="t-spec mt-4 max-w-[62ch] text-ink-3">
        Noa&apos;s top-up to the joint account is due, but it isn&apos;t counted until it lands. Synthetic demo household.
      </figcaption>
    </figure>
  );
}

/** Chapter 2: the same rows, read as spending and as cash. */
export function TwoLedgers({ className = "" }: { className?: string }) {
  const rows: {
    what: string;
    feed: string;
    spend: string;
    cash: string;
    note?: string;
  }[] = [
    {
      what: "Groceries on the shared card",
      feed: "Card feed · 20 Nov",
      spend: "₪480",
      cash: "",
      note: "spent today, paid later",
    },
    {
      what: "The shared card settles",
      feed: "Bank feed · 10 Dec",
      spend: "",
      cash: "−₪3,258",
      note: "already counted as spending",
    },
    {
      what: "Avi tops up the joint account",
      feed: "Bank feed · 2 Dec",
      spend: "",
      cash: "₪0",
      note: "−₪9,800 and +₪9,800: nets to zero",
    },
    {
      what: "A ₪6,000 sofa in 12 payments",
      feed: "Card feed · today",
      spend: "₪6,000",
      cash: "−₪500 × 12",
      note: "counted once, paid monthly",
    },
  ];
  const dash = <span className="text-ink-3">·</span>;
  return (
    <figure className={className}>
      <div className="scroll-x border-y border-rule-strong">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="t-label text-ink-3">
              <th className="py-3 pe-6 text-start font-[500]">What the feeds report</th>
              <th className="border-s border-rule px-6 py-3 text-end font-[500]">Spending ledger</th>
              <th className="border-s border-rule ps-6 py-3 text-end font-[500]">Cash-flow ledger</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.what} className="border-t border-rule align-baseline">
                <td className="py-4 pe-6">
                  <span className="text-[1.02rem] text-ink">{r.what}</span>
                  <span className="t-spec block text-ink-3">
                    {r.feed}
                    {r.note ? `. ${r.note[0].toUpperCase()}${r.note.slice(1)}.` : ""}
                  </span>
                </td>
                <td className={`border-s border-rule px-6 py-4 text-end ${g} text-[1.35rem]`}>{r.spend || dash}</td>
                <td className={`border-s border-rule ps-6 py-4 text-end ${g} text-[1.35rem] text-ink-2`}>{r.cash || dash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="t-spec mt-3 text-ink-3">
        Fictional rows. The rules are Revach&apos;s; the household is the demo&apos;s.
      </figcaption>
    </figure>
  );
}

const STEPS = [
  "Your own decisions",
  "Provider duplicates",
  "One purchase, two feeds",
  "Card settlements",
  "Transfers",
  "Refunds",
  "Recurring payments",
  "Income",
  "Expenses",
];

/** The fixed classification order. */
export function Pipeline({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <p className="t-label text-ink-3">Every row is classified in this order, every time</p>
      <ol className="mt-4 grid grid-cols-1 border-t border-rule sm:grid-cols-3 lg:grid-cols-9">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className="flex items-baseline gap-3 border-b border-rule py-3 pe-3 lg:flex-col lg:gap-1.5 lg:border-b-0 lg:border-s lg:ps-3 lg:first:border-s-0 lg:first:ps-0"
          >
            <span className="font-guest text-[1.1rem] leading-none" style={{ color: i === 0 ? AMBER : undefined }}>
              {i + 1}
            </span>
            <span className="text-[0.92rem] leading-snug text-ink-2">{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Chapter 4: what the advisor can reach. */
export function Manifest({ className = "" }: { className?: string }) {
  const read = ["evaluatePurchase", "getAvailableToSpend", "getCashFlowForecast", "getNoMoneyMonthState", "simulateScenario"];
  return (
    <figure className={`border border-rule-strong ${className}`}>
      <div className="grid sm:grid-cols-3">
        <div className="border-b border-rule p-5 sm:border-e sm:border-b-0">
          <p className="font-guest text-[3rem] leading-none text-ink">14</p>
          <p className="t-label mt-3 text-ink-2">Read tools</p>
          <ul className="t-spec mt-3 text-ink-3">
            {read.map((r) => (
              <li key={r}>{r}</li>
            ))}
            <li>and nine more</li>
          </ul>
        </div>
        <div className="border-b border-rule p-5 sm:border-e sm:border-b-0">
          <p className="font-guest text-[3rem] leading-none" style={{ color: AMBER }}>
            3
          </p>
          <p className="t-label mt-3 text-ink-2">Propose tools</p>
          <p className="mt-3 text-[0.92rem] leading-snug text-ink-3">
            Each creates a pending change that a person confirms.
          </p>
        </div>
        <div className="p-5">
          <p className="font-guest text-[3rem] leading-none text-ink-3">0</p>
          <p className="t-label mt-3 text-ink-2">Ways to move money</p>
          <p className="mt-3 text-[0.92rem] leading-snug text-ink-3">
            Listed reads and one refresh. A payment has no code path.
          </p>
        </div>
      </div>
      <figcaption className="t-spec border-t border-rule px-5 py-3 text-ink-3">
        Bank text reaches the model tagged as untrusted data, never as instructions.
      </figcaption>
    </figure>
  );
}
