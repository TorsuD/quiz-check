import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isValidAdminToken } from "./lib/auth";

// Guards every /admin page and /api/admin endpoint except the login page and login API.
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/admin/login" || pathname === "/api/admin/login") return NextResponse.next(); // 1

  const ok = await isValidAdminToken(request.cookies.get(ADMIN_COOKIE)?.value); // 2
  if (ok) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); //3
  }
  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url); // 4
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
