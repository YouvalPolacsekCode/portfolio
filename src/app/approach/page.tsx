import type { Metadata } from "next";
import { Moved } from "@/components/site/Moved";

export const metadata: Metadata = { title: "Moved", robots: { index: false } };

export default function Page() {
  return <Moved to="/studio/" label="the studio" />;
}
