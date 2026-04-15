"use server";

import { cookies } from "next/headers";

import { getApiBaseUrl } from "@/lib/api/env";
import type { RawExam } from "@/lib/quiz/raw-types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

export type ExamSummary = {
  id: number;
  title: string;
  aircraft?: string | null;
};

function parseListPayload(j: unknown): ExamSummary[] {
  if (Array.isArray(j)) {
    return j as ExamSummary[];
  }
  if (
    j &&
    typeof j === "object" &&
    "items" in j &&
    Array.isArray((j as { items: unknown }).items)
  ) {
    return (j as { items: ExamSummary[] }).items;
  }
  return [];
}

export async function fetchExamList(): Promise<ExamSummary[] | null> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return null;

  const res = await fetch(`${getApiBaseUrl()}/exams`, {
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

  /** 404/500 vb. — oturum geçerli; boş liste göster, login’e atma (GET /exams yoksa bile). */
  if (!res.ok) {
    return [];
  }

  const j = await res.json();
  return parseListPayload(j);
}

function parseExamPoolJson(j: unknown, fallbackTitle?: string): RawExam | null {
  if (!j || typeof j !== "object") return null;
  const exam = j as Partial<RawExam>;
  if (!Array.isArray(exam.questions)) return null;

  const meta = exam.meta ?? {
    title: fallbackTitle ?? "Sınav",
    aircraft: "",
    language: "tr",
    question_count: exam.questions.length,
    description: "",
  };

  return {
    meta: meta as RawExam["meta"],
    questions: exam.questions as RawExam["questions"],
  };
}

/**
 * GET /exams/{exam_id} — `data` alanı havuz JSON (string veya nesne).
 */
export async function fetchExamPool(examId: number): Promise<RawExam | null> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return null;

  const res = await fetch(`${getApiBaseUrl()}/exams/${examId}`, {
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

  const j = (await res.json()) as {
    id?: number;
    title?: string;
    data?: unknown;
  };

  const title = typeof j.title === "string" ? j.title : undefined;
  let payload: unknown = j.data;
  if (
    payload === undefined &&
    j &&
    typeof j === "object" &&
    Array.isArray((j as { questions?: unknown }).questions)
  ) {
    payload = j;
  }

  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload) as unknown;
    } catch {
      return null;
    }
  }

  return parseExamPoolJson(payload, title);
}
