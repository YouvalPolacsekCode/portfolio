import type { Metadata } from "next";
import { Wrap } from "@/components/site/Bits";
import { Bench, BenchGrid, MAT } from "@/components/lab/Bench";
import { LAB } from "@/lib/lab";

export const metadata: Metadata = {
  title: "The Bench",
  description: "Experiments from the studio, numbered and dated, and where each one went.",
  alternates: { canonical: "./" },
};

const count = (s: string) => LAB.filter((e) => e.status === s).length;

export default function Lab() {
  return (
    <div style={MAT} className="border-b border-rule">
      <Wrap className="pt-12 pb-10 md:pt-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-label text-ink-3">L · The Bench</p>
            <h1 className="t-display-xl mt-4">The Bench</h1>
          </div>
          <div className="lg:col-span-5">
            <p className="t-lead max-w-[40ch] text-ink-2">
              Experiments, numbered and dated. Each asks one question and says where it went.
            </p>
            <p className="t-label mt-4 text-ink-3">
              {LAB.length} entries · {count("graduated")} graduated · {count("running")} running · {count("shelved")} shelved
            </p>
          </div>
        </div>
      </Wrap>

      <Wrap className="pb-20">
        <Bench />
      </Wrap>

      <Wrap className="pb-24">
        <h2 className="t-h2 max-w-[26ch]">Everything on the bench, dated.</h2>
        <p className="mt-3 max-w-[56ch] text-ink-2">Most of the products started here.</p>
        <div className="mt-8">
          <BenchGrid />
        </div>
      </Wrap>
    </div>
  );
}
