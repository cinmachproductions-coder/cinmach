import { NextResponse, type NextRequest } from "next/server";

const SITE_PASSWORD = "083100";
const COOKIE_NAME = "cinmach_unlocked";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "/");
  const safeNext = next.startsWith("/") ? next : "/";

  const url = req.nextUrl.clone();

  if (password !== SITE_PASSWORD) {
    url.pathname = "/unlock";
    url.search = `?next=${encodeURIComponent(safeNext)}&error=1`;
    return NextResponse.redirect(url);
  }

  url.pathname = safeNext;
  url.search = "";
  const res = NextResponse.redirect(url);
  res.cookies.set(COOKIE_NAME, SITE_PASSWORD, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
