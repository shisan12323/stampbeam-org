import type { Metadata } from "next";
import { LibraryClient } from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "My Stamp Library | StampBeam",
  description: "View, download, and manage your saved digital seals and rubber stamps.",
  robots: { index: false, follow: false },
};

export default function LibraryPage() {
  return (
    <section className="sb-section">
      <div className="sb-container">
        <h1 className="sb-h1">Cloud Stamp Library</h1>
        <p className="sb-lead">
          Manage your archived StampBeam designs, re-download transparent PNG assets, and track your
          export credit balance.
        </p>
        <LibraryClient />
      </div>
    </section>
  );
}
