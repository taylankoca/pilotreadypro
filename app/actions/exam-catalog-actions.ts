"use server";

import { cookies } from "next/headers";

import { getApiBaseUrl } from "@/lib/api/env";
import type { RawExam, RawExamQuestion } from "@/lib/quiz/raw-types";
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

function asNonEmptyString(v: unknown): string | null {
  return typeof v === "string" && v.length > 0 ? v : null;
}

function looksLikeQuestionRow(v: unknown): boolean {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const q = v as Record<string, unknown>;
  const textOk = typeof q.text === "string" && q.text.length > 0;
  const opts =
    q.options && typeof q.options === "object" && !Array.isArray(q.options);
  const choices =
    q.choices && typeof q.choices === "object" && !Array.isArray(q.choices);
  return textOk && Boolean(opts || choices);
}

/** GET /exams/:id `data` dizisi: `question`, `choice_a`…`choice_d`, `answer`. */
function looksLikeLegacyChoiceRow(v: unknown): boolean {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const q = v as Record<string, unknown>;
  if (!asNonEmptyString(q.question)) return false;
  const a =
    asNonEmptyString(q.choice_a) ??
    asNonEmptyString(q.choiceA);
  const b =
    asNonEmptyString(q.choice_b) ??
    asNonEmptyString(q.choiceB);
  const c =
    asNonEmptyString(q.choice_c) ??
    asNonEmptyString(q.choiceC);
  const d =
    asNonEmptyString(q.choice_d) ??
    asNonEmptyString(q.choiceD);
  const ans = asNonEmptyString(q.answer) ?? asNonEmptyString(q.correct);
  return Boolean(a && b && c && d && ans);
}

function looksLikeAnyQuestionRow(v: unknown): boolean {
  return looksLikeQuestionRow(v) || looksLikeLegacyChoiceRow(v);
}

/**
 * Havuz satırını dahili `RawExamQuestion` şekline çevirir (standart veya legacy).
 * `fallbackOneBasedId`: API’de `id` yoksa havuz sırası (1-based) — `source_question_no` ile eşleşme için.
 */
function normalizeQuestionRow(
  row: unknown,
  fallbackOneBasedId: number,
): RawExamQuestion | null {
  if (!row || typeof row !== "object" || Array.isArray(row)) return null;
  const r = row as Record<string, unknown>;

  if (looksLikeLegacyChoiceRow(row)) {
    const text = asNonEmptyString(r.question)!;
    const A =
      asNonEmptyString(r.choice_a) ?? asNonEmptyString(r.choiceA)!;
    const B =
      asNonEmptyString(r.choice_b) ?? asNonEmptyString(r.choiceB)!;
    const C =
      asNonEmptyString(r.choice_c) ?? asNonEmptyString(r.choiceC)!;
    const D =
      asNonEmptyString(r.choice_d) ?? asNonEmptyString(r.choiceD)!;
    const answerRaw =
      asNonEmptyString(r.answer) ?? asNonEmptyString(r.correct) ?? "";
    const ch = answerRaw.trim().toLowerCase().charAt(0);
    const correct = ch === "a" || ch === "b" || ch === "c" || ch === "d" ? ch.toUpperCase() : answerRaw.trim();
    const id =
      typeof r.id === "number" && Number.isFinite(r.id)
        ? Math.trunc(r.id)
        : fallbackOneBasedId;
    return { id, text, options: { A, B, C, D }, correct };
  }

  if (looksLikeQuestionRow(row)) {
    const text = asNonEmptyString(r.text)!;
    const rawOpts = (r.options ?? r.choices) as Record<string, unknown>;
    const pick = (u: string, l: string) =>
      asNonEmptyString(rawOpts[u]) ?? asNonEmptyString(rawOpts[l]);
    const A = pick("A", "a");
    const B = pick("B", "b");
    const C = pick("C", "c");
    const D = pick("D", "d");
    if (!A || !B || !C || !D) return null;
    const correctRaw =
      asNonEmptyString(r.correct) ?? asNonEmptyString(r.answer) ?? "";
    if (!correctRaw) return null;
    const id =
      typeof r.id === "number" && Number.isFinite(r.id)
        ? Math.trunc(r.id)
        : fallbackOneBasedId;
    return { id, text, options: { A, B, C, D }, correct: correctRaw.trim() };
  }

  return null;
}

