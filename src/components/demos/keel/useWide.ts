"use client";

import { useEffect, useState } from "react";

/**
 * True from the server render; false after mount on narrow screens. Lets a
 * desktop-only detail (hidden below md by CSS anyway) leave the phone DOM.
 */
export function useWide(query = "(min-width: 768px)") {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return wide;
}
