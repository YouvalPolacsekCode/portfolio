"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { WORK } from "@/lib/work";
import { CTA } from "@/lib/site";

const LINKS = [
  { href: "/work/", label: "Work", count: WORK.length },
  { href: "/studio/", label: "Studio" },
];

export function Nav() {
  const path = usePathname();
  // The menu belongs to the page it was opened on: navigating closes it
  // without an effect, because a new path no longer matches.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === path;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(open) : v;
    setOpenOn(next ? path : null);
  };
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => path?.startsWith(href.replace(/\/$/, ""));

  // The blur lives on a pseudo-element: backdrop-filter on the header itself
  // would make it the containing block for the fixed mobile menu.
  return (
    <header className="sticky top-0 z-40 border-b border-rule before:absolute before:inset-0 before:-z-10 before:bg-paper/92 before:backdrop-blur-md supports-[backdrop-filter]:before:bg-paper/80">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-[clamp(20px,4vw,64px)]">
        <Link href="/" className="group flex items-center gap-3" aria-label="Youval Polacsek, home">
          <span className="text-[1.02rem] font-[580] tracking-[-0.02em]">Youval Polacsek</span>
          <span className="t-label hidden text-ink-3 sm:inline">Product studio</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`text-[0.95rem] transition-colors hover:text-ink ${active(l.href) ? "text-ink" : "text-ink-2"}`}
            >
              {l.label}
              {l.count && <sup className="num ms-0.5 text-[0.62rem] text-ink-3">{String(l.count).padStart(2, "0")}</sup>}
            </Link>
          ))}
          <Link href="/contact/" className="btn btn-primary h-9 px-3.5 text-[0.9rem]">
            {CTA.contact}
          </Link>
        </div>

        <button
          type="button"
          className="-me-2 grid size-10 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-paper md:hidden">
          <ul className="border-t border-rule">
            {WORK.map((p) => (
              <li key={p.slug} className="border-b border-rule">
                <Link href={`/work/${p.slug}/`} className="flex items-baseline gap-4 px-5 py-4">
                  <span className="t-label w-11 text-ink-3">YP-{p.index}</span>
                  <span className="text-xl font-[540] tracking-[-0.02em]">{p.name}</span>
                  <span className="ms-auto text-sm text-ink-3">{p.kind.split(",")[0]}</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-rule">
              <Link href="/studio/" className="block px-5 py-4 text-xl font-[540]">
                Studio
              </Link>
            </li>
          </ul>
          <div className="p-5">
            <Link href="/contact/" className="btn btn-primary w-full justify-center">
              {CTA.contact}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
