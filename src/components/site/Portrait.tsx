import { Shot } from "@/components/media/Media";
import { ME } from "@/lib/site";

/** The one photograph on the site. */
export function Portrait({ className = "", sizes = "320px", priority = false }: { className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`overflow-hidden bg-plate ${className}`} style={{ aspectRatio: "1122 / 1402" }}>
      <Shot k="about/portrait" alt={`${ME.name}, portrait`} sizes={sizes} priority={priority} className="h-full w-full" position="50% 30%" />
    </div>
  );
}
