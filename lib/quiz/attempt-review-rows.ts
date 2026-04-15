import type { ExamAttemptDetailResponse, ExamQuestionResult } from "@/lib/api/types";
import type { RawExam } from "@/lib/quiz/raw-types";
import type { QuizQuestionSession } from "@/lib/quiz/types";

const ORDER = ["A", "B", "C", "D"] as const;

export type ExamHistoryReviewRow = {
  question: QuizQuestionSession;
  result: ExamQuestionResult;
};

/**
 * OpenAPI: bitmiş deneme detayında `question` gömülü nesnesi (havuzdaki soru kopyası) varsa kullanır.
 */
function embeddedQuestionToSession(
  row: ExamQuestionResult,
): QuizQuestionSession | null {
  const q = row.question;
  if (!q || typeof q !== "object") return null;

  const optsUnknown = q.options;
  if (!optsUnknown || typeof optsUnknown !== "object") return null;

  const options = ORDER.map((k) => {
    const v = (optsUnknown as Record<string, unknown>)[k];
    return typeof v === "string" ? v : String(v ?? "");
  });

  const text =
    typeof q.text === "string" ? q.text : "";
  const correctRaw = q.correct;
  const letter =
    typeof correctRaw === "string"
      ? correctRaw.trim().toUpperCase().charAt(0)
      : "A";
  const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
  const correctIndex = idx >= 0 ? idx : 0;

  const idRaw = q.id;
  const id =
    typeof idRaw === "number"
      ? String(idRaw)
      : row.question_key ?? String(row.question_no ?? "?");

  const hasContent =
    text.trim().length > 0 || options.some((o) => o.trim().length > 0);
  if (!hasContent) return null;

  return {
    id,
    question:
      text.trim().length > 0
        ? text
        : row.question_no != null
          ? `Soru ${row.question_no}`
          : "Soru",
    options,
    correctIndex,
  };
}

/**
 * Öncelik: API `question` gömülü → yerel manifest havuzu → yalnızca numara.
 */
export function buildAttemptReviewRows(
  detail: ExamAttemptDetailResponse,
  raw: RawExam | null,
): ExamHistoryReviewRow[] {
  const list = [...(detail.questions ?? [])].sort(
    (a, b) => (a.question_no ?? 0) - (b.question_no ?? 0),
  );
  return list.map((row) => {
    const fromApi = embeddedQuestionToSession(row);
    if (fromApi) {
      return { question: fromApi, result: row };
    }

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
