import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

const protectedPrefixes = [
  "/dashboard",
  "/quiz",
  "/results",
  "/exam-history",
  "/profile",
  "/settings",
];

function isProtectedPath(pathname: string): boolean {
  return protectedPrefixes.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  if (/\.(ico|png|jpg|jpeg|gif|svg|webp|txt|xml)$/i.test(pathname)) {
    return NextResponse.next();
  }

  if (isProtectedPath(pathname)) {
    const token = request.cookies.get(ACCESS_TOKEN_COOKIE);
    if (!token?.value) {
      const login = new URL("/login", request.url);
      login.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(login);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
