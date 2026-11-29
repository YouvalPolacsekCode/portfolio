"use client";

import { useState } from "react";
import { Phone } from "@/components/media/Media";

const SCREENS = [
  { k: "home", en: "Home: rooms and pinned devices", he: "בית: חדרים ומכשירים מוצמדים" },
  { k: "room", en: "A room, with its occupancy", he: "חדר, עם מצב הנוכחות שלו" },
  { k: "ac", en: "An IR air conditioner, as a real device", he: "מזגן IR, כמכשיר לכל דבר" },
  { k: "light", en: "Dimmer and colour temperature", he: "עמעום וגוון אור" },
  { k: "actions", en: "Automations the family can read", he: "אוטומציות שכל המשפחה מבינה" },
] as const;

/** The real app, captured on a synthetic home, in either language. */
export function AppGallery() {
  const [lang, setLang] = useState<"en" | "he">("he");
  const he = lang === "he";
  return (
    <div>
      <div role="group" aria-label="App language" className="inline-flex border border-ink">
        {(["he", "en"] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            lang={l}
            className={`h-10 px-4 text-[0.9rem] font-[540] transition-colors ${lang === l ? "bg-ink text-paper" : "text-ink hover:bg-plate"}`}
          >
            {l === "he" ? "עברית" : "English"}
          </button>
        ))}
      </div>
      <div className="scroll-x mt-8 pb-4" dir={he ? "rtl" : "ltr"}>
        <ul className="flex w-max gap-5 md:gap-6">
          {SCREENS.map((s) => (
            <li key={s.k} className="w-[200px] shrink-0 sm:w-[230px] lg:w-[248px]">
              <Phone k={`ziggy/app/${s.k}-mobile-${lang}`} alt={`Ziggy app, ${s.en}, in ${he ? "Hebrew" : "English"}`} sizes="250px" />
              <p lang={lang} className="mt-3 text-[0.88rem] leading-snug text-ink-2">
                {he ? s.he : s.en}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
