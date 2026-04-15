"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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

function cookieMaxAgeSeconds(expiresIn?: number): number {
  if (typeof expiresIn === "number" && expiresIn > 0) {
    return expiresIn;
  }
  return 60 * 60 * 24 * 7;
}

/** Laravel / farklı sarmalayıcılar: düz veya `data` içinde token. */
function extractAuthTokens(body: unknown): {
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn?: number;
} {
  if (!body || typeof body !== "object") {
    return { accessToken: null, refreshToken: null };
  }
  const b = body as Record<string, unknown>;
  const nested =
    b.data != null && typeof b.data === "object"
      ? (b.data as Record<string, unknown>)
      : null;
  const src = nested ?? b;

  const pickStr = (obj: Record<string, unknown>, ...keys: string[]): string | null => {
    for (const k of keys) {
      const v = obj[k];
      if (typeof v === "string" && v.length > 0) return v;
    }
    return null;
  };

  const accessToken =
    pickStr(src, "access_token", "accessToken", "token") ??
    (typeof b.access_token === "string" ? b.access_token : null) ??
    (typeof b.token === "string" ? b.token : null);

  const refreshToken =
    pickStr(src, "refresh_token", "refreshToken") ??
    pickStr(b, "refresh_token", "refreshToken");

  const ex = src.expires_in ?? src.expiresIn ?? b.expires_in;
  const expiresIn = typeof ex === "number" ? ex : undefined;

  return { accessToken, refreshToken, expiresIn };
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

  let res: Response;
  try {
    res = await fetch(`${getApiBaseUrl()}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    redirect(
      `/login?error=network&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  if (!res.ok) {
    redirect(
      `/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    redirect(
      `/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  const { accessToken, refreshToken, expiresIn } = extractAuthTokens(json);
  if (!accessToken) {
    redirect(
      `/login?error=invalid&callbackUrl=${encodeURIComponent(callbackUrl)}`,
    );
  }

  const maxAge = cookieMaxAgeSeconds(expiresIn);
  const secure = process.env.NODE_ENV === "production";

  jar.set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge,
    secure,
  });

  if (refreshToken) {
    jar.set(REFRESH_TOKEN_COOKIE, refreshToken, {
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
