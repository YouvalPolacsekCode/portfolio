"use client";

import { useState } from "react";

/**
 * The real curriculum index, as published. Titles and one-line summaries are
 * verbatim from the live site so this page cannot drift from the thing it
 * describes.
 */

interface Mod {
  n: string;
  title: string;
  sub: string;
  /** the system whose bug this module came out of, where there is one */
  from?: "Ziggy" | "Jeff" | "Both";
}

const PARTS: { part: string; name: string; blurb: string; mods: Mod[] }[] = [
  {
    part: "0",
    name: "Start here",
    blurb: "What the pieces are called, before anything else.",
    mods: [
      {
        n: "00",
        title: "The trip a sentence takes",
        sub: "Read this one first, it names all the pieces",
        from: "Ziggy",
      },
    ],
  },
  {
    part: "1",
    name: "Foundations",
    blurb: "Properties any system you ship should hold.",
    mods: [
      {
        n: "01",
        title: "Trust boundaries",
        sub: "Where text you didn’t write starts making decisions",
        from: "Jeff",
      },
      {
        n: "02",
        title: "Idempotency",
        sub: "What happens when the same thing arrives twice",
        from: "Both",
      },
      {
        n: "03",
        title: "No versus don’t know",
        sub: "The most expensive collapsed distinction in software",
        from: "Ziggy",
      },
      {
        n: "04",
        title: "Silent failure",
        sub: "When the symptom is an absence",
        from: "Ziggy",
      },
      {
        n: "05",
        title: "Stated versus enforced",
        sub: "The gap between what the docs claim and what the code guarantees",
        from: "Jeff",
      },
      {
        n: "06",
        title: "Atomic writes",
        sub: "Why read-modify-write loses data",
      },
      {
        n: "07",
        title: "That versus why",
        sub: "Knowing something broke is not knowing what broke",
      },
      {
        n: "08",
        title: "Blast radius",
        sub: "What one leaked value costs you",
        from: "Jeff",
      },
    ],
  },
  {
    part: "2",
    name: "Model-driven systems",
    blurb: "What changes when a probabilistic component is in the loop.",
    mods: [
      {
        n: "09",
        title: "Evals",
        sub: "How you’d know it did the right thing rather than a plausible one",
      },
      {
        n: "10",
        title: "Context and cost",
        sub: "The prompt is a data structure with a budget",
      },
      {
        n: "11",
        title: "Tool design",
        sub: "A schema is a contract with a caller that will lie to you",
        from: "Jeff",
      },
      {
        n: "12",
        title: "Degradation",
        sub: "What still works when the thing it depends on is gone",
        from: "Ziggy",
      },
      {
        n: "13",
        title: "Timeouts and retries",
        sub: "Layered deadlines that disagree",
      },
      {
        n: "14",
        title: "Bounded before allocated",
        sub: "Checking the size after you’ve already loaded it",
      },
      {
        n: "15",
        title: "One user, silently",
        sub: "Assumptions that only surface with a second customer",
        from: "Ziggy",
      },
      {
        n: "16",
        title: "Tests that mean something",
        sub: "A large green suite is not evidence",
      },
    ],
  },
];

const FILTERS = ["All", "From Ziggy", "From Jeff"] as const;

export function ModuleIndex() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const keep = (m: Mod) => {
    if (filter === "All") return true;
    if (filter === "From Ziggy") return m.from === "Ziggy" || m.from === "Both";
    return m.from === "Jeff" || m.from === "Both";
  };

  const shown = PARTS.map((p) => ({ ...p, mods: p.mods.filter(keep) })).filter(
    (p) => p.mods.length > 0,
  );
  const count = shown.reduce((n, p) => n + p.mods.length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] transition-colors active:scale-[0.97] ${
              filter === f
                ? "bg-ink text-paper"
                : "border border-rule-strong text-muted hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="num ml-1 text-[0.75rem] text-faint">
          {count} of 17
        </span>
      </div>

      <div className="mt-9 grid gap-10">
        {shown.map((p) => (
          <section key={p.part}>
            <div className="flex items-baseline gap-3">
              <span className="num text-[0.75rem] text-accent">
                Part {p.part}
              </span>
              <h3 className="display text-[1.25rem]">{p.name}</h3>
            </div>
            <p className="mt-1 text-[0.875rem] text-muted">{p.blurb}</p>

            {/* Rules live on the items, not in the grid gap. A gap-coloured
                parent shows an empty filled cell whenever the count is odd,
                which happens on every filter, and reads as a rendering
                fault. Top border only, never top and bottom. */}
            <ul className="mt-5 grid sm:grid-cols-2">
              {p.mods.map((m) => (
                <li
                  key={m.n}
                  className="flex items-start gap-4 border-t border-rule py-4 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:pr-5 sm:[&:nth-child(even)]:pl-5"
                >
                  <span className="num pt-0.5 text-[0.75rem] text-faint">
                    {m.n}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.9375rem] font-medium text-ink">
                      {m.title}
                    </p>
                    <p className="mt-0.5 text-[0.875rem] leading-relaxed text-muted">
                      {m.sub}
                    </p>
                    {m.from && (
                      <p className="mt-1.5 font-mono text-[0.6875rem] text-accent">
                        from a real bug in {m.from === "Both" ? "both systems" : m.from}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
