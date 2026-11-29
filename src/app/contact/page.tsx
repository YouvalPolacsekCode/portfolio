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
  { k: "Freelance build", v: "A product, an AI agent, an internal tool or a site, from brief to launch." },
  { k: "Partnership", v: "Co-building a product where I own design and engineering." },
  { k: "Product role", v: "A full-time role building products end to end." },
];

export default function Contact() {
  return (
    <Wrap className="grid gap-14 pt-14 pb-24 md:pt-20 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h1 className="t-display-xl">Start a project</h1>
        <p className="t-lead mt-6 max-w-[40ch] text-ink-2">
          Write a few lines about what you need. I reply to every message, usually within two working days.
        </p>
        <dl className="mt-12 space-y-6">
          {ENGAGEMENTS.map((e) => (
            <div key={e.k} className="border-t border-rule pt-4">
              <dt className="font-[560]">{e.k}</dt>
              <dd className="mt-1 text-ink-2">{e.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-ink-2">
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
