"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play, ShieldCheck, Star, X } from "lucide-react";

const SB_CRO_LOCALE: Record<
  string,
  {
    dpi: string;
    dpiSub: string;
    guarantee: string;
    guaranteeSub: string;
    zeroUpload: string;
    zeroSub: string;
    oneTime: string;
    oneTimeSub: string;
    demoPill: string;
    draftUnlock: string;
    tryAbove: string;
    seePacks: string;
    whySwitch: string;
    compareTitle: string;
    feedbackLead: string;
    feedbackSub: string;
  }
> = {
  de: {
    dpi: "600 DPI + Laser-SVG",
    dpiSub: "Echte Alpha-Transparenz",
    guarantee: "7-Tage-Garantie",
    guaranteeSub: "100 % Geld-zurück-Schutz",
    zeroUpload: "0 Bytes hochgeladen",
    zeroSub: "Lokale HTML5-Canvas-Engine",
    oneTime: "Einmalig ab $19",
    oneTimeSub: "15 Stempel · Gewerbliche Rechte",
    demoPill: "Live-Produktdemo (Ohne Anmeldung)",
    draftUnlock: "Gratis Entwurf → $19 ohne Wasserzeichen",
    tryAbove: "Studio oben gratis testen oder dauerhafte Credits sichern:",
    seePacks: "Einmal-Pakete ab $19 ansehen",
    whySwitch: "Warum Teams auf Einmalzahlung umsteigen",
    compareTitle: "StampBeam Einmal-Paket vs. Stempelshop & Abo-Apps",
    feedbackLead: "Verifiziertes Nutzer-Feedback",
    feedbackSub: "Bewerten Sie die Exportqualität nach dem Test (keine erfundenen Bewertungen).",
  },
  fr: {
    dpi: "600 DPI + SVG Laser",
    dpiSub: "Transparence alpha réelle",
    guarantee: "Garantie 7 jours",
    guaranteeSub: "Satisfait ou remboursé à 100 %",
    zeroUpload: "0 octet envoyé",
    zeroSub: "Moteur Canvas local navigateur",
    oneTime: "Achat unique dès 19 $",
    oneTimeSub: "15 tampons · Droits commerciaux",
    demoPill: "Démo produit en direct (Sans compte)",
    draftUnlock: "Brouillon gratuit → 19 $ sans filigrane",
    tryAbove: "Testez l'atelier ci-dessus gratuitement ou prenez un pack permanent :",
    seePacks: "Voir les packs dès 19 $",
    whySwitch: "Pourquoi les équipes choisissent l'achat unique",
    compareTitle: "StampBeam Achat Unique vs Tampons Physiques & Abonnements",
    feedbackLead: "Avis vérifiés transparents",
    feedbackSub: "Notez la précision de votre export après essai (zéro avis fabriqué).",
  },
  es: {
    dpi: "600 DPI + SVG Láser",
    dpiSub: "Transparencia alpha real",
    guarantee: "Garantía 7 días",
    guaranteeSub: "Devolución 100 % garantizada",
    zeroUpload: "0 bytes subidos",
    zeroSub: "Motor Canvas local en navegador",
    oneTime: "Pago único desde $19",
    oneTimeSub: "15 sellos · Licencia comercial",
    demoPill: "Demo en vivo (Sin registro)",
    draftUnlock: "Borrador gratis → $19 limpio",
    tryAbove: "Prueba el estudio arriba gratis o compra créditos permanentes:",
    seePacks: "Ver paquetes desde $19",
    whySwitch: "Por qué los equipos eligen pago único",
    compareTitle: "StampBeam Pago Único vs Imprentas y Apps Mensuales",
    feedbackLead: "Opiniones verificadas transparentes",
    feedbackSub: "Valora tu exportación tras probar el estudio (cero reseñas falsas).",
  },
  it: {
    dpi: "600 DPI + SVG Laser",
    dpiSub: "Trasparenza alpha reale",
    guarantee: "Garanzia 7 giorni",
    guaranteeSub: "Rimborso 100 % garantito",
    zeroUpload: "0 byte caricati",
    zeroSub: "Motore HTML5 Canvas locale",
    oneTime: "Una tantum da $19",
    oneTimeSub: "15 timbri · Licenza commerciale",
    demoPill: "Demo dal vivo (Senza account)",
    draftUnlock: "Bozza gratis → $19 pulito",
    tryAbove: "Prova lo studio qui sopra gratis oppure acquista crediti permanenti:",
    seePacks: "Vedi pacchetti da $19",
    whySwitch: "Perché i team scelgono l'acquisto una tantum",
    compareTitle: "StampBeam Una Tantum vs Timbrifici & App in Abbonamento",
    feedbackLead: "Feedback verificato trasparente",
    feedbackSub: "Valuta la precisione del tuo export dopo la prova (zero recensioni finte).",
  },
  pl: {
    dpi: "600 DPI + Laser SVG",
    dpiSub: "Prawdziwa przezroczystość alpha",
    guarantee: "Gwarancja 7 dni",
    guaranteeSub: "100 % zwrotu środków",
    zeroUpload: "0 bajtów wysyłki",
    zeroSub: "Lokalny silnik Canvas w przeglądarce",
    oneTime: "Jednorazowo od $19",
    oneTimeSub: "15 pieczątek · Licencja komercyjna",
    demoPill: "Demo na żywo (Bez rejestracji)",
    draftUnlock: "Darmowy szkic → $19 bez znaku wodnego",
    tryAbove: "Przetestuj generator powyżej za darmo lub kup stałe kredyty:",
    seePacks: "Zobacz pakiety od $19",
    whySwitch: "Dlaczego zespoły wybierają płatność jednorazową",
    compareTitle: "StampBeam Płatność Jednorazowa vs Abonamenty",
    feedbackLead: "Zweryfikowane opinie użytkowników",
    feedbackSub: "Oceń jakość eksportu po teście (zero fałszywych opinii).",
  },
};

