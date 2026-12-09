import type { Metadata } from "next";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Online Stamp & Digital Seal Maker (PNG, SVG, PDF)`,
    template: `%s`,
  },
  description:
    "Design authentic company seals, Japanese Hanko & Kakuin, German Firmenstempel, French SIRET stamps, and distressed rubber stamps locally in your browser.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <main className="sb-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