function materializeQuestionRows(rows: unknown[]): RawExamQuestion[] | null {
  const out: RawExamQuestion[] = [];
  let i = 0;
  for (const row of rows) {
    i += 1;
    const q = normalizeQuestionRow(row, i);
    if (!q) return null;
    out.push(q);
  }
  return out.length > 0 ? out : null;
}

/**
 * Havuz soru dizisini farklı backend alan adlarından çıkarır (`questions`, `items`, düz dizi vb.).
 */
function coerceQuestionsArray(o: Record<string, unknown>): unknown[] | null {
  const keys = [
    "questions",
    "items",
    "question_list",
    "questionList",
    "sorular",
    "pool",
    "question_bank",
  ] as const;
  for (const key of keys) {
    const v = o[key];
    if (Array.isArray(v) && v.length > 0 && looksLikeAnyQuestionRow(v[0])) {
      return v;
    }
    if (
      key === "questions" &&
      v &&
      typeof v === "object" &&
      !Array.isArray(v)
    ) {
      const vals = Object.values(v as Record<string, unknown>);
      if (vals.length > 0 && looksLikeAnyQuestionRow(vals[0])) {
        return vals;
      }
    }
  }
  return null;
}

function buildRawExamFromQuestions(
  questions: unknown[],
  o: Record<string, unknown>,
  fallbackTitle?: string,
): RawExam | null {
  const materialized = materializeQuestionRows(questions);
  if (!materialized) return null;
  const meta =
    o.meta && typeof o.meta === "object"
      ? (o.meta as RawExam["meta"])
      : defaultMeta(materialized.length, fallbackTitle);
  return {
    meta,
    questions: materialized,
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
  if (Array.isArray(payload)) {
    if (payload.length > 0 && looksLikeAnyQuestionRow(payload[0])) {
      return buildRawExamFromQuestions(payload, {}, fallbackTitle);
    }
    return null;
  }
  if (typeof payload !== "object") return null;
  const o = payload as Record<string, unknown>;

  const coerced = coerceQuestionsArray(o);
  if (coerced) {
    return buildRawExamFromQuestions(coerced, o, fallbackTitle);
  }

  if (o.data !== undefined) {
    return normalizePoolPayload(o.data, fallbackTitle);
  }

  return null;
}

function responseTitle(obj: Record<string, unknown>): string | undefined {
  if (typeof obj.title === "string" && obj.title.length > 0) return obj.title;
  return undefined;
}

/**
 * GET /exams/{id} gövdesinden RawExam çıkarır (alan adları backend’e göre esnek).
 */
function extractRawExamFromResponseBody(j: unknown): RawExam | null {
  if (j == null || typeof j !== "object") return null;
  const root = j as Record<string, unknown>;
  const title = responseTitle(root);

  const envelopeKeys = [
    "data",
    "result",
    "payload",
    "body",
    "content",
    "exam",
  ] as const;

  const tryNode = (node: unknown, titleHint?: string): RawExam | null => {
    if (node == null) return null;
    let raw = normalizePoolPayload(node, titleHint);
    if (raw) return raw;
    if (typeof node === "object" && !Array.isArray(node)) {
      const o = node as Record<string, unknown>;
      const t = responseTitle(o) ?? titleHint;
      if (o.data !== undefined) {
        raw = normalizePoolPayload(o.data, t);
        if (raw) return raw;
      }
    }
    return null;
  };

  const nodes: unknown[] = [root];
  for (const k of envelopeKeys) {
    const v = root[k];
    if (v != null && typeof v === "object") {
      nodes.push(v);
    }
  }

  for (const node of nodes) {
    let hint = title;
    if (typeof node === "object" && node != null && !Array.isArray(node)) {
      const nt = responseTitle(node as Record<string, unknown>);
      if (nt) hint = nt;
    }
    const raw = tryNode(node, hint);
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
