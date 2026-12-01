"use client";

/**
 * Revach's "settle" motion: each digit rolls to its value and locks. One
 * ease-out, no overshoot, nothing blinks. Reduced motion: the value swaps.
 * The visible digits are aria-hidden; the caller announces the value.
 */
const ROW = 1.12; // em, row height of one digit

export function Roll({ text, className = "" }: { text: string; className?: string }) {
  const chars = [...text];
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex" style={{ lineHeight: ROW }}>
        {chars.map((c, i) => {
          // Keyed from the right, so units stay units when the number grows.
          const key = chars.length - i;
          return /\d/.test(c) ? <Digit key={`d${key}`} d={Number(c)} /> : <span key={`s${key}`}>{c}</span>;
        })}
      </span>
    </span>
  );
}

function Digit({ d }: { d: number }) {
  return (
    <span className="relative inline-block overflow-hidden text-center" style={{ height: `${ROW}em` }}>
      <span className="invisible">0</span>
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${d * ROW}em)` }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} style={{ height: `${ROW}em` }}>
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}
