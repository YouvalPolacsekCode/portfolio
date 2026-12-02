"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { ME } from "@/lib/site";

/** The address, as a link and a one-tap copy. */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <a href={`mailto:${ME.email}`} className="link break-all text-[1.15rem] font-[540] md:text-[1.3rem]">
        {ME.email}
      </a>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(ME.email).then(() => {
            setDone(true);
            setTimeout(() => setDone(false), 2000);
          });
        }}
        className="t-label inline-flex items-center gap-1.5 border border-rule-strong px-2 py-1.5 text-ink-2 hover:border-ink hover:text-ink"
      >
        {done ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
        <span aria-live="polite">{done ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
