"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Coins, Menu, User, X } from "lucide-react";
import { getLocaleDict, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

interface AuthMeUser {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

const STAMP_NAV_LINKS: [string, string][] = [
  ["/stamps/japanese-hanko-maker", "Japanese Hanko Maker (丸印)"],
  ["/stamps/japanese-kakuin-square-seal", "Japanese Kakuin Square Seal (角印)"],
  ["/stamps/round-company-seal-generator", "Round Company Seal Generator"],
  ["/stamps/eidas-company-seal-pdf-stamp", "EU eIDAS Company Seal & PDF Stamp"],
  ["/stamps/uk-company-seal-limited-maker", "UK Limited Company Seal Maker"],
  ["/stamps/apostille-certified-copy-stamp", "Certified True Copy / Apostille Stamp"],
  ["/stamps/chinese-company-chop-seal-maker", "Chinese Company Chop Seal (中国公章)"],
  ["/stamps/uscis-certified-translation-stamp", "USCIS Certified Translation Stamp"],
  ["/stamps/california-notary-public-stamp-template", "California Notary Public Seal"],
  ["/stamps/texas-florida-notary-stamp-maker", "Texas & Florida Notary Stamp"],
  ["/stamps/customs-eori-export-clearance-stamp", "EU EORI Customs Clearance Stamp"],
  ["/stamps/german-firmenstempel-ust-idnr", "German Firmenstempel USt-IdNr"],
  ["/stamps/french-tampon-entreprise-siret", "French Tampon Entreprise SIRET"],
  ["/stamps/rectangular-date-stamp-online", "Rectangular Date Stamp Online"],
  ["/stamps/us-llc-corporate-seal", "US LLC Corporate Seal"],
  ["/stamps/transparent-png-stamp-maker", "Transparent PNG Stamp Maker"],
];

export function SiteHeader({ locale = "en" }: { locale?: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale: Locale = (() => {
    const seg = pathname?.split("/")[1] || "";
    if ((SUPPORTED_LOCALES as readonly string[]).includes(seg)) {
      return seg as Locale;
    }
    return locale;
  })();

  const dict = getLocaleDict(currentLocale);
  const [user, setUser] = useState<AuthMeUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((data: { user?: AuthMeUser | null }) => {
        if (active) setUser(data.user ?? null);
      })
      .catch(() => {});

    const onRefresh = () => {
      fetch("/api/auth/me")
        .then((r) => (r.ok ? r.json() : { user: null }))
        .then((data: { user?: AuthMeUser | null }) => {
          if (active) setUser(data.user ?? null);
        })
        .catch(() => {});
    };

    window.addEventListener("sb-auth-updated", onRefresh);
    return () => {
      active = false;
      window.removeEventListener("sb-auth-updated", onRefresh);
    };
  }, [pathname]);

  const handleLocaleChange = (next: string) => {
    document.cookie = `sb_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
    setMenuOpen(false);
    if (next === "en") {
      router.push("/");
    } else {
      router.push(`/${next}`);
    }
  };

  return (
    <header className="sb-header">
      <div className="sb-container sb-header-inner">
        <Link href={currentLocale === "en" ? "/" : `/${currentLocale}`} className="sb-brand">
          <img
            src="/icon.svg"
            alt="StampBeam Seal"
            width={28}
            height={28}
            className="sb-brand-mark"
          />
          <span>StampBeam</span>
        </Link>

        <nav className="sb-nav" aria-label="Primary">
          <Link href="/#studio" className="sb-nav-link">
            <span>{dict.navStudio}</span>
          </Link>
          <details style={{ position: "relative" }}>
            <summary className="sb-nav-link" style={{ listStyle: "none" }}>
              <span>Stamp Types</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="sb-dropdown-panel">
              {STAMP_NAV_LINKS.map(([href, label]) => (
                <Link key={href} href={href} className="sb-dropdown-item">
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </details>
          <Link href="/pricing" className="sb-nav-link">
            <span>{dict.navPricing}</span>
          </Link>
          <Link href="/library" className="sb-nav-link">
            <span>{dict.navLibrary}</span>
          </Link>
          <Link href="/about" className="sb-nav-link">
            About
          </Link>
        </nav>

        <div className="sb-header-actions">
          <select
            aria-label="Language"
            value={currentLocale}
            onChange={(e) => handleLocaleChange(e.target.value)}
            className="sb-lang-select sb-desktop-only"
          >
            {SUPPORTED_LOCALES.map((code) => (
              <option key={code} value={code}>
                {code.toUpperCase()} · {getLocaleDict(code).nativeName}
              </option>
            ))}
          </select>

          {user ? (
            <Link href="/library" className="sb-credit-pill" title={user.email}>
              <Coins size={14} aria-hidden="true" />
              <span>{user.credits}</span>
            </Link>
          ) : (
            <Link href="/auth" className="sb-btn sb-btn-dark sb-header-cta">
              <User size={14} aria-hidden="true" />
              <span>{dict.navSignIn}</span>
            </Link>
          )}

          <button
            type="button"
            className="sb-mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sb-mobile-drawer">
          <div className="sb-container sb-mobile-drawer-inner">
            <div className="sb-mobile-links">
              <Link href="/#studio" className="sb-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navStudio}
              </Link>
              <Link href="/pricing" className="sb-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navPricing}
              </Link>
              <Link href="/library" className="sb-mobile-link" onClick={() => setMenuOpen(false)}>
                {dict.navLibrary}
              </Link>
              <Link href="/about" className="sb-mobile-link" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            </div>
            <div className="sb-mobile-subhead">Popular Stamp Templates</div>
            <div className="sb-mobile-sublinks">
              {STAMP_NAV_LINKS.slice(0, 6).map(([href, label]) => (
                <Link key={href} href={href} className="sb-mobile-sublink" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="sb-mobile-lang-row">
              <span>Language</span>
              <select
                aria-label="Mobile Language"
                value={currentLocale}
                onChange={(e) => handleLocaleChange(e.target.value)}
                className="sb-lang-select"
              >
                {SUPPORTED_LOCALES.map((code) => (
                  <option key={code} value={code}>
                    {code.toUpperCase()} · {getLocaleDict(code).nativeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
