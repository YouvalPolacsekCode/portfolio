/**
 * The being's colour is unassigned until it exists, so it is a hatch, not a
 * hue. The page's one idle motion: a slow breath, six seconds. Everything
 * else stays still. Reduced motion stops it (globals.css).
 */
export function Unassigned({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <>
      <style>{`@keyframes eon-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}`}</style>
      <span
        aria-hidden
        className={`block border border-ink text-ink ${className}`}
        style={{
          width: size,
          height: size * 0.84,
          borderRadius: "50% 50% 46% 46% / 58% 58% 42% 42%",
          backgroundImage: "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 5px)",
          animation: "eon-breathe 6s ease-in-out infinite",
        }}
      />
    </>
  );
}
