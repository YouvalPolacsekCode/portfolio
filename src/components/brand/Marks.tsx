import type { Product } from "@/lib/work";

/**
 * The hallmark: a maker's stamp. YP over a hairline over the Hebrew initials,
 * in a box with cut corners. Simple geometry, set in the house faces.
 */
export function Hallmark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 place-items-center border border-current leading-none ${className.includes("absolute") ? "" : "relative"} ${className}`}
      style={{
        width: size,
        height: size * 1.08,
        clipPath: "polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)",
      }}
    >
      <span className="flex flex-col items-center gap-[2px]">
        <span className="font-[620] tracking-[-0.02em]" style={{ fontSize: size * 0.36 }}>
          YP
        </span>
        <span className="h-px bg-current" style={{ width: size * 0.5 }} />
        <span lang="he" className="font-he font-[500]" style={{ fontSize: size * 0.3 }}>
          יפ
        </span>
      </span>
    </span>
  );
}

/** Product code: class letter, a thin rule, number. No dash characters. */
export function Code({ p, className = "" }: { p: Pick<Product, "code">; className?: string }) {
  return (
    <span className={`t-label inline-flex items-center gap-[2px] ${className}`} aria-label={`${p.code.cls} ${p.code.n}`}>
      <span>{p.code.cls}</span>
      <span aria-hidden className="inline-block h-[1.5px] w-[4px] bg-current" />
      <span>{p.code.n}</span>
    </span>
  );
}

/**
 * The product glyph: a hand-tuned 3x3 cell mark. Tokens: . empty, s square,
 * c circle, q1-q4 quarter disc anchored tl tr br bl, h1-h4 half disc on the
 * top right bottom left edge. Drawn in currentColor.
 */
export function Glyph({ p, size = 22, className = "" }: { p: Pick<Product, "glyph">; size?: number; className?: string }) {
  const cells = p.glyph.split(/\s+/);
  const u = 10;
  return (
    <svg aria-hidden viewBox="0 0 30 30" width={size} height={size} className={className} fill="currentColor">
      {cells.map((t, i) => {
        const x = (i % 3) * u;
        const y = Math.floor(i / 3) * u;
        if (t === "s") return <rect key={i} x={x} y={y} width={u} height={u} />;
        if (t === "c") return <circle key={i} cx={x + 5} cy={y + 5} r={5} />;
        if (t[0] === "q") {
          const k = Number(t[1]);
          const [cx, cy] = [
            [x, y],
            [x + u, y],
            [x + u, y + u],
            [x, y + u],
          ][k - 1];
          const sx = k === 1 || k === 4 ? 1 : -1;
          const sy = k === 1 || k === 2 ? 1 : -1;
          return <path key={i} d={`M${cx} ${cy} h${sx * u} A${u} ${u} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * u} Z`} />;
        }
        if (t[0] === "h") {
          const k = Number(t[1]);
          const d = {
            1: `M${x} ${y} h${u} A5 5 0 0 1 ${x} ${y} Z`,
            2: `M${x + u} ${y} v${u} A5 5 0 0 1 ${x + u} ${y} Z`,
            3: `M${x} ${y + u} h${u} A5 5 0 0 0 ${x} ${y + u} Z`,
            4: `M${x} ${y} v${u} A5 5 0 0 0 ${x} ${y} Z`,
          }[k];
          return <path key={i} d={d} />;
        }
        return null;
      })}
    </svg>
  );
}
