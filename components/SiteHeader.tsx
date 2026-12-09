"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Coins, User } from "lucide-react";
import { getLocaleDict, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

interface AuthMeUser {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

export function SiteHeader({ locale = "en" }: { locale?: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const dict = getLocaleDict(locale);
  const [user, setUser] = useState<AuthMeUser | null>(null);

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

  const currentLocale: Locale = (() => {
    const seg = pathname?.split("/")[1] || "";
    if ((SUPPORTED_LOCALES as readonly string[]).includes(seg)) {
      return seg as Locale;
    }
    return locale;
  })();

  const handleLocaleChange = (next: string) => {
    document.cookie = `sb_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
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
            width={34}
            height={34}
            className="sb-brand-mark"
          />
          <span>StampBeam</span>
        </Link>

        <nav className="sb-nav" aria-label="Primary">
          <Link href="/#studio" className="sb-nav-link">
            <span>{dict.navStudio}</span>
          </Link>
          <details style={{ position: "relative" }}>
            <summary
              className="sb-nav-link"
              style={{ listStyle: "none" }}
            >
              <span>Stamp Types</span>
              <ChevronDown size={14} aria-hidden="true" />
            </summary>
            <div className="sb-dropdown-panel">
              {[
                ["/stamps/japanese-hanko-maker", "Japanese Hanko Maker (丸印)"],
                ["/stamps/japanese-kakuin-square-seal", "Japanese Kakuin Square Seal (角印)"],
                ["/stamps/round-company-seal-generator", "Round Company Seal Generator"],
                ["/stamps/german-firmenstempel-ust-idnr", "German Firmenstempel USt-IdNr"],
                ["/stamps/french-tampon-entreprise-siret", "French Tampon Entreprise SIRET"],
                ["/stamps/rectangular-date-stamp-online", "Rectangular Date Stamp Online"],
                ["/stamps/us-llc-corporate-seal", "US LLC Corporate Seal"],
                ["/stamps/transparent-png-stamp-maker", "Transparent PNG Stamp Maker"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="sb-dropdown-item"
                >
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
            className="sb-lang-select"
          >
            {SUPPORTED_LOCALES.map((code) => (
              <option key={code} value={code}>
                {code.toUpperCase()}
              </option>
            ))}
          </select>

          {user ? (
            <Link href="/library" className="sb-credit-pill" title={user.email}>
              <Coins size={16} aria-hidden="true" />
              <span>{user.credits}</span>
            </Link>
          ) : (
            <Link href="/auth" className="sb-btn sb-btn-dark" style={{ minHeight: 38, padding: "0 14px", fontSize: 13.5 }}>
              <User size={15} aria-hidden="true" />
              <span>{dict.navSignIn}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
