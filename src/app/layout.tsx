import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SiteExtras } from "@/components/site-extras";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Only some pages use these two, so they are fetched when a page needs them, not ahead of everything else.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Websites, apps & digital products`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  // Site ownership checks (Cuelinks affiliate network, 2026-12-19).
  verification: { other: { "cuelinks-verification": "VERIFY-CL-JL31VFHH" } },
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
};

export const viewport: Viewport = { themeColor: "#06060a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font names have to be on <html>: the theme in globals.css looks for them there.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <head>
        {/* Before anything is painted: the white theme if the visitor chose it earlier (black otherwise), and a mark that scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(d){d.classList.add("js");try{if(localStorage.getItem("theme")==="light")d.dataset.theme="light"}catch(e){}if(location.pathname==="/"&&!location.hash&&performance.getEntriesByType("navigation")[0]?.type==="navigate")d.classList.add("later")})(document.documentElement)` }} />
      </head>
      <body>
        <SiteExtras />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