export function SaasConversionShowcase({ locale = "en" }: { locale?: string } = {}) {
  const t = SB_CRO_LOCALE[locale];
  const [ratingStats, setRatingStats] = useState<{ count: number; average: number; showBadge: boolean } | null>(null);
  const [selectedStar, setSelectedStar] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    void fetch("/api/feedback", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number; average?: number; showBadge?: boolean } | null) => {
        if (d && typeof d.count === "number") {
          setRatingStats({ count: d.count, average: Number(d.average || 0), showBadge: Boolean(d.showBadge) });
        }
      })
      .catch(() => undefined);
  }, []);

  const submitRating = async () => {
    if (selectedStar < 1) return;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: selectedStar, comment, pagePath: window.location.pathname }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Ignore network hiccup
    }
  };

  return (
    <section className="sb-cro-band" aria-label="Live product walkthrough and value comparison">
      <div className="sb-trust-strip">
        <div className="sb-trust-item">
          <ShieldCheck size={15} color="#c42b23" aria-hidden="true" />
          <span><strong>{t?.dpi || "600 DPI + Laser SVG"}</strong> — {t?.dpiSub || "True Alpha Transparency"}</span>
        </div>
        <div className="sb-trust-item">
          <ShieldCheck size={15} color="#c42b23" aria-hidden="true" />
          <span><strong>{t?.guarantee || "7-Day Guarantee"}</strong> — {t?.guaranteeSub || "100% Money-Back Protection"}</span>
        </div>
        <div className="sb-trust-item">
          <ShieldCheck size={15} color="#c42b23" aria-hidden="true" />
          <span><strong>{t?.zeroUpload || "0 Bytes Uploaded"}</strong> — {t?.zeroSub || "Local HTML5 Canvas Engine"}</span>
        </div>
        <div className="sb-trust-item">
          <ShieldCheck size={15} color="#c42b23" aria-hidden="true" />
          <span><strong>{t?.oneTime || "One-Time From $19"}</strong> — {t?.oneTimeSub || "15 Seals · Commercial Rights"}</span>
        </div>
      </div>

      <div className="sb-cro-grid">
        {/* Left: Real Recorded Looping Product Walkthrough */}
        <div className="sb-demo-card">
          <div className="sb-demo-head">
            <span className="beh-live-pill"><Play size={11} aria-hidden="true" /> {t?.demoPill || "Live Product Demo (No Signup Needed)"}</span>
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{t?.draftUnlock || "Free Draft → $19 Clean Unlock"}</span>
          </div>
          <figure className="beh-demo-video-frame" style={{ margin: "10px 0 12px" }}>
            <img
              src="/demo/walkthrough.webp"
              alt="Live 3-Step Walkthrough · Customize Seal & Ink → Check Alpha Canvas → 600 DPI PNG & SVG"
              width={880}
              height={564}
              loading="lazy"
            />
            <figcaption className="beh-demo-caption">Live 3-Step Walkthrough · Customize Seal & Ink → Check Alpha Canvas → 600 DPI PNG & SVG</figcaption>
          </figure>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12.5, color: "#475569", fontWeight: 600 }}>
              {t?.tryAbove || "Try the live workbench above free, or grab permanent one-time credits:"}
            </span>
            <Link href="/pricing" className="beh-inline-cta">
              <span>{t?.seePacks || "See $19 One-Time Packs"}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: One-Time Buyout vs. Monthly Competitor Comparison */}
        <div className="sb-compare-card">
          <div className="sb-demo-head">
            <span className="beh-save-pill">{t?.whySwitch || "Why Teams Switch to One-Time"}</span>
            <span style={{ fontSize: 12, color: "#047857", fontWeight: 800 }}>Instant · No Shipping Wait</span>
          </div>
          <h3 style={{ margin: "8px 0 12px", fontSize: "1.12rem", fontWeight: 800 }}>
            {t?.compareTitle || "StampBeam One-Time Pack vs. Physical Shops & Monthly Apps"}
          </h3>
          <div className="sb-compare-table">
            <div className="sb-compare-row sb-compare-header">
              <span>Feature</span>
              <span>StampBeam ($19 Once)</span>
              <span>Physical Stamp / Monthly Apps</span>
            </div>
            <div className="sb-compare-row">
              <span>Delivery & Cost</span>
              <span className="sb-ok"><Check size={14} aria-hidden="true" /> Instant download · $19 for 15 seals</span>
              <span className="sb-no"><X size={14} aria-hidden="true" /> $35–$65 per physical stamp + days</span>
            </div>
            <div className="sb-compare-row">
              <span>Formats Included</span>
              <span className="sb-ok"><Check size={14} aria-hidden="true" /> 600 DPI PNG + Vector SVG + PDF Stamp</span>
              <span className="sb-no"><X size={14} aria-hidden="true" /> Extra upsells per file format</span>
            </div>
            <div className="sb-compare-row">
              <span>Privacy & Security</span>
              <span className="sb-ok"><Check size={14} aria-hidden="true" /> 100% browser-local canvas rendering</span>
              <span className="sb-no"><X size={14} aria-hidden="true" /> Server upload & watermarks</span>
            </div>
            <div className="sb-compare-row">
              <span>Renewal Risk</span>
              <span className="sb-ok"><Check size={14} aria-hidden="true" /> Permanent one-time buyout</span>
              <span className="sb-no"><X size={14} aria-hidden="true" /> Auto-renewing monthly billing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Verified Exporter Feedback Strip (Zero Fake Stars — Only Displays Score After Real Ratings) */}
      <div className="beh-rating-bar">
        <div className="beh-rating-info">
          <ShieldCheck size={16} color="#047857" aria-hidden="true" />
          {ratingStats?.showBadge ? (
            <span>
              <strong>{ratingStats.average} / 5.0</strong> from <strong>{ratingStats.count}</strong> verified user ratings · 7-Day 100% Refund Guarantee
            </span>
          ) : (
            <span>
              <strong>Transparent Verified Feedback</strong> — Rate your export accuracy after trying the studio (zero fabricated reviews).
            </span>
          )}
        </div>
        {submitted ? (
          <span className="beh-rating-thanks">✓ Thank you! Your verified rating has been recorded.</span>
        ) : (
          <div className="beh-rating-controls">
            <div className="beh-stars" role="radiogroup" aria-label="Rate your experience from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  className={`beh-star-btn ${selectedStar >= star ? "beh-star-on" : ""}`}
                  onClick={() => setSelectedStar(star)}
                >
                  <Star size={15} fill={selectedStar >= star ? "#f59e0b" : "none"} color={selectedStar >= star ? "#f59e0b" : "#94a3b8"} />
                </button>
              ))}
            </div>
            {selectedStar > 0 && (
              <>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Optional 1-line note..."
                  className="beh-rating-input"
                  maxLength={180}
                />
                <button type="button" className="beh-rating-submit" onClick={() => void submitRating()}>
                  Submit
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
