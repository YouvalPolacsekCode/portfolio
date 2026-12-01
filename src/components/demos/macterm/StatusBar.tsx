"use client";

import { useEffect, useState } from "react";

/**
 * The case's chrome: a tmux status line along the bottom of the page. Each
 * chapter is a window; the one in view is marked with *, as tmux marks the
 * current window. Links jump to the chapter.
 */
export function StatusBar({ windows }: { windows: { id: string; name: string }[] }) {
  const [cur, setCur] = useState(windows[0]?.id);
  useEffect(() => {
    const els = windows.map((w) => document.getElementById(w.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (es) => {
        const hit = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setCur(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [windows]);

  return (
    <nav aria-label="Chapters" className="font-guest sticky bottom-0 z-20 bg-accent text-[0.78rem] text-[#002b36]">
      <div className="scroll-x flex h-7 items-center gap-0 whitespace-nowrap pe-28 ps-3">
        <span className="pe-3">[macterm]</span>
        {windows.map((w, i) => (
          <a
            key={w.id}
            href={`#${w.id}`}
            aria-current={cur === w.id ? "location" : undefined}
            className={`px-1.5 hover:underline ${cur === w.id ? "bg-[#002b36] text-paper" : ""}`}
          >
            {i}:{w.name}
            {cur === w.id ? "*" : ""}
          </a>
        ))}
        <span className="ms-auto hidden ps-6 sm:inline">&quot;demo@studio-mac&quot;</span>
      </div>
    </nav>
  );
}
