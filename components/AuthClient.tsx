"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Sparkles, UserPlus } from "lucide-react";

export function AuthClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = (await resp.json().catch(() => ({}))) as { error?: string };
      if (!resp.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }
      window.dispatchEvent(new Event("sb-auth-updated"));
      router.push("/library");
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const handleGuest = async () => {
    setBusy(true);
    setError(null);
    try {
      const resp = await fetch("/api/auth/guest", { method: "POST" });
      if (!resp.ok) {
        setError("Could not start guest session.");
        return;
      }
      window.dispatchEvent(new Event("sb-auth-updated"));
      router.push("/library");
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="sb-panel" style={{ maxWidth: 480, margin: "0 auto" }}>
      <div className="sb-field-row-2" style={{ marginBottom: 18 }}>
        <button
          type="button"
          className={`sb-pill-btn ${mode === "register" ? "sb-pill-btn-active" : ""}`}
          onClick={() => setMode("register")}
        >
          Create Account (+2 Free Credits)
        </button>
        <button
          type="button"
          className={`sb-pill-btn ${mode === "login" ? "sb-pill-btn-active" : ""}`}
          onClick={() => setMode("login")}
        >
          Sign In
        </button>
      </div>

      <form onSubmit={handleSubmit} className="sb-field-group">
        {mode === "register" && (
          <div>
            <label htmlFor="sb-auth-name" className="sb-label">
              Display Name
            </label>
            <input
              id="sb-auth-name"
              type="text"
              className="sb-input"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Studio or your name"
            />
          </div>
        )}

        <div>
          <label htmlFor="sb-auth-email" className="sb-label">
            Email Address
          </label>
          <input
            id="sb-auth-email"
            type="email"
            required
            className="sb-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label htmlFor="sb-auth-password" className="sb-label">
            Password (8+ characters)
          </label>
          <input
            id="sb-auth-password"
            type="password"
            required
            minLength={8}
            className="sb-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        {error && <div className="sb-status-banner sb-status-error">{error}</div>}

        <button type="submit" className="sb-btn sb-btn-primary" disabled={busy}>
          {mode === "register" ? <UserPlus size={16} /> : <KeyRound size={16} />}
          <span>
            {busy
              ? "Please wait..."
              : mode === "register"
                ? "Create Free Account (2 Credits)"
                : "Sign In to StampBeam"}
          </span>
        </button>
      </form>

      <div
        style={{
          marginTop: 18,
          paddingTop: 16,
          borderTop: "1px solid var(--sb-border)",
          textAlign: "center",
        }}
      >
        <p style={{ margin: "0 0 10px", fontSize: 14, color: "var(--sb-ink-soft)" }}>
          Want to export immediately without entering an email?
        </p>
        <button
          type="button"
          className="sb-btn sb-btn-secondary"
          style={{ width: "100%" }}
          disabled={busy}
          onClick={handleGuest}
        >
          <Sparkles size={16} />
          <span>Continue as Instant Guest (2 Free Credits)</span>
        </button>
      </div>
    </div>
  );
}
