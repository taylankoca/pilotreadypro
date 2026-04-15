"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import type { AuthResponse } from "@/lib/api/types";
import { getApiBaseUrl } from "@/lib/api/env";
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/auth/cookies";

function safeCallback(callbackUrl: string | null): string {
  if (!callbackUrl || !callbackUrl.startsWith("/")) {
    return "/dashboard";
  }
  try {
    const url = new URL(callbackUrl, "http://localhost");
    return `${url.pathname}${url.search}`;
  } catch {
    return "/dashboard";
  }
}

function cookieMaxAgeSeconds(body: AuthResponse): number {
  if (typeof body.expires_in === "number" && body.expires_in > 0) {
    return body.expires_in;
  }
  return 60 * 60 * 24 * 7;
}

export async function loginAction(formData: FormData) {
  const callbackUrl = safeCallback(formData.get("callbackUrl") as string | null);
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const jar = await cookies();

  if (!email || !password) {
    redirect(
      `/login?error=missing&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  const res = await fetch(`${getApiBaseUrl()}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    redirect(
      `/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  const body = (await res.json()) as AuthResponse;
  if (!body.access_token) {
    redirect(
      `/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  const maxAge = cookieMaxAgeSeconds(body);
  const secure = process.env.NODE_ENV === "production";

  jar.set(ACCESS_TOKEN_COOKIE, body.access_token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge,
    secure,
  });

  if (body.refresh_token) {
    jar.set(REFRESH_TOKEN_COOKIE, body.refresh_token, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      secure,
    });
  }

  redirect(callbackUrl);
}

export async function logoutAction() {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;

  if (token) {
    try {
      await fetch(`${getApiBaseUrl()}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
    } catch {
      /* süreçe devam */
    }
  }

  jar.delete(ACCESS_TOKEN_COOKIE);
  jar.delete(REFRESH_TOKEN_COOKIE);
  redirect("/");
}

export async function forgotPasswordAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) {
    redirect("/forgot-password?error=missing");
  }

  await fetch(`${getApiBaseUrl()}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email }),
  });

  redirect("/forgot-password?sent=1");
}
