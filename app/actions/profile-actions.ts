"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getApiBaseUrl } from "@/lib/api/env";
import type { Profile, ProfileUpdate } from "@/lib/api/types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

export async function fetchProfile(): Promise<Profile | null> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return null;

  const res = await fetch(`${getApiBaseUrl()}/me`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (res.status === 401) {
    jar.delete(ACCESS_TOKEN_COOKIE);
    return null;
  }

  if (!res.ok) return null;
  return (await res.json()) as Profile;
}

export async function updateProfileAction(formData: FormData) {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) redirect("/login?callbackUrl=/profile");

  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  const body: ProfileUpdate = {};
  if (fullName) body.full_name = fullName;
  if (phone) body.phone = phone;

  if (Object.keys(body).length === 0) {
    redirect("/profile?error=empty");
  }

  const res = await fetch(`${getApiBaseUrl()}/me`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    redirect("/profile?error=update");
  }

  redirect("/profile?ok=1");
}

export async function changePasswordAction(formData: FormData) {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) redirect("/login?callbackUrl=/settings/password");

  const current = String(formData.get("current_password") ?? "");
  const next = String(formData.get("new_password") ?? "");
  const confirm = String(formData.get("new_password_confirm") ?? "");

  if (!current || !next) {
    redirect("/settings/password?error=missing");
  }

  if (next !== confirm) {
    redirect("/settings/password?error=mismatch");
  }

  if (next.length < 8) {
    redirect("/settings/password?error=short");
  }

  const res = await fetch(`${getApiBaseUrl()}/auth/password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      current_password: current,
      new_password: next,
    }),
  });

  if (res.status === 401) {
    redirect("/login?callbackUrl=/settings/password");
  }

  if (!res.ok) {
    redirect("/settings/password?error=invalid");
  }

  redirect("/settings/password?ok=1");
}
