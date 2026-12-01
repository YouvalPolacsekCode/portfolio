import type { Metadata } from "next";
import { Wrap } from "@/components/site/Bits";
import { ME } from "@/lib/site";
import { Brief } from "@/components/site/Brief";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Freelance product builds, partnerships and product roles. Tell me what you are trying to build.",
  alternates: { canonical: "./" },
};

const ENGAGEMENTS = [
  { k: "Freelance build", v: "A product, AI agent, internal tool or site, brief to launch." },
  { k: "Partnership", v: "Co-building a product where I own design and engineering." },
  { k: "Product role", v: "A full-time role building products end to end." },
];

export default function Contact() {
  return (
    <Wrap className="grid gap-8 pt-12 pb-14 md:pt-20 md:pb-24 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <h1 className="t-display-xl">Start a project</h1>
        <p className="t-lead mt-4 max-w-[40ch] text-ink-2 md:mt-6">
          A few lines is enough. I reply to every message, usually within two working days.
        </p>
        <dl className="mt-8 space-y-4 md:mt-12 md:space-y-6">
          {ENGAGEMENTS.map((e) => (
            <div key={e.k} className="border-t border-rule pt-3 md:pt-4">
              <dt className="font-[560]">{e.k}</dt>
              <dd className="mt-1 text-ink-2">{e.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-ink-2 md:mt-12">
          Prefer plain email?{" "}
          <a className="link" href={`mailto:${ME.email}`}>
            {ME.email}
          </a>
        </p>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <Brief />
      </div>
    </Wrap>
  );
}
