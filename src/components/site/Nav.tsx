"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { List, X } from "@phosphor-icons/react";

const LINKS = [
  { href: "/ziggy", label: "Ziggy" },
  { href: "/jeff", label: "Jeff" },
  { href: "/define", label: "Define" },
  { href: "/defensible", label: "Defensible" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-8"
      >
        <Link
          href="/"
          className="display text-[1.0625rem] tracking-tight"
          onClick={() => setOpen(false)}
        >
          Youval Polacsek
        </Link>

        {/* Desktop: one line, always. Labels are single words so they fit. */}
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.9375rem] transition-colors ${
                    active
                      ? "text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:bg-band active:scale-[0.96] lg:hidden"
        >
          {open ? <X aria-hidden size={18} weight="bold" /> : <List aria-hidden size={18} weight="bold" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-rule bg-paper px-5 pb-5 pt-2 lg:hidden"
        >
          <ul className="grid gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-lg text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
