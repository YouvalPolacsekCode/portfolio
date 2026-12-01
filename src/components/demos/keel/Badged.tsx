import type { ReactNode } from "react";
import { DemoBadge } from "@/components/site/Bits";

/**
 * Keel's screenshots show real ticker symbols with invented prices, so every
 * one carries a DemoBadge laid over the image itself: no crop can drop it.
 */
export function Badged({
  children,
  className = "",
  label = "Synthetic prices",
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {children}
      <span className="absolute start-2 bottom-2 z-10 bg-paper">
        <DemoBadge>{label}</DemoBadge>
      </span>
    </div>
  );
}
