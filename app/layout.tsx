import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FAF8FF",
};

const SITE_URL = "https://mangalam0015k.in";
const OG_DESCRIPTION =
  "I turn manual work into systems that run themselves. Ferry, multi-agent AI pipelines, and 100+ students mentored.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/fevicon.ico" },
    ],
  },
  title: "Mangalam Kumar — Full-Stack Software Engineer · Senior Associate",
  description:
    "Full-Stack Software Engineer and Senior Associate at Kalvium. Architected Ferry to scale interview operations across ~7,500 candidates, and builds distributed web platforms and multi-agent AI pipelines.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Mangalam Kumar",
    title: "Mangalam Kumar — Full-Stack Software Engineer · Senior Associate",
    description: OG_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "Mangalam Kumar — Full-Stack Software Engineer",
    description: OG_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        {/* Apply the saved (or OS-preferred) theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme"),ok=["violet","midnight","terminal","sunset","ocean"];if(ok.indexOf(t)<0)t=matchMedia("(prefers-color-scheme: dark)").matches?"midnight":"violet";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="font-sans bg-paper text-ink min-h-screen overflow-x-clip antialiased">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-sm font-mono text-xs uppercase tracking-[0.06em]"
        >
          Skip to content
        </a>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mangalam Kumar",
              url: SITE_URL,
              jobTitle: "Full-Stack Software Engineer",
              worksFor: { "@type": "Organization", name: "Kalvium" },
              sameAs: [
                "https://github.com/Abhi0049k",
                "https://www.linkedin.com/in/mangalam-kumar/",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
