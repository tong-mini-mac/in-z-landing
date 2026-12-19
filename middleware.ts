import { NextRequest, NextResponse } from "next/server";

const STUDIO_HOSTS = new Set(["studio.inz.lol", "www.studio.inz.lol"]);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  if (!STUDIO_HOSTS.has(host)) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Unify studio.inz.lol with the main portfolio at www.inz.lol.
  const target = new URL(pathname === "/studio" ? "/" : pathname, "https://www.inz.lol");
  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
