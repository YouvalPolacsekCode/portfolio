import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono, IBM_Plex_Sans_Hebrew } from "next/font/google";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Motion } from "@/components/site/Motion";
import { ME, SITE_URL } from "@/lib/site";
import "./globals.css";

const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-Variable.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/Switzer-VariableItalic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const plexHebrew = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew"],
  weight: ["400", "500", "600"],
  variable: "--font-hebrew",
  display: "swap",
  preload: false,
});

const DESCRIPTION =
  "Youval Polacsek: technology leader across solutions engineering, product management and engineering leadership, and independent builder of AI agents, apps, integrations and connected hardware. Available for client projects.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Youval Polacsek · Product builder for AI agents, apps and integrations",
    template: "%s · Youval Polacsek Works",
  },
  description: DESCRIPTION,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Youval Polacsek Works",
    title: "Youval Polacsek Works",
    description: DESCRIPTION,
    images: [{ url: "og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  authors: [{ name: ME.name, url: SITE_URL }],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeece7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: ME.name,
  url: SITE_URL,
  jobTitle: "Customer Solutions Engineering team lead; independent product builder",
  sameAs: [ME.github, ME.linkedin].filter(Boolean),
  image: `${SITE_URL}/media/about/portrait-800.webp`,
  knowsAbout: ["Product development", "AI agents", "Web and mobile apps", "API integrations", "Solutions engineering", "Product management", "Smart home hardware", "Hebrew RTL software"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${switzer.variable} ${plexMono.variable} ${plexHebrew.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Motion>{children}</Motion>
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
