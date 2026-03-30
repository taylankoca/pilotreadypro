import "server-only";

import type { Locale } from "@/lib/i18n/config";
import type { RawExam } from "@/lib/quiz/raw-types";
import { loadRawExam } from "@/lib/quiz/exam-imports";
import { getFileBaseForQuizId } from "@/lib/quiz/exam-registry";
import type { QuizSessionPayload, QuizSource, QuizQuestionSource } from "./types";
import { shuffle, shuffleQuestionOptions } from "./shuffle";

const QUESTION_COUNT = 20;

const ORDER = ["A", "B", "C", "D"] as const;

function normalizeRawExam(raw: RawExam, examId: string): QuizSource {
  const questions: QuizQuestionSource[] = raw.questions.map((q) => {
    const options = ORDER.map((k) => q.options[k]);
    const letter = q.correct.trim().toUpperCase().charAt(0);
    const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
    const correctIndex = idx >= 0 ? idx : 0;
    return {
      id: String(q.id),
      question: q.text,
      options,
      correctIndex,
    };
  });

  return {
    id: examId,
    displayTitle: raw.meta.title,
    questions,
  };
}

export async function loadQuizSession(
  quizId: string,
  locale: Locale,
): Promise<QuizSessionPayload> {
  const fileBase = getFileBaseForQuizId(quizId);
  const raw = await loadRawExam(fileBase, locale);
  const source = normalizeRawExam(raw, quizId);

  const picked = shuffle(source.questions).slice(0, QUESTION_COUNT);
  const questions = picked.map((q) => shuffleQuestionOptions({ ...q }));

  return {
    quizId: source.id,
    displayTitle: source.displayTitle,
    questions,
  };
}
