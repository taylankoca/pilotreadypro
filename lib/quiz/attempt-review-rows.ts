import type { ExamAttemptDetailResponse, ExamQuestionResult } from "@/lib/api/types";
import type { RawExam } from "@/lib/quiz/raw-types";
import type { QuizQuestionSession } from "@/lib/quiz/types";

const ORDER = ["A", "B", "C", "D"] as const;

export type ExamHistoryReviewRow = {
  question: QuizQuestionSession;
  result: ExamQuestionResult;
};

/**
 * API’den gelen soru sonuçlarını yerel sınav havuzu ile birleştirir (metin ve şıklar).
 * Havuz yoksa yalnızca soru numarası ile kısa başlık kullanılır.
 */
export function buildAttemptReviewRows(
  detail: ExamAttemptDetailResponse,
  raw: RawExam | null,
): ExamHistoryReviewRow[] {
  const list = [...(detail.questions ?? [])].sort(
    (a, b) => (a.question_no ?? 0) - (b.question_no ?? 0),
  );
  return list.map((row) => {
    const poolIdx =
      row.source_question_no != null ? row.source_question_no - 1 : -1;
    const rawQ =
      raw && poolIdx >= 0 ? raw.questions[poolIdx] : undefined;
    if (rawQ) {
      const options = ORDER.map((k) => rawQ.options[k]);
      const letter = rawQ.correct.trim().toUpperCase().charAt(0);
      const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
      const correctIndex = idx >= 0 ? idx : 0;
      return {
        question: {
          id: row.question_key ?? String(rawQ.id),
          question: rawQ.text,
          options,
          correctIndex,
        },
        result: row,
      };
    }
    return {
      question: {
        id: row.question_key ?? String(row.question_no ?? "?"),
        question:
          row.question_no != null ? `Soru ${row.question_no}` : "Soru",
        options: [],
        correctIndex: 0,
      },
      result: row,
    };
  });
}
