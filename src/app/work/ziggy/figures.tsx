/* Static figures for the Ziggy case. Facts from research/decisions-ziggy.md. */

/** D1: the matched set. What each half holds, and why either can be replaced. */
export function Halves() {
  const half = (title: string, model: string, holds: string[]) => (
    <div className="border border-ink bg-paper p-5 sm:p-6">
      <p className="font-guest text-[1.35rem] leading-tight font-medium">{title}</p>
      <p className="t-spec mt-1 text-ink-3">{model}</p>
      <ul className="mt-5 grid gap-2">
        {holds.map((h) => (
          <li key={h} className="flex items-center gap-3 border-t border-rule pt-2 text-[0.98rem] text-ink">
            <span aria-hidden className="size-2 shrink-0 bg-accent" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <figure>
      <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0">
        {half("The dongle", "Zigbee coordinator", ["The network key"])}
        <div className="flex items-center justify-center md:w-36" aria-hidden>
          <span className="hidden h-px flex-1 bg-ink md:block" />
          <span className="t-label border border-ink bg-accent px-2 py-1 text-ink">paired</span>
          <span className="hidden h-px flex-1 bg-ink md:block" />
        </div>
        {half("The mini PC", "The brain", ["The device list", "A backup of the coordinator"])}
      </div>
      <dl className="mt-6 grid gap-px border border-rule bg-rule sm:grid-cols-2">
        {[
          ["If the dongle dies", "The backup goes onto a new dongle of the same family. Nothing is re-paired."],
          ["If the PC dies", "The daily backup goes onto a new PC, and the same dongle plugs in."],
        ].map(([k, v]) => (
          <div key={k} className="bg-paper p-5">
            <dt className="t-label text-ink-3">{k}</dt>
            <dd className="mt-2 text-[0.98rem] leading-snug text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** The relay's repair rights, as written in relay/app/fleet_health.py _REMEDY. */
export function RepairRights() {
  const rows: { seen: string; does: string; who: "auto" | "person" }[] = [
    { seen: "Devices lost, or lost in bulk", does: "reconcile", who: "auto" },
    { seen: "Many devices offline", does: "recover-ha", who: "auto" },
    { seen: "Zigbee coordinator down", does: "recover-ha", who: "auto" },
    { seen: "Automations wiped", does: "raise an alarm", who: "person" },
  ];
  return (
    <figure className="border border-rule-strong bg-paper">
      <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-rule px-4 py-2.5 sm:px-5">
        <span className="t-label text-ink-3">The relay sees</span>
        <span className="t-label text-ink-3">It runs</span>
        <span className="t-label w-[5.5rem] text-ink-3">Decided by</span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.seen} className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 border-b border-rule px-4 py-3 last:border-b-0 sm:px-5">
            <span className="text-[0.98rem] text-ink">{r.seen}</span>
            <code className={`t-spec ${r.who === "auto" ? "text-ink" : "text-accent-ink"}`}>{r.does}</code>
            <span className={`t-label w-[5.5rem] ${r.who === "auto" ? "text-ink-2" : "text-accent-ink"}`}>{r.who === "auto" ? "Itself" : "A person"}</span>
          </li>
        ))}
      </ul>
      <figcaption className="t-spec border-t border-rule px-4 py-3 text-ink-3 sm:px-5">
        Idempotent verbs only · cooldown per home and verb · gives up after 3 tries · every action audited
      </figcaption>
    </figure>
  );
}

const KEYS: [string, string, string][] = [
  ["rooms.title", "Rooms", "חדרים"],
  ["rooms.add", "Add room", "הוספת חדר"],
  ["rooms.saveChanges", "Save changes", "שמירת שינויים"],
  ["common.forget", "Forget", "לשכוח"],
];

const SPEECH: { from: string; to: string; why: string }[] = [
  { from: "17:45", to: "רבע לשש", why: "said the way people say it" },
  { from: "2 דקות", to: "שתי דקות", why: "the number takes the noun's gender" },
  { from: "24°", to: "24 מעלות", why: "symbols become words" },
];

/** Key parity, set as a specimen: the same key, both languages, side by side. */
export function Parity() {
  return (
    <figure>
      <p className="t-spec border-y border-rule-strong py-3 text-[0.95rem] text-ink-2">
        <span className="text-ink">en</span> <span className="num">4,821</span> · <span className="text-ink">he</span> <span className="num">4,821</span> ·{" "}
        <span className="text-accent-ink">build fails on a mismatch</span>
      </p>
      <table className="mt-6 w-full border-collapse">
        <caption className="sr-only">Sample interface strings, one key in both languages</caption>
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="t-label py-2 text-start font-medium text-ink-3">Key</th>
            <th scope="col" className="t-label py-2 text-start font-medium text-ink-3">EN</th>
            <th scope="col" className="t-label py-2 text-end font-medium text-ink-3">HE</th>
          </tr>
        </thead>
        <tbody>
          {KEYS.map(([k, en, he]) => (
            <tr key={k} className="border-b border-rule">
              <td className="t-spec py-3 pe-3 text-ink-3">{k}</td>
              <td className="py-3 pe-3 text-[1.02rem] text-ink">{en}</td>
              <td className="py-3 text-end text-[1.08rem] text-ink">
                <span lang="he" dir="rtl">
                  {he}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** What the voice is handed is not the reply text. */
export function Speech() {
  return (
    <figure className="border border-rule-strong bg-paper">
      <p className="t-label border-b border-rule px-4 py-2.5 text-ink-3 sm:px-5">Before the voice reads it</p>
      <ul>
        {SPEECH.map((s) => (
          <li key={s.from} className="grid grid-cols-[auto_auto_auto_1fr] items-baseline gap-x-3 border-b border-rule px-4 py-3 last:border-b-0 sm:px-5">
            <span lang="he" dir="rtl" className="text-[1.15rem] whitespace-nowrap text-ink-3">
              {s.from}
            </span>
            <span aria-hidden className="text-ink-3">→</span>
            <span lang="he" dir="rtl" className="text-[1.15rem] whitespace-nowrap text-ink">
              {s.to}
            </span>
            <span className="text-end text-[0.85rem] leading-snug text-ink-2">{s.why}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
