"use server";

import { cookies } from "next/headers";

import { getApiBaseUrl } from "@/lib/api/env";
import type { ExamFinishResponse } from "@/lib/api/types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

export type FinishExamInput = {
  apiExamId: number;
  attemptId: number;
  /** attempt içi question_no → seçilen şık harfi A–D */
  answers: Record<string, string>;
};

export async function finishExamAction(
  input: FinishExamInput,
): Promise<{ ok: true; data: ExamFinishResponse } | { ok: false; error: string }> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) {
    return { ok: false, error: "Oturum yok" };
  }

  const res = await fetch(`${getApiBaseUrl()}/exams/${input.apiExamId}/finish`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      attempt_id: input.attemptId,
      answers: input.answers,
    }),
  });

  if (res.status === 401) {
    jar.delete(ACCESS_TOKEN_COOKIE);
    return { ok: false, error: "Oturum süresi doldu" };
  }

  if (!res.ok) {
    let msg = `Sunucu hatası (${res.status})`;
    try {
      const j = (await res.json()) as {
        error?: string;
        message?: string;
        code?: string;
      };
      if (j.code === "already_finished") {
        msg = "Bu sınav denemesi zaten tamamlanmış.";
      } else if (j.error) msg = j.error;
      else if (j.message) msg = String(j.message);
    } catch {
      /* ignore */
    }
    return { ok: false, error: msg };
  }

  const data = (await res.json()) as ExamFinishResponse;
  return { ok: true, data };
}
