import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ME, PROJECTS } from "@/lib/projects";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-band">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-2xl leading-tight md:text-3xl">
              Looking for product engineering work.
            </p>
            <a
              href={`mailto:${ME.email}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9375rem] font-medium text-accent-ink transition-transform active:scale-[0.98]"
            >
              {ME.email}
              <ArrowUpRight aria-hidden size={15} weight="bold" />
            </a>
          </div>

          <nav aria-label="Projects">
            <h2 className="kicker">Work</h2>
            <ul className="mt-4 grid gap-2">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={p.href}
                    className="text-[0.9375rem] text-muted transition-colors hover:text-ink"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <h2 className="kicker">Elsewhere</h2>
            <ul className="mt-4 grid gap-2">
              <li>
                <a
                  href="https://ziggy-home.com"
                  className="text-[0.9375rem] text-muted transition-colors hover:text-ink"
                >
                  ziggy-home.com
                </a>
              </li>
              <li>
                <a
                  href="https://youvalpolacsekcode.github.io/defensible/"
                  className="text-[0.9375rem] text-muted transition-colors hover:text-ink"
                >
                  Defensible
                </a>
              </li>
              <li>
                <a
                  href={ME.github}
                  className="text-[0.9375rem] text-muted transition-colors hover:text-ink"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-16 border-t border-rule-strong pt-6 text-[0.8125rem] text-faint">
          Built by hand, with AI in the loop. {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  );
}
