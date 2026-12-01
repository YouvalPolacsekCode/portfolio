import type { ReactNode } from "react";

/**
 * A real excerpt, shown as the thing itself: a file, a terminal, a report.
 * `path` is where it lives in the repo; `kind` says what sort of evidence it is.
 */
export function Artefact({
  kind,
  path,
  children,
  note,
  tone = "file",
}: {
  kind: string;
  path: string;
  children: ReactNode;
  note?: ReactNode;
  tone?: "file" | "term";
}) {
  const term = tone === "term";
  return (
    <figure className="min-w-0">
      <div className={`border ${term ? "border-ink bg-ink text-paper" : "border-rule-strong bg-raised text-ink"}`}>
        <div className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b px-4 py-2 ${term ? "border-paper/20" : "border-rule"}`}>
          <span className={`t-label ${term ? "text-paper/70" : "text-ink-3"}`}>{kind}</span>
          <span className={`t-spec min-w-0 text-[0.72rem] break-all ${term ? "text-paper/70" : "text-ink-2"}`}>{path}</span>
        </div>
        <div className="scroll-x px-4 py-4">
          <div className="t-spec text-[0.8rem] leading-[1.65] whitespace-pre-wrap">{children}</div>
        </div>
      </div>
      {note && <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">{note}</figcaption>}
    </figure>
  );
}

/** A highlighted run inside an artefact: the line that matters. */
export function Mark({ children }: { children: ReactNode }) {
  return <span className="bg-ink px-0.5 text-paper">{children}</span>;
}
