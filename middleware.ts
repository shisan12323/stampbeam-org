import { NextResponse, type NextRequest } from "next/server";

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

  const response = NextResponse.next();

  if (
    host.endsWith(".workers.dev") ||
    request.nextUrl.pathname.startsWith("/library") ||
    request.nextUrl.pathname.startsWith("/auth")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon\\.svg|og/).*)"],
};
