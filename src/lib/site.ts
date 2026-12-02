// Deployment base path. Declared once in next.config.ts and exposed to the
// client; next/image with the optimiser off does not apply basePath itself.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${BASE}${p}`;

export const SITE_URL = "https://youvalpolacsekcode.github.io/portfolio";

export const ME = {
  name: "Youval Polacsek",
  short: "Youval",
  /**
   * Contact address. To switch to a branded address (for example
   * hello@your-domain), set NEXT_PUBLIC_CONTACT_EMAIL at build time; the
   * current address keeps working until then.
   */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "silentyouval@gmail.com",
  github: "https://github.com/YouvalPolacsekCode",
  /** Shown only when set: NEXT_PUBLIC_LINKEDIN_URL (the full profile URL). */
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  location: "Israel",
};

// One label per intent, used everywhere on the site.
export const CTA = {
  contact: "Start a project",
  work: "See the work",
  services: "What I build for clients",
};

export const mailto = (subject = "A project") =>
  `mailto:${ME.email}?subject=${encodeURIComponent(subject)}`;
