import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sb-section">
      <div className="sb-container" style={{ textAlign: "center", padding: "48px 0" }}>
        <div className="sb-badge">404 • Page Not Found</div>
        <h1 className="sb-h1">This Stamp Impression Wasn&apos;t Found</h1>
        <p className="sb-lead" style={{ margin: "0 auto 24px" }}>
          The page you requested may have moved. Head back to the live StampBeam studio or browse our
          28 ready-to-customize stamp templates.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link href="/" className="sb-btn sb-btn-primary">
            Open Stamp Studio
          </Link>
          <Link href="/#templates" className="sb-btn sb-btn-secondary">
            Browse Templates
          </Link>
        </div>
      </div>
    </section>
  );
}
