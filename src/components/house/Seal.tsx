import { Hallmark } from "@/components/brand/Marks";

const TEXT = "YOUVAL POLACSEK · WORKS · ISRAEL · ";

/** The circular seal: the hallmark inside a ring of set type. Appears once, on About. */
export function Seal({ size = 220, className = "" }: { size?: number; className?: string }) {
  const r = 84;
  return (
    <div className={`relative inline-grid place-items-center text-ink ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 220 220" width={size} height={size} aria-hidden className="absolute inset-0">
        <defs>
          <path id="seal-ring" d={`M110 ${110 - r} a${r} ${r} 0 1 1 0 ${2 * r} a${r} ${r} 0 1 1 0 ${-2 * r}`} />
        </defs>
        <circle cx="110" cy="110" r="106" fill="none" stroke="currentColor" />
        <circle cx="110" cy="110" r="68" fill="none" stroke="currentColor" />
        <text className="fill-current font-mono text-[16px] font-[500] tracking-[0.08em]">
          <textPath href="#seal-ring" textLength={2 * Math.PI * r - 4} lengthAdjust="spacing">
            {TEXT}
          </textPath>
        </text>
      </svg>
      <Hallmark size={Math.round(size * 0.26)} />
      <span className="sr-only">Seal: Youval Polacsek, Works, Israel</span>
    </div>
  );
}
