import { QuizClient } from "@/components/quiz/quiz-client";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getDefaultQuizId } from "@/lib/quiz/exam-registry";
import { loadQuizSession } from "@/lib/quiz/load-quiz";

export default async function QuizPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ quiz?: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = await getDictionary(locale);
  const sp = await searchParams;
  const quizId = sp.quiz ?? getDefaultQuizId();
  const session = await loadQuizSession(quizId, locale);

  return <QuizClient locale={locale} dict={dict} session={session} />;
}
