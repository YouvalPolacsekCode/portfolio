import type { Metadata } from "next";
import { Wrap } from "@/components/site/Bits";
import { Register } from "@/components/home/Register";
import { WORK } from "@/lib/work";

export const metadata: Metadata = {
  title: "Works",
  description: "The works register: ten self-initiated products across home automation, AI agents, media and type, finance and developer tools.",
  alternates: { canonical: "./" },
};

export default function Works() {
  return (
    <Wrap className="pt-14 pb-24 md:pt-20">
      <h1 className="t-display-xl">Works</h1>
      <p className="t-lead mt-6 max-w-[56ch] text-ink-2">
        Ten products, each designed and built by me, all self-initiated. Every demo runs on fictional data in your browser; each page states its status.
      </p>
      <div className="mt-14">
        <Register items={WORK} />
      </div>
    </Wrap>
  );
}
