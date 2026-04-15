import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { fetchExamPool } from "@/app/actions/exam-catalog-actions";
import { QuizClient } from "@/components/quiz/quiz-client";
import { getApiBaseUrl } from "@/lib/api/env";
import type { ExamStartResponse } from "@/lib/api/types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildSessionFromStart } from "@/lib/quiz/session-from-api";

function poolErrorMessage(
  examId: number,
  reason: "unauthorized" | "not_found" | "bad_payload" | "http_error",
  status?: number,
): string {
  if (reason === "unauthorized") {
    return "Oturum süresi doldu veya giriş yapılmadı.";
  }
  if (reason === "not_found") {
    return `Sunucuda GET /exams/${examId} tanımlı değil veya sınav yok (404). Backend’de bu uç ve exams.data havuzu gerekli.`;
  }
  if (reason === "bad_payload") {
    return `GET /exams/${examId} yanıtında geçerli havuz bulunamadı (meta + questions veya data içinde JSON beklenir).`;
  }
  return `Sınav havuzu alınamadı (HTTP ${status ?? "?"}). API adresini ve sunucu loglarını kontrol edin.`;
}

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string; quiz?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const examParam = sp.exam ?? sp.quiz;
  const examId = Number(examParam);
  if (!Number.isFinite(examId) || examId < 1) {
    redirect("/dashboard");
  }

  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(`/quiz?exam=${examId}`)}`,
    );
  }

  /** Önce havuz — yoksa boş attempt oluşmasın. */
  const poolResult = await fetchExamPool(examId);
  if (!poolResult.ok) {
    if (poolResult.reason === "unauthorized") {
      jar.delete(ACCESS_TOKEN_COOKIE);
      redirect(
        `/login?error=session&callbackUrl=${encodeURIComponent(`/quiz?exam=${examId}`)}`,
      );
    }
    return (
      <div className="mx-auto max-w-lg space-y-6 px-4 py-16 text-center">
        <p className="text-muted-foreground">
          {poolErrorMessage(examId, poolResult.reason, poolResult.status)}
        </p>
        <Link
          href="/dashboard"
          className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          {dict.nav.dashboard}
        </Link>
      </div>
    );
  }

  const raw = poolResult.raw;

  const startRes = await fetch(`${getApiBaseUrl()}/exams/${examId}/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ question_count: 20 }),
  });

  if (startRes.status === 401) {
    jar.delete(ACCESS_TOKEN_COOKIE);
    redirect(
      `/login?error=session&callbackUrl=${encodeURIComponent(`/quiz?exam=${examId}`)}`,
    );
  }

  if (!startRes.ok) {
    return (
      <div className="mx-auto max-w-lg space-y-6 px-4 py-16 text-center">
        <p className="text-muted-foreground">
          Sınav oturumu başlatılamadı. Lütfen daha sonra yeniden deneyin veya panele dönün.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          {dict.nav.dashboard}
        </Link>
      </div>
    );
  }

  const start = (await startRes.json()) as ExamStartResponse;

  let session;
  try {
    session = buildSessionFromStart(start, raw, String(examId));
  } catch {
    return (
      <div className="mx-auto max-w-lg space-y-6 px-4 py-16 text-center">
        <p className="text-muted-foreground">
          Sınav verisi eşleştirilemedi (havuz sırası). Yöneticiye bildirin.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          {dict.nav.dashboard}
        </Link>
      </div>
    );
  }

  return <QuizClient dict={dict} session={session} />;
}
