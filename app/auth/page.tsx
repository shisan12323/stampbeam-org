import type { Metadata } from "next";
import { AuthClient } from "@/components/AuthClient";

export const metadata: Metadata = {
  title: "Sign In or Create Account | StampBeam",
  description: "Access your StampBeam cloud library and permanent one-time seal export credits.",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return (
    <section className="sb-section">
      <div className="sb-container">
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div className="sb-badge">Free Watermarked Drafts · Permanent Packs From $19</div>
          <h1 className="sb-h1">Sign In to StampBeam</h1>
          <p className="sb-lead" style={{ margin: "0 auto" }}>
            Save editable stamp templates to Cloudflare D1 &amp; R2 and export 300/600 DPI transparent
            PNG, Vector SVG, and print-ready PDF files.
          </p>
        </div>

        <AuthClient />
      </div>
    </section>
  );
}
