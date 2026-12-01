"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "@phosphor-icons/react";
import { Code } from "@/components/brand/Marks";
import { useTrap } from "@/components/site/useTrap";
import type { Product } from "@/lib/work";

const typing = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));

/** Arrow keys move between works, Esc goes back to the register. */
export function CaseKeys({ prev, next }: { prev: string; next: string }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Demos own their keys: anything they handled, or any key pressed inside
      // an interactive widget, never turns the page.
      const inWidget =
        e.target instanceof HTMLElement &&
        !!e.target.closest('[role="tablist"],[role="slider"],[role="listbox"],[role="radiogroup"],[role="grid"],[role="menu"],#demo,input,textarea,select,[contenteditable]');
      if (e.defaultPrevented || inWidget || e.metaKey || e.ctrlKey || e.altKey || typing(e.target) || document.querySelector("[data-drawer-open]")) return;
      if (e.key === "ArrowRight") router.push(next);
      else if (e.key === "ArrowLeft") router.push(prev);
      else if (e.key === "Escape") router.push("/work/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, prev, next]);
  return null;
}

/** S opens the spec sheet; also reachable at #specs and from a button. */
export function SpecDrawer({ p }: { p: Product }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useTrap(panel, open);

  useEffect(() => {
    const show = () => {
      opener.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      if (e.key === "s" || e.key === "S") show();
      if (e.key === "Escape") setOpen(false);
    };
    const onHash = () => location.hash === "#specs" && show();
    onHash();
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("open-specs", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("open-specs", show);
    };
  }, []);

  useEffect(() => {
    if (open) panel.current?.focus();
    else opener.current?.focus?.();
  }, [open]);

  const rows: [string, string][] = [
    ["Kind", p.kind],
    ["Platform", p.platform],
    ["Role", p.role],
    ["Year", p.year],
    ["Status", p.status.label],
    ["Stack", p.stack.join(", ")],
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-specs"))}
        className="t-label fixed end-4 bottom-4 z-30 hidden border border-rule-strong bg-paper px-3 py-2 text-ink hover:border-ink [@media(hover:hover)]:inline-block"
      >
        Specs <span className="text-ink-3">S</span>
      </button>
      {open && (
        <div data-drawer-open className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setOpen(false)}>
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={`${p.name} specifications`}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-[440px] overflow-y-auto border-s border-rule bg-paper p-6 text-ink outline-none md:p-8"
          >
            <div className="flex items-center justify-between">
              <Code p={p} className="text-ink-2" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close specifications" className="-me-2 grid size-10 place-items-center">
                <X size={20} />
              </button>
            </div>
            <p className="font-guest mt-6 text-[2.6rem] leading-none">{p.name}</p>
            <dl className="mt-8">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-rule py-3">
                  <dt className="t-label pt-0.5 text-ink-3">{k}</dt>
                  <dd className="text-[0.95rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {p.link && (
              <a href={p.link.href} className="link mt-6 inline-block" rel="noopener">
                {p.link.label}
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Keeps the current work's code in view on narrow screens. */
export function ActiveIntoView({ id }: { id: string }) {
  useEffect(() => {
    document.getElementById(id)?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [id]);
  return null;
}

/** Opens the spec drawer; a text button for touch and for the strip. */
export function SpecsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-specs"))} className={`t-label text-ink-2 hover:text-ink ${className}`}>
      Specs
    </button>
  );
}
