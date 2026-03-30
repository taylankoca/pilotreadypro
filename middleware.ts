import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  defaultLocale,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";

const AUTH_COOKIE = "prp-auth";

const protectedPrefixes = ["/dashboard", "/quiz", "/results"];

function getLocaleFromPath(pathname: string): Locale | null {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (segment && isLocale(segment)) return segment;
  return null;
}

function pathWithoutLocale(pathname: string, locale: string): string {
  const rest = pathname.slice(`/${locale}`.length) || "/";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

function isProtectedPath(localPath: string): boolean {
  return protectedPrefixes.some(
    (p) => localPath === p || localPath.startsWith(`${p}/`),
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

  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  const locale = getLocaleFromPath(pathname);
  if (!locale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const localPath = pathWithoutLocale(pathname, locale);
  if (isProtectedPath(localPath)) {
    const token = request.cookies.get(AUTH_COOKIE);
    if (!token?.value) {
      const login = new URL(`/${locale}/login`, request.url);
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
