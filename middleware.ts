import { NextResponse, type NextRequest } from "next/server";

const LOCALE_PREFIXES = new Set([
  "de", "fr", "es", "it", "pl", "nl", "sv", "nb", "da", "fi", "ja", "pt",
]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || request.nextUrl.hostname || "")
    .toLowerCase()
    .split(":")[0];

  if (host === "stampbeam.org") {
    const target = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      "https://www.stampbeam.org"
    );
    return NextResponse.redirect(target, 301);
  }

  const pathname = request.nextUrl.pathname;
  const firstSeg = pathname.split("/")[1]?.toLowerCase() || "";
  const detectedLocale = LOCALE_PREFIXES.has(firstSeg) ? firstSeg : "en";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", detectedLocale);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set("Content-Language", detectedLocale);

  if (
    host.endsWith(".workers.dev") ||
    pathname.startsWith("/library") ||
    pathname.startsWith("/auth")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon\\.svg|og/).*)"],
};
