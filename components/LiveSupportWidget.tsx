"use client";

import { useState } from "react";
import { HelpCircle, Mail, MessageSquare, ShieldCheck, X } from "lucide-react";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const QUICK_ANSWERS: Array<{ q: string; a: string }> = [
  {
    q: "Is StampBeam a recurring monthly subscription?",
    a: "Never. Every pack (starting at $19 one-time for 15 clean seal exports) never expires and never auto-renews.",
  },
  {
    q: "Can I use the Vector SVG with a physical rubber stamp laser engraver?",
    a: "Yes. Every Pro Vector SVG outputs clean mathematical rings, curved text paths, and crisp borders ready for physical stamp shops and PDF signing.",
  },
  {
    q: "Are my confidential contracts uploaded when I stamp a PDF?",
    a: "Zero bytes uploaded. Both the seal renderer and the direct PDF contract stamper run 100% locally inside your browser tab via pdf-lib.",
  },
  {
    q: "What if the seal format doesn't fit my requirements?",
    a: "Every pack carries a 7-Day 100% Money-Back Guarantee. Email your order ID to support@stampbeam.org for a prompt refund.",
  },
];

export function LiveSupportWidget() {
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(0);
  const [note, setNote] = useState("");

  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} Seal & Order Support`)}&body=${encodeURIComponent(
    note.trim() || "Hi StampBeam team, I have a question about my digital seal:"
  )}`;

  return (
    <div className="sb-support-root">
      {open && (
        <div className="sb-support-drawer" role="dialog" aria-label="StampBeam Help and Support">
          <div className="sb-support-head">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800, fontSize: 14.5 }}>
                <span className="sb-online-dot" aria-hidden="true" />
                <span>{SITE_NAME} Concierge</span>
              </div>
              <div style={{ fontSize: 12, color: "#cbd5e1" }}>Instant answers · 7-Day Money-Back Guarantee</div>
            </div>
            <button type="button" className="sb-support-close" aria-label="Close support panel" onClick={() => setOpen(false)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="sb-support-body">
            <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
              Quick Answers
            </div>
            <div style={{ display: "grid", gap: 6, marginBottom: 14 }}>
              {QUICK_ANSWERS.map((item, i) => {
                const active = selectedIdx === i;
                return (
                  <div key={item.q} className="sb-support-qa">
                    <button type="button" className="sb-support-q" onClick={() => setSelectedIdx(active ? null : i)}>
                      <HelpCircle size={14} aria-hidden="true" style={{ flexShrink: 0, color: "#c42b23" }} />
                      <span>{item.q}</span>
                    </button>
                    {active && <p className="sb-support-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            <div className="sb-support-compose">
              <label htmlFor="sb-support-note" style={{ fontSize: 12, fontWeight: 700, color: "#14161b", display: "block", marginBottom: 6 }}>
                Need custom jurisdiction help or billing assistance?
              </label>
              <textarea
                id="sb-support-note"
                rows={2}
                className="sb-input"
                style={{ fontSize: 13, minHeight: 56 }}
                placeholder="Ask about Notary/Hanko layout, laser SVG, or order ID..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <a href={mailHref} className="sb-btn sb-btn-primary" style={{ width: "100%", marginTop: 8, textDecoration: "none", fontSize: 13 }}>
                <Mail size={14} aria-hidden="true" />
                <span>Email Support ({CONTACT_EMAIL})</span>
              </a>
            </div>

            <div style={{ marginTop: 10, fontSize: 11.5, color: "#64748b", display: "flex", alignItems: "center", gap: 5 }}>
              <ShieldCheck size={13} color="#166534" aria-hidden="true" />
              <span>Independent seal design software · Not a government notary or CA authority.</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="sb-support-fab"
        aria-label={open ? "Close help widget" : "Open help and support"}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageSquare size={18} aria-hidden="true" />
        <span>{open ? "Close Help" : "Help & Support"}</span>
      </button>
    </div>
  );
}
