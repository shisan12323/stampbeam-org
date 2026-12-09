export const SITE_NAME = "StampBeam";
export const SITE_DOMAIN = "stampbeam.org";
export const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "") || "https://www.stampbeam.org";
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "support@stampbeam.org";

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean}`;
}
