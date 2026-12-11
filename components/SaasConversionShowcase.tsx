"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, FileCode, Lock, ShieldCheck, Sparkles, X } from "lucide-react";

const DEMO_STEPS = [
  {
    step: "01",
    title: "Customize Ring Text, Kanji, Color & Tilt",
    badge: "6 Geometry Engines",
    previewTitle: "Real-Time Canvas & SVG Vector Studio",
    lines: ["Circular · Oval · Rect/Date · Hanko 丸印 · Kakuin 角印", "Authentic Vermilion, Cobalt, Sumi & Custom Hex Inks", "Deterministic Micro-Distressed Ink Texture (0–100%)"],
  },
  {
    step: "02",
    title: "Preview Transparent Proof Before Buying",
    badge: "0 Bytes Uploaded",
    previewTitle: "Browser-Local Proofing · Zero Account Needed",
    lines: ["✓ Inspect Exact Curved Typography & Ring Spacing", "✓ Download Free Watermarked Draft PNG Anytime", "✓ Your Seal Settings Auto-Save Across Checkout"],
  },
  {
    step: "03",
    title: "Unlock 600 DPI PNG, Laser SVG & PDF Stamping",
    badge: "One-Time From $19",
    previewTitle: "Contract, Print & Engraving Deliverables",
    lines: ["✓ Clean 300/600 DPI Alpha-Transparent PNG", "✓ Mathematical Vector SVG for Rubber Laser Shops", "✓ Stamp Existing Contract PDFs Locally in 1 Click"],
  },
];

export function SaasConversionShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % DEMO_STEPS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const current = DEMO_STEPS[active];

  return (
    <section className="sb-section" style={{ paddingTop: 28, paddingBottom: 28 }} aria-label="Stamp workflow and buyout comparison">
      <div className="sb-container sb-cro-band">
        <div className="sb-trust-strip">
          <div className="sb-trust-item">
            <FileCode size={15} color="#c42b23" aria-hidden="true" />
            <span><strong>True 600 DPI PNG &amp; Vector SVG</strong> — Laser Ready</span>
          </div>
          <div className="sb-trust-item">
            <Lock size={15} color="#166534" aria-hidden="true" />
            <span><strong>0 Bytes Uploaded</strong> — Local PDF Contract Stamping</span>
          </div>
          <div className="sb-trust-item">
            <ShieldCheck size={15} color="#c42b23" aria-hidden="true" />
            <span><strong>7-Day Money-Back Guarantee</strong> — Zero Risk</span>
          </div>
          <div className="sb-trust-item">
            <Sparkles size={15} color="#166534" aria-hidden="true" />
            <span><strong>$19 One-Time (15 Seals)</strong> — No Monthly Fee</span>
          </div>
        </div>

        <div className="sb-cro-grid">
          <div className="sb-demo-card">
            <div className="sb-demo-head">
              <span className="sb-tag">Interactive 3-Step Studio</span>
              <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>Free Draft Proof → Clean 600 DPI Kit</span>
            </div>
            <div className="sb-demo-tabs" role="tablist">
              {DEMO_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={`sb-demo-tab ${active === idx ? "sb-demo-tab-active" : ""}`}
                  onClick={() => setActive(idx)}
                >
                  <span className="sb-demo-num">{s.step}</span>
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
            <div className="sb-demo-screen">
              <div className="sb-demo-screen-bar">
                <span className="sb-demo-dot" />
                <span className="sb-demo-dot" />
                <span className="sb-demo-dot" />
                <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 700, color: "#f8fafc" }}>{current.previewTitle}</span>
                <span className="sb-demo-pill">{current.badge}</span>
              </div>
              <div className="sb-demo-lines">
                {current.lines.map((line) => (
                  <div key={line} className="sb-demo-line">
                    <CheckCircle2 size={14} color="#f87171" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sb-compare-card">
            <div className="sb-demo-head">
              <span className="sb-tag" style={{ background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" }}>One-Time Ownership</span>
              <span style={{ fontSize: 12, color: "#166534", fontWeight: 700 }}>Beats $25–$45/stamp shops</span>
            </div>
            <h3 className="sb-h3" style={{ margin: "6px 0 12px" }}>
              StampBeam ($19 Once) vs. Single-Use Stamp Shops &amp; Monthly Apps
            </h3>
            <div className="sb-compare-table">
              <div className="sb-compare-row sb-compare-header">
                <span>Feature</span>
                <span>StampBeam ($19 Once)</span>
                <span>Typical Online Makers</span>
              </div>
              <div className="sb-compare-row">
                <span>Total Cost</span>
                <span className="sb-ok"><Check size={14} aria-hidden="true" /> 15 clean seals for $19</span>
                <span className="sb-no"><X size={14} aria-hidden="true" /> $10–$29 per single SVG</span>
              </div>
              <div className="sb-compare-row">
                <span>PDF Contract Stamping</span>
                <span className="sb-ok"><Check size={14} aria-hidden="true" /> Built-in local pdf-lib</span>
                <span className="sb-no"><X size={14} aria-hidden="true" /> Extra $15/mo PDF editor</span>
              </div>
              <div className="sb-compare-row">
                <span>Global Seal Standards</span>
                <span className="sb-ok"><Check size={14} aria-hidden="true" /> Hanko, EU, Notary, eIDAS</span>
                <span className="sb-no"><X size={14} aria-hidden="true" /> Basic circles only</span>
              </div>
              <div className="sb-compare-row">
                <span>Billing Lock-In</span>
                <span className="sb-ok"><Check size={14} aria-hidden="true" /> Zero subscription ever</span>
                <span className="sb-no"><X size={14} aria-hidden="true" /> Auto-renewing plan</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
