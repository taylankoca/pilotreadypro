import { isExamQuestionCorrect } from "@/lib/quiz/choice-normalize";
import type { QuizResultsPayload } from "@/lib/quiz/types";

/**
 * Özet yüzde / doğru sayısı: inceleme satırlarıyla aynı kural (şık harfi büyük/küçük duyarsız).
 * API'nin correct_count/score alanları yanlış olsa bile üst özet tutarlı kalır.
 */
export function countCorrectFromResultsPayload(
  data: QuizResultsPayload,
): { correct: number; total: number } {
  const total = data.questions.length;
  if (total === 0) return { correct: 0, total: 0 };

  const srv = data.serverResult;
  let correct = 0;

  for (let i = 0; i < total; i++) {
    const q = data.questions[i];
    const sel = data.answers[i]?.selectedIndex;
    const srvRow = srv?.questions?.[i];

    const ok = srvRow
      ? isExamQuestionCorrect(srvRow)
      : sel === q.correctIndex;

    if (ok) correct++;
  }

  return { correct, total };
}
