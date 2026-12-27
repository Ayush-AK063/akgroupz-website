import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SiteExtras } from "@/components/site-extras";
import { LANG_PARTS } from "@/data/guides/types";
import { site } from "@/data/site";
import { company, JsonLd, website } from "@/lib/seo";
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
    default: `${site.name}: Websites, Mobile Apps and Digital Products`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  // Site ownership checks (Cuelinks affiliate network, 2026-12-19).
  verification: { other: { "cuelinks-verification": "VERIFY-CL-JL31VFHH" } },
  applicationName: site.name,
  // Whole descriptions and big pictures in search results and AI answers.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  // Every page brings its own title, address and share picture through pageMeta() in lib/seo.tsx; this is only for pages without one.
  openGraph: { title: site.name, description: site.description, siteName: site.name, type: "website", images: [{ url: "/og/akgroupz.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og/akgroupz.jpg"] },
};

export const viewport: Viewport = { themeColor: "#06060a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font names have to be on <html>: the theme in globals.css looks for them there.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <head>
        {/* Before anything is painted: the white theme if the visitor chose it earlier (black otherwise), and a mark that scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(d){var l=/^\\/(${LANG_PARTS})\\//.exec(location.pathname);if(l)d.lang=l[1];d.classList.add("js");try{if(localStorage.getItem("theme")==="light")d.dataset.theme="light"}catch(e){}if(location.pathname==="/"&&!location.hash&&performance.getEntriesByType("navigation")[0]?.type==="navigate")d.classList.add("later")})(document.documentElement)` }} />
      </head>
      <body>
        <JsonLd data={[company, website]} />
        <SiteExtras />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
