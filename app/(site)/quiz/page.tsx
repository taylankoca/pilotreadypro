import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { QuizClient } from "@/components/quiz/quiz-client";
import { getApiBaseUrl } from "@/lib/api/env";
import type { ExamStartResponse } from "@/lib/api/types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { loadRawExam } from "@/lib/quiz/exam-imports";
import { getDefaultQuizId, getExamEntry } from "@/lib/quiz/exam-registry";
import { buildSessionFromStart } from "@/lib/quiz/session-from-api";

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<{ quiz?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const quizSlug = sp.quiz ?? getDefaultQuizId();
  const entry = getExamEntry(quizSlug);
  if (!entry) {
    redirect("/dashboard");
  }

  const jar = await cookies();
  const token = jar.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/quiz?quiz=${quizSlug}`)}`);
  }

  const startRes = await fetch(`${getApiBaseUrl()}/exams/${entry.apiExamId}/start`, {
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
    redirect(`/login?error=session&callbackUrl=${encodeURIComponent(`/quiz?quiz=${quizSlug}`)}`);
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
  const raw = await loadRawExam(entry.fileBase);
  let session;
  try {
    session = buildSessionFromStart(start, raw, entry.id);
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
