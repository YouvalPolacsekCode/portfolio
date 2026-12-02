import type { Metadata } from "next";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Wrap } from "@/components/site/Bits";
import { ME } from "@/lib/site";
import { Brief } from "@/components/site/Brief";
import { CopyEmail } from "@/components/site/CopyEmail";
import { Portrait } from "@/components/site/Portrait";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Hire Youval Polacsek for a product build, an AI agent, an app, an integration or an MVP. A few lines is enough.",
  alternates: { canonical: "./" },
};

const NEXT = [
  "I read it and reply within two working days.",
  "A short call about the problem and what success looks like.",
  "A one-page plan with scope, timing and a price.",
];

export default function Contact() {
  return (
    <Wrap className="grid gap-10 pt-12 pb-14 md:pt-20 md:pb-24 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <h1 className="t-display-xl">Start a project</h1>
        <p className="t-lead mt-4 max-w-[40ch] text-ink-2 md:mt-6">Tell me what you need in a few lines. No brief or budget needed yet.</p>

        <div className="mt-8 border-t border-ink pt-4 md:mt-10">
          <p className="t-label text-ink-3">Email me directly</p>
          <CopyEmail className="mt-2" />
          {ME.linkedin && (
            <a href={ME.linkedin} className="link mt-3 inline-flex items-center gap-1 text-ink-2" rel="me">
              Or message me on LinkedIn <ArrowUpRight size={13} aria-hidden />
            </a>
          )}
        </div>

        <div className="mt-8 border-t border-rule pt-4 md:mt-10">
          <p className="t-label text-ink-3">What happens next</p>
          <ol className="mt-3 grid gap-2">
            {NEXT.map((x, i) => (
              <li key={x} className="grid grid-cols-[1.75rem_1fr] text-ink-2">
                <span className="num text-ink-3">{i + 1}</span>
                {x}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 hidden items-center gap-4 border-t border-rule pt-4 md:mt-10 lg:flex">
          <Portrait className="size-14 shrink-0 rounded-full" sizes="112px" />
          <p className="text-[0.95rem] text-ink-2">
            You will be talking to me, {ME.short}, the person who builds it.
          </p>
        </div>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <Brief />
      </div>
    </Wrap>
  );
}
