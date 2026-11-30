import { Phone } from "@/components/media/Media";

const SCREENS = [
  { k: "home", t: "Home: rooms and pinned devices" },
  { k: "room", t: "A room, with its occupancy" },
  { k: "ac", t: "An IR air conditioner, as a real device" },
  { k: "light", t: "Dimmer and colour temperature" },
] as const;

/** The real app, captured in English on a synthetic home. */
export function AppGallery() {
  return (
    <div className="scroll-x pb-4">
      <ul className="flex w-max gap-5 md:gap-6">
        {SCREENS.map((s) => (
          <li key={s.k} className="w-[200px] shrink-0 sm:w-[230px] lg:w-[248px]">
            <Phone k={`ziggy/app/${s.k}-mobile-en`} alt={`Ziggy app: ${s.t}`} sizes="250px" />
            <p className="mt-3 text-[0.88rem] leading-snug text-ink-2">{s.t}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
