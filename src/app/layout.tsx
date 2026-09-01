import type { Metadata } from "next";
import { Playfair_Display, Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute base for OG and canonical URLs. Change this the day a custom
  // domain is pointed here, at the same time as the basePath in next.config.
  metadataBase: new URL("https://youvalpolacsekcode.github.io/portfolio/"),
  title: {
    default: "Youval Polacsek, Product Engineer",
    template: "%s · Youval Polacsek",
  },
  description:
    "I find hard problems in the real world, design systems to solve them, debug through production failures, and iterate until it actually works.",
  openGraph: {
    title: "Youval Polacsek, Product Engineer",
    description:
      "Smart home hardware, an AI chief of staff, and the production failures that shaped both.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
