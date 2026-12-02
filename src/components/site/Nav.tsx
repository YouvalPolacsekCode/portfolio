"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { WORK } from "@/lib/work";
import { ME } from "@/lib/site";
import { Code, Hallmark } from "@/components/brand/Marks";
import { useTrap } from "./useTrap";

const LINKS = [
  { href: "/work/", label: "Works", count: WORK.length },
  { href: "/services/", label: "Services" },
  { href: "/lab/", label: "Lab" },
  { href: "/method/", label: "Method" },
  { href: "/about/", label: "About" },
];

/**
 * House header: constant across every page, including inside product worlds
 * (it keeps the house paper). The mobile menu is a sibling of the header, so
 * the header's backdrop blur can't become its containing block.
 */
export function Nav() {
  const path = usePathname();
  const [menuOn, setMenuOn] = useState<string | null>(null);
  const [palette, setPalette] = useState(false);
  const menu = menuOn !== null && menuOn === path;

  useEffect(() => {
    document.documentElement.style.overflow = menu || palette ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((o) => !o);
      }
      if (e.key === "Escape") setMenuOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, palette]);

  const active = (href: string) => path?.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule text-ink before:absolute before:inset-0 before:-z-10 before:bg-paper/92 before:backdrop-blur-md">
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-[clamp(20px,4vw,64px)]">
          <Link href="/" className="flex items-center gap-3">
            <Hallmark size={30} />
            <span className="sr-only sm:hidden">Youval Polacsek Works, home</span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[0.98rem] font-[580] tracking-[-0.015em]">Youval Polacsek</span>
              <span className="t-label text-ink-3">Works</span>
              <span className="sr-only">, home</span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`text-[0.95rem] whitespace-nowrap transition-colors hover:text-ink ${active(l.href) ? "text-ink" : "text-ink-2"}`}
              >
                {l.label}
                {l.count && <sup className="num ms-0.5 text-[0.62rem] text-ink-3">{l.count}</sup>}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setPalette(true)}
              className="t-label inline-flex items-center gap-1.5 border border-rule-strong px-2 py-1 text-ink-2 hover:border-ink hover:text-ink"
              aria-label="Cmd K, open command palette"
            >
              Cmd K
            </button>
            <Link href="/contact/" className="btn btn-primary !px-4 !py-2 text-[0.92rem]">
              Start a project
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <Link
              href="/services/"
              aria-current={active("/services/") ? "page" : undefined}
              className="px-2 py-2 text-[0.92rem] text-ink-2 aria-[current=page]:text-ink"
            >
              Services
            </Link>
            <Link href="/contact/" className="btn btn-primary ms-1 !h-9 !px-3 text-[0.88rem]">
              Contact
            </Link>
            <button
              type="button"
              className="-me-2 grid size-10 place-items-center"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenuOn(menu ? null : path)}
            >
              {menu ? <X size={22} /> : <List size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-paper text-ink md:hidden">
          <div className="grid grid-cols-2 gap-px border-t border-rule bg-rule">
            <Link href="/services/" className="bg-paper px-5 py-4 text-xl font-[540]">
              Services
            </Link>
            <Link href="/contact/" className="bg-ink px-5 py-4 text-xl font-[540] text-paper">
              Start a project
            </Link>
          </div>
          <p className="t-label border-t border-rule px-5 pt-5 pb-2 text-ink-3">Works</p>
          <ul className="border-t border-rule">
            {WORK.map((p) => (
              <li key={p.slug} className="border-b border-rule">
                <Link href={`/work/${p.slug}/`} className="flex items-baseline gap-4 px-5 py-4">
                  <Code p={p} className="w-10 text-ink-3" />
                  <span className="text-xl font-[540] tracking-[-0.02em]">{p.name}</span>
                </Link>
              </li>
            ))}
            {LINKS.filter((l) => l.href !== "/work/" && l.href !== "/services/").map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link href={l.href} className="block px-5 py-4 text-xl font-[540]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="p-5">
            <Link href="/contact/" className="btn btn-primary w-full justify-center">
              Start a project
            </Link>
          </div>
        </div>
      )}

      {palette && <Palette onClose={() => setPalette(false)} />}
    </>
  );
}

type Item = { label: string; hint: string; code?: { code: { cls: string; n: number } }; run: () => void };

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useTrap(box, true);

  const items: Item[] = useMemo(() => {
    const go = (href: string) => () => {
      onClose();
      router.push(href);
    };
    return [
      ...WORK.map((p) => ({ label: p.name, hint: p.kind, code: p, run: go(`/work/${p.slug}/`) })),
      { label: "All works", hint: "Register", run: go("/work/") },
      { label: "What I build for clients", hint: "Services", run: go("/services/") },
      { label: "The Bench", hint: "Lab", run: go("/lab/") },
      { label: "How I build with AI", hint: "Method", run: go("/method/") },
      { label: "About Youval", hint: "About", run: go("/about/") },
      { label: "Start a project", hint: "Contact", run: go("/contact/") },
      {
        label: "Copy email address",
        hint: ME.email,
        run: () => {
          navigator.clipboard?.writeText(ME.email);
          setNote("Email copied.");
        },
      },
    ];
  }, [router, onClose]);

  const shown = items.filter((it) => (it.label + " " + it.hint).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => input.current?.focus(), []);

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/35 px-4 pt-[12vh]" onClick={onClose}>
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        className="h-fit w-full max-w-[560px] min-w-0 border border-rule-strong bg-paper text-ink"
      >
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setI(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setI((v) => Math.min(v + 1, shown.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setI((v) => Math.max(v - 1, 0));
            } else if (e.key === "Enter") shown[i]?.run();
            else if (e.key === "Escape") onClose();
          }}
          placeholder="Jump to a work, a page or an action"
          aria-label="Search"
          aria-controls="palette-list"
          aria-activedescendant={shown[i] ? `pal-${i}` : undefined}
          className="w-full border-b border-rule bg-transparent px-5 py-4 text-[1.05rem] placeholder:text-ink-3 focus:outline-none"
        />
        <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto py-2">
          {shown.map((it, k) => (
            <li
              id={`pal-${k}`}
              key={it.label}
              role="option"
              aria-selected={k === i}
              onMouseEnter={() => setI(k)}
              onClick={it.run}
              className={`flex cursor-pointer items-baseline justify-between gap-4 px-5 py-2.5 ${k === i ? "bg-ink text-paper" : ""}`}
            >
              <span className="flex min-w-0 items-baseline gap-3">
                {it.code && <Code p={it.code as never} className={k === i ? "text-paper/70" : "text-ink-3"} />}
                <span className="truncate">{it.label}</span>
              </span>
              <span className={`t-label hidden min-w-0 truncate sm:inline ${k === i ? "text-paper/70" : "text-ink-3"}`}>{it.hint}</span>
            </li>
          ))}
          {!shown.length && <li className="px-5 py-3 text-ink-2">Nothing matches.</li>}
        </ul>
        <p role="status" className="t-label border-t border-rule px-5 py-2 text-ink-3">
          {note || "Enter to open · Esc to close"}
        </p>
      </div>
    </div>
  );
}
