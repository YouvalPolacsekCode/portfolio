/* The director at work on one answer: words in, plan out, every word checked. */

const ANSWER = "Three things. The supplier call at 14:00. Two invoices wait for a yes.";
const WORDS = ANSWER.split(" ");

const PLAN: [string, string, string][] = [
  ["lead", "Three things.", "flap"],
  ["body", "The supplier call at 14:00.", "write, after lead"],
  ["mark", "14:00", "circle, highlighter"],
  ["body", "Two invoices wait for a yes.", "write"],
];

function Col({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col bg-paper p-5 md:p-6">
      <p className="t-label flex items-baseline gap-2 text-ink-3">
        <span className="num text-ink">{n}</span>
        {title}
      </p>
      <div className="mt-5 flex-1">{children}</div>
    </div>
  );
}

export function Director() {
  return (
    <figure>
      <div className="grid gap-px border border-ink bg-ink md:grid-cols-[1fr_1.2fr_1fr]">
        <Col n="01" title="The brain writes">
          <p className="font-guest text-[1.5rem] leading-snug text-ink">{ANSWER}</p>
          <p className="t-spec mt-4 text-ink-3">The words are final here.</p>
        </Col>
        <Col n="02" title="The director plans">
          <ol className="t-spec grid gap-2">
            {PLAN.map(([role, text, how], k) => (
              <li key={k} className="grid grid-cols-[3rem_1fr] gap-x-3 border-t border-rule pt-2 first:border-t-0 first:pt-0">
                <span className="text-ink-3">{role}</span>
                <span>
                  <span className="text-ink">{text}</span>
                  <span className="block text-ink-2">{how}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="t-spec mt-4 text-ink-3">How the words behave. Simplified.</p>
        </Col>
        <Col n="03" title="The validator checks">
          <ul className="flex flex-wrap gap-1.5" aria-label="Every word of the answer, checked">
            {WORDS.map((w, k) => (
              <li key={k} className="t-spec border border-ink bg-accent px-1.5 py-0.5 text-ink">
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[1.05rem] text-ink">
            <span className="num">{WORDS.length}</span> of <span className="num">{WORDS.length}</span> words reach the page.
          </p>
        </Col>
      </div>
      <figcaption className="t-spec mt-3 text-ink-3">Fig. 1 · One demo answer through the pipeline. A plan that loses a word is repaired or refused.</figcaption>
    </figure>
  );
}
