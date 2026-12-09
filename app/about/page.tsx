import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About StampBeam — Browser-Local Digital Seal & Rubber Stamp Studio",
  description:
    "Learn how StampBeam crafts high-precision company seals, Japanese Hanko & Kakuin, European tax-ID stamps, and distressed vector rubber stamps directly in your browser.",
  alternates: { canonical: canonicalUrl("/about") },
  openGraph: {
    title: "About StampBeam",
    description:
      "Browser-local vector & ink stamp studio for corporate seals, Asian Hanko/Kakuin, and print-ready rubber stamps.",
    url: canonicalUrl("/about"),
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "About StampBeam" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/about.png"],
  },
};

export default function AboutPage() {
  return (
    <section className="sb-section">
      <div className="sb-container">
        <div className="sb-badge">Editorial Craft • Local Privacy</div>
        <h1 className="sb-h1">About StampBeam</h1>
        <p className="sb-lead">
          StampBeam is a browser-local digital seal and rubber-stamp design studio built for
          businesses, notaries, studios, and print shops around the world.
        </p>

        <div className="sb-grid-2" style={{ gap: 28, alignItems: "start", marginTop: 24 }}>
          <div className="sb-prose">
            <h2>Why We Built StampBeam</h2>
            <p>
              Creating a crisp circular company seal, a traditional vertical Japanese Hanko, or a
              structured German Firmenstempel used to require desktop vector software or uploading
              sensitive corporate registration numbers to slow server-side tools.
            </p>
            <p>
              StampBeam moves the entire geometry and ink-grain engine directly into your browser
              using HTML5 Canvas and mathematical SVG paths. Every border ring, curved arc, and
              distressed paper speckle updates immediately on your device.
            </p>

            <h2>Global Seal Traditions, One Workbench</h2>
            <p>
              We maintain 28 specialized templates spanning North American LLC &amp; Notary seals,
              Japanese Maruin &amp; Kakuin, Korean Dojang, German USt-IdNr, French SIRET/RCS,
              Spanish CIF, Brazilian CNPJ, and creative retail packaging stamps.
            </p>

            <h2>Contact &amp; Support</h2>
            <p>
              Have a template request or billing question? Reach the StampBeam team at{" "}
              <a
                href="mailto:support@stampbeam.org"
                style={{ color: "var(--sb-vermilion)", textDecoration: "underline" }}
              >
                support@stampbeam.org
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" style={{ color: "var(--sb-vermilion)", textDecoration: "underline" }}>
                Contact page
              </Link>
              .
            </p>
          </div>

          <figure className="sb-og-figure">
            <img src="/og/about.png" alt="About StampBeam Studio" width={1200} height={630} />
            <figcaption className="sb-og-caption">
              StampBeam — precision digital seals &amp; vector stamps crafted in your browser.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
