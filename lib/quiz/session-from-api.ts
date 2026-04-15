import type { ExamStartResponse } from "@/lib/api/types";
import type { RawExam, RawExamQuestion } from "@/lib/quiz/raw-types";
import type { QuizQuestionSession, QuizSessionPayload } from "@/lib/quiz/types";

const ORDER = ["A", "B", "C", "D"] as const;

function rawQuestionToSession(
  rawQ: RawExamQuestion,
  questionKey: string,
): QuizQuestionSession {
  const options = ORDER.map((k) => rawQ.options[k]);
  const letter = rawQ.correct.trim().toUpperCase().charAt(0);
  const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
  const correctIndex = idx >= 0 ? idx : 0;
  return {
    id: questionKey,
    question: rawQ.text,
    options,
    correctIndex,
  };
}

/**
 * API `/exams/{id}/start` yanıtı ile yerel havuz JSON birleştirilir.
 * `source_question_no` havuzdaki 1-based sıra kabul edilir.
 */
export function buildSessionFromStart(
  start: ExamStartResponse,
  raw: RawExam,
  quizSlug: string,
): QuizSessionPayload {
  const sorted = [...start.questions].sort((a, b) => a.question_no - b.question_no);
  const questionNos: number[] = [];
  const questionKeys: string[] = [];
  const questions: QuizQuestionSession[] = [];

  for (const row of sorted) {
    const poolIdx = row.source_question_no - 1;
    const rawQ = raw.questions[poolIdx];
    if (!rawQ) {
      throw new Error(
        `Havuzda soru bulunamadı: source_question_no=${row.source_question_no}`,
      );
    }
    questionNos.push(row.question_no);
    questionKeys.push(row.question_key);
    questions.push(rawQuestionToSession(rawQ, row.question_key));
  }

  return {
    quizId: quizSlug,
    apiExamId: start.exam_id,
    attemptId: start.attempt_id,
    questionNos,
    questionKeys,
    displayTitle: raw.meta.title,
    questions,
  };
}
