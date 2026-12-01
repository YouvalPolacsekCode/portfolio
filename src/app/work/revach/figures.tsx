import { AMBER } from "@/components/demos/revach/tokens";

/**
 * Static figures for the Revach case. Every figure is the seeded demo
 * household (Avi and Noa are invented), the same numbers the screenshots and
 * the demos show.
 */

/** The night-shift field: a quiet facade, a few lamps still on. Decorative. */
export function NightWindows() {
  const cols = 16;
  const rows = 7;
  const lit = new Set([3, 9, 18, 22, 27, 36, 41, 50, 61, 66, 75, 83, 90, 101, 107]);
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute end-0 top-0 hidden h-[340px] w-[560px] md:block"
      viewBox="0 0 560 340"
      style={{
        maskImage: "linear-gradient(to left, black 10%, transparent 80%), linear-gradient(to bottom, black 20%, transparent 90%)",
        maskComposite: "intersect",
      }}
    >
      {Array.from({ length: cols * rows }, (_, k) => {
        const c = k % cols;
        const r = Math.floor(k / cols);
        const on = lit.has(k);
        return (
          <rect
            key={k}
            x={20 + c * 34}
            y={24 + r * 44}
            width={14}
            height={22}
            fill={on ? AMBER : "none"}
            fillOpacity={on ? 0.22 : 0}
            stroke="var(--rule)"
            strokeOpacity={0.7}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}
