"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CTA, ME } from "@/lib/site";

/** The footer's pitch. Hidden on /contact, where the form already is the pitch. */
export function FooterPitch() {
  const path = usePathname();
  if (path?.startsWith("/contact")) return null;
  return (
    <div className="md:col-span-6">
      <p className="t-display max-w-[15ch]">Tell me what you&apos;re building.</p>
      <p className="t-lead mt-6 max-w-[44ch] text-ink-2">
        I reply to every message, usually within two working days. A few lines is enough to start.
      </p>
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
