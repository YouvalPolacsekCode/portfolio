import type { MetadataRoute } from "next";
import { WORK } from "@/lib/work";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work/", "/services/", "/about/", "/method/", "/lab/", "/contact/", ...WORK.map((p) => `/work/${p.slug}/`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
