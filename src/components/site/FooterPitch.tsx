"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CTA, ME } from "@/lib/site";

/** The footer's pitch. Hidden on /contact, where the form already is the pitch. */
export function FooterPitch() {
  const path = usePathname();
  if (path?.startsWith("/contact"))
    return (
      <div className="md:col-span-6">
        <p className="t-h3">{ME.name}</p>
        <p className="mt-2 max-w-[40ch] text-ink-2">Product and solutions engineer. I design and build complete products, from first idea to running system.</p>
      </div>
    );
  return (
    <div className="md:col-span-6">
      <p className="max-w-[15ch] text-[2rem] leading-[1] font-[520] tracking-[-0.03em] md:text-[clamp(2.5rem,5vw,4.5rem)]">Tell me what you&apos;re building.</p>
      <p className="mt-4 max-w-[44ch] text-ink-2">A few lines is enough. I reply within two working days.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/contact/" className="btn btn-primary">
          {CTA.contact}
        </Link>
        <a href={`mailto:${ME.email}`} className="link text-ink-2">
          {ME.email}
        </a>
      </div>
    </div>
  );
}
