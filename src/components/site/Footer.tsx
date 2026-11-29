import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { WORK } from "@/lib/work";
import { ME } from "@/lib/site";
import { Wrap } from "./Bits";
import { FooterPitch } from "./FooterPitch";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <Wrap className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <FooterPitch />

        <nav aria-label="Work" className="md:col-span-3 md:col-start-8">
          <p className="t-label text-ink-3">Work</p>
          <ul className="mt-4 space-y-2">
            {WORK.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}/`} className="group inline-flex items-baseline gap-3 text-ink-2 hover:text-ink">
                  <span className="t-label w-11 text-ink-3">YP-{p.index}</span>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="t-label text-ink-3">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-ink-2">
            <li>
              <Link href="/studio/" className="hover:text-ink">
                Studio
              </Link>
            </li>
            <li>
              <a href={ME.github} className="inline-flex items-center gap-1 hover:text-ink" rel="me">
                GitHub <ArrowUpRight size={13} aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </Wrap>
      <Wrap className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-6 text-sm text-ink-3">
        <p>
          {ME.name}, independent product studio. {ME.location}.
        </p>
        <p>Every product shown is self-initiated. Demo data is fictional and labelled.</p>
      </Wrap>
    </footer>
  );
}
