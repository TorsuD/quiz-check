import { cookies } from "next/headers";
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, checkPassword, expectedAdminToken } from "@/lib/auth";

export async function POST(request: Request) {
  if (!process.env.ADMIN_PASSWORD) {
    return Response.json({ error: "ADMIN_PASSWORD is not configured on the server." }, { status: 500 });
  }
  const body = (await request.json().catch(() => ({}))) as { password?: unknown; researcher?: unknown };
  const password = typeof body.password === "string" ? body.password : "";
  // "Continue as researcher" demo bypass (for reviewers). Set DISABLE_RESEARCHER_BYPASS=true to turn it off.
  const bypass = body.researcher === true && process.env.DISABLE_RESEARCHER_BYPASS !== "true";
  if (!bypass && !(await checkPassword(password))) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }
  const token = (await expectedAdminToken())!;
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
  return Response.json({ ok: true });
}
