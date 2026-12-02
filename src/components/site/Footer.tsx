import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { WORK } from "@/lib/work";
import { ME } from "@/lib/site";
import { Wrap } from "./Bits";
import { FooterPitch } from "./FooterPitch";
import { Code } from "@/components/brand/Marks";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <Wrap className="grid gap-10 py-12 md:grid-cols-12 md:py-24">
        <FooterPitch />

        <nav aria-label="Work" className="hidden md:col-span-3 md:col-start-8 md:block">
          <p className="t-label text-ink-3">Work</p>
          <ul className="mt-4 space-y-2">
            {WORK.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}/`} className="group inline-flex items-baseline gap-3 text-ink-2 hover:text-ink">
                  <Code p={p} className="w-10 text-ink-3" />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="t-label text-ink-3">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-ink-2">
            {[
              ["/services/", "Services"],
              ["/lab/", "The Bench"],
              ["/method/", "Method"],
              ["/about/", "About"],
            ].map(([h, l]) => (
              <li key={h}>
                <Link href={h} className="hover:text-ink">
                  {l}
                </Link>
              </li>
            ))}
            {ME.linkedin && (
              <li>
                <a href={ME.linkedin} className="inline-flex items-center gap-1 hover:text-ink" rel="me">
                  LinkedIn <ArrowUpRight size={13} aria-hidden />
                </a>
              </li>
            )}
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
          Youval Polacsek Works, an independent product studio. {ME.location}.
        </p>
        <p>Every product shown is self-initiated. Demo data is fictional and labelled.</p>
      </Wrap>
    </footer>
  );
}
