import Link from "next/link";
import { Wrap } from "./Bits";
import { asset } from "@/lib/site";

/** Old URLs from the previous site: instant refresh, with a link as fallback. */
export function Moved({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${asset(to)}`} />
      <link rel="canonical" href={asset(to)} />
      <Wrap className="py-24">
        <p className="t-h2">This page has moved.</p>
        <Link href={to} className="link mt-6 inline-block">
          Go to {label}
        </Link>
      </Wrap>
    </>
  );
}
