"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, LogOut, Trash2 } from "lucide-react";

interface SavedStamp {
  id: string;
  title: string;
  shape: string;
  preset_slug: string | null;
  r2_key: string | null;
  created_at: string;
}

interface MeUser {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

export function LibraryClient() {
  const [user, setUser] = useState<MeUser | null>(null);
  const [stamps, setStamps] = useState<SavedStamp[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = (await meRes.json()) as { user?: MeUser | null };
      setUser(meData.user ?? null);
      if (meData.user) {
        const listRes = await fetch("/api/stamps");
        const listData = (await listRes.json()) as { stamps?: SavedStamp[] };
        setStamps(listData.stamps || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/stamps?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setStamps((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("sb-auth-updated"));
    setUser(null);
    setStamps([]);
  };

  if (loading) {
    return <div className="sb-card">Loading your StampBeam library...</div>;
  }

  if (!user) {
    return (
      <div className="sb-card" style={{ textAlign: "center", padding: 36 }}>
        <h2 className="sb-h2">Sign In to Access Your Cloud Stamp Archive</h2>
        <p className="sb-lead" style={{ margin: "0 auto 18px" }}>
          Create an account or start an instant guest session to save editable draft seals and manage
          permanent one-time export credit packs (starting at $19).
        </p>
        <Link href="/auth" className="sb-btn sb-btn-primary">
          Sign In / Instant Guest
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div
        className="sb-card"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 14,
          marginBottom: 24,
        }}
      >
        <div>
          <strong style={{ fontSize: 18 }}>{user.displayName}</strong>
          <div style={{ fontSize: 14, color: "var(--sb-ink-muted)" }}>
            {user.email} • <strong>{user.credits} credits remaining</strong>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/pricing" className="sb-btn sb-btn-primary">
            Add Credits
          </Link>
          <button type="button" className="sb-btn sb-btn-secondary" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {stamps.length === 0 ? (
        <div className="sb-card" style={{ textAlign: "center", padding: 36 }}>
          <h2 className="sb-h3">No Saved Stamps Yet</h2>
          <p style={{ color: "var(--sb-ink-soft)" }}>
            Design a seal in the studio and click &ldquo;Save to Cloud Library&rdquo; to archive it
            here.
          </p>
          <Link href="/#studio" className="sb-btn sb-btn-primary">
            Open Stamp Studio
          </Link>
        </div>
      ) : (
        <div className="sb-grid-3">
          {stamps.map((item) => (
            <div key={item.id} className="sb-card">
              {item.r2_key && (
                <div
                  className="sb-canvas-stage"
                  style={{ minHeight: 180, marginBottom: 12, padding: 12 }}
                >
                  <img
                    src={`/api/storage/${item.r2_key}`}
                    alt={item.title}
                    style={{ maxHeight: 150, width: "auto" }}
                  />
                </div>
              )}
              <span className="sb-tag">{item.shape}</span>
              <h3 className="sb-h3" style={{ marginTop: 8 }}>
                {item.title}
              </h3>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--sb-ink-muted)" }}>
                Saved {new Date(item.created_at).toLocaleDateString()}
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {item.r2_key && (
                  <a
                    href={`/api/storage/${item.r2_key}`}
                    download={`${item.id}.png`}
                    className="sb-btn sb-btn-secondary"
                    style={{ flex: 1, fontSize: 14 }}
                  >
                    <Download size={14} />
                    <span>Draft PNG</span>
                  </a>
                )}
                <button
                  type="button"
                  className="sb-btn sb-btn-ghost"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete stamp"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
