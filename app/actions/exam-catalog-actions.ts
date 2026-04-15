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

function defaultMeta(
  questionCount: number,
  title?: string,
): RawExam["meta"] {
  return {
    title: title ?? "Sınav",
    aircraft: "",
    language: "tr",
    question_count: questionCount,
    description: "",
  };
}

/** Havuz kökü: `{ meta, questions }` veya yalnız `questions`, veya `data` içinde. */
function normalizePoolPayload(
  payload: unknown,
  fallbackTitle?: string,
): RawExam | null {
  if (payload == null) return null;
  if (typeof payload === "string") {
    try {
      return normalizePoolPayload(JSON.parse(payload) as unknown, fallbackTitle);
    } catch {
      return null;
    }
  }
  if (typeof payload !== "object") return null;
  const o = payload as Record<string, unknown>;

  if (Array.isArray(o.questions)) {
    const meta =
      o.meta && typeof o.meta === "object"
        ? (o.meta as RawExam["meta"])
        : defaultMeta(o.questions.length, fallbackTitle);
    return {
      meta,
      questions: o.questions as RawExam["questions"],
    };
  }

  if (o.data !== undefined) {
    return normalizePoolPayload(o.data, fallbackTitle);
  }

  return null;
}

/**
 * GET /exams/{id} gövdesinden RawExam çıkarır (alan adları backend’e göre esnek).
 */
function extractRawExamFromResponseBody(j: unknown): RawExam | null {
  if (j == null || typeof j !== "object") return null;
  const root = j as Record<string, unknown>;
  const title = typeof root.title === "string" ? root.title : undefined;

  let raw = normalizePoolPayload(j, title);
  if (raw) return raw;

  if (root.data !== undefined) {
    raw = normalizePoolPayload(root.data, title);
    if (raw) return raw;
  }

  if (root.exam != null && typeof root.exam === "object") {
    const ex = root.exam as Record<string, unknown>;
    const t = typeof ex.title === "string" ? ex.title : title;
    raw = normalizePoolPayload(ex.data ?? ex, t);
    if (raw) return raw;
  }

  return null;
}

export type ExamPoolFetchResult =
  | { ok: true; raw: RawExam }
  | {
      ok: false;
      reason: "unauthorized" | "not_found" | "bad_payload" | "http_error";
      status?: number;
    };

/**
 * GET /exams/{exam_id} — havuz JSON (`data` string/nesne veya düz `questions`).
 */
export async function fetchExamPool(examId: number): Promise<ExamPoolFetchResult> {
  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) return { ok: false, reason: "unauthorized" };

  let res: Response;
  try {
    res = await fetch(`${getApiBaseUrl()}/exams/${examId}`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    return { ok: false, reason: "http_error", status: 0 };
  }

  if (res.status === 401) {
    jar.delete(ACCESS_TOKEN_COOKIE);
    return { ok: false, reason: "unauthorized" };
  }

  if (res.status === 404) {
    return { ok: false, reason: "not_found", status: 404 };
  }

  if (!res.ok) {
    return { ok: false, reason: "http_error", status: res.status };
  }

  let j: unknown;
  try {
    j = await res.json();
  } catch {
    return { ok: false, reason: "bad_payload" };
  }

  const raw = extractRawExamFromResponseBody(j);
  if (!raw) {
    return { ok: false, reason: "bad_payload" };
  }

  return { ok: true, raw };
}
