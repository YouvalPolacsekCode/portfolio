import Link from "next/link";
import { Wrap } from "@/components/site/Bits";

export default function NotFound() {
  return (
    <Wrap className="py-24 md:py-32">
      <h1 className="t-display-xl">Not in the catalogue.</h1>
      <p className="t-lead mt-6 text-ink-2">That page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <Link href="/work/" className="btn btn-primary mt-10">
        See the work
      </Link>
    </Wrap>
  );
}
