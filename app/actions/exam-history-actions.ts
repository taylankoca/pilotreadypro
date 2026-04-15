"use server";

import { cookies } from "next/headers";

import { getApiBaseUrl } from "@/lib/api/env";
import type {
  ExamAttemptDetailResponse,
  ExamHistoryListResponse,
} from "@/lib/api/types";

export type ExamAttemptDetailFetchResult =
  | { ok: true; data: ExamAttemptDetailResponse }
  | { ok: false; reason: "unauthorized" | "not_found" | "error" };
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

export async function fetchExamAttemptDetail(
  attemptId: number,
): Promise<ExamAttemptDetailFetchResult> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return { ok: false, reason: "unauthorized" };

  const res = await fetch(
    `${getApiBaseUrl()}/me/exam-history/${attemptId}`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (res.status === 401) {
    jar.delete(ACCESS_TOKEN_COOKIE);
    return { ok: false, reason: "unauthorized" };
  }

  if (res.status === 404) return { ok: false, reason: "not_found" };

  if (!res.ok) return { ok: false, reason: "error" };

  const data = (await res.json()) as ExamAttemptDetailResponse;
  return { ok: true, data };
}
