import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap, Status } from "@/components/site/Bits";
import { Reveal } from "@/components/site/Reveal";
import { Plate } from "@/components/media/Plate";
import { WORK } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Seven self-initiated products: hardware, AI agents, finance software, a website studio, a video editor and a 3D configurator.",
  alternates: { canonical: "./" },
};

export default function WorkIndex() {
  return (
    <>
      <Wrap className="pt-14 pb-12 md:pt-20">
        <h1 className="t-display-xl">Work</h1>
        <p className="t-lead mt-6 max-w-[52ch] text-ink-2">
          Seven products, each designed, built and run by me. All are self-initiated: no client work is shown here, and every
          demo runs on fictional data.
        </p>
      </Wrap>
      <ol className="border-t border-rule">
        {WORK.map((p, i) => (
          <li key={p.slug} className="border-b border-rule" style={{ ["--accent" as string]: p.accent }}>
            <Link href={`/work/${p.slug}/`} className="group block">
              <Wrap className={`grid items-center gap-8 py-10 md:grid-cols-12 md:py-14 ${i % 2 ? "" : ""}`}>
                <Reveal className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className="t-label text-ink-3">YP-{p.index}</span>
                    <span aria-hidden className="h-[3px] w-10 bg-accent" />
                    <Status {...p.status} />
                  </div>
                  <h2 className="t-display mt-5">{p.name}</h2>
                  <p className="mt-2 text-ink-3">{p.kind}</p>
                  <p className="t-lead mt-5 max-w-[38ch]">{p.line}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-[540]">
                    Read the case <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Reveal>
                <div className={`overflow-hidden border border-rule md:col-span-7 ${i % 2 ? "md:order-1 md:col-start-1" : ""}`}>
                  <Plate
                    p={p}
                    sizes="(min-width: 768px) 56vw, 100vw"
                    priority={i === 0}
                    className="transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </Wrap>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
