/* The director at work on one answer: the words are fixed, the plan only says how they behave. */

const PLAN: { role: string; how: string; text: string; mark?: boolean }[] = [
  { role: "lead", how: "flap", text: "Three things." },
  { role: "body", how: "write", text: "The supplier call at" },
  { role: "mark", how: "circle", text: "14:00.", mark: true },
  { role: "body", how: "write", text: "Two invoices wait for a yes." },
];
const COUNT = PLAN.reduce((n, b) => n + b.text.split(" ").length, 0);

export function Director() {
  return (
    <figure aria-label="One demo answer: the director gives each phrase a role and a behaviour; the validator confirms every word reaches the page">
      <div className="flex flex-wrap gap-x-2 gap-y-4 border border-ink bg-paper p-4 md:p-6">
        {PLAN.map((b, k) => (
          <div key={k}>
            <p className="t-label text-ink-3">
              {b.role} · {b.how}
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-1">
              {b.text.split(" ").map((w, j) => (
                <li key={j} className={`t-spec border border-ink px-1.5 py-0.5 text-ink ${b.mark ? "bg-ink text-paper" : "bg-accent"}`}>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="t-spec mt-3 text-ink-2">
        <span className="num text-ink">{COUNT}</span> of <span className="num text-ink">{COUNT}</span> words reach the page.
      </figcaption>
    </figure>
  );
}
