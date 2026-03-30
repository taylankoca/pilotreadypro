"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const AUTH_COOKIE = "prp-auth";

function safeCallback(callbackUrl: string | null, locale: string): string {
  if (!callbackUrl || !callbackUrl.startsWith("/")) {
    return `/${locale}/dashboard`;
  }
  try {
    const url = new URL(callbackUrl, "http://localhost");
    if (!url.pathname.startsWith(`/${locale}/`)) {
      return `/${locale}/dashboard`;
    }
    return `${url.pathname}${url.search}`;
  } catch {
    return `/${locale}/dashboard`;
  }
}

export async function loginAction(locale: string, formData: FormData) {
  const callbackUrl = safeCallback(
    formData.get("callbackUrl") as string | null,
    locale,
  );
  const jar = await cookies();
  jar.set(AUTH_COOKIE, "1", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production",
  });
  redirect(callbackUrl);
}

export async function logoutAction(locale: string) {
  const jar = await cookies();
  jar.delete(AUTH_COOKIE);
  redirect(`/${locale}`);
}
