"use server";

import { cookies } from "next/headers";

import { getApiBaseUrl } from "@/lib/api/env";
import type { ExamHistoryListResponse } from "@/lib/api/types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

export async function fetchExamHistory(
  limit = 50,
  offset = 0,
): Promise<ExamHistoryListResponse | null> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return null;

  const url = new URL(`${getApiBaseUrl()}/me/exam-history`);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  const res = await fetch(url.toString(), {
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

  return (await res.json()) as ExamHistoryListResponse;
}
