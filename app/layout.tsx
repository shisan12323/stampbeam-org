import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
import { ConversionAttributionClient } from "@/components/ConversionAttributionClient";
import { LiveSupportWidget } from "@/components/LiveSupportWidget";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const sbSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sb-sans",
  display: "swap",
});

const sbSerif = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sb-serif",
  display: "swap",
});

const sbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sb-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Online Stamp & Digital Seal Maker (PNG, SVG, PDF)`,
    template: `%s`,
  },
  description:
    "Design authentic company seals, Japanese Hanko & Kakuin, German Firmenstempel, French SIRET stamps, and distressed rubber stamps locally in your browser.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "StampBeam Online Stamp Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const lang = h.get("x-site-locale") || "en";
  const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
  const rawAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "").trim();
  const gaId = /^(G|AW)-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "";
  const adsId = /^AW-[0-9]+$/i.test(rawAdsId) ? rawAdsId : "";
  const primaryTagId = gaId || adsId;

  return (
    <html lang={lang} className={`${sbSans.variable} ${sbSerif.variable} ${sbMono.variable}`}>
      <body>
        {primaryTagId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`} strategy="afterInteractive" />
            <Script id="sb-gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${gaId ? `gtag('config','${gaId}');` : ""}${adsId ? `gtag('config','${adsId}');` : ""}`}</Script>
          </>
        ) : null}
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <ConversionAttributionClient />
        <main className="sb-main">{children}</main>
        <SiteFooter />
        <LiveSupportWidget />
      </body>
    </html>
  );
}
