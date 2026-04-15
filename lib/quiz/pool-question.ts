import type { RawExamQuestion } from "@/lib/quiz/raw-types";

/**
 * Sınav başlat / geçmiş: API `source_question_no` ile yerel havuz satırını bulur.
 * Backend bazen id, bazen 1/0 tabanlı dizi indeksi gönderir; `question_key` genelde `id` ile aynıdır.
 */
export function resolveRawExamQuestion(
  pool: RawExamQuestion[],
  ref: {
    source_question_no?: number | null;
    question_key?: string | null;
  },
): RawExamQuestion | undefined {
  const n = ref.source_question_no;
  const key = ref.question_key?.trim();

  if (typeof n === "number" && Number.isFinite(n)) {
    const nt = Math.trunc(n);
    const byId = pool.find((q) => q.id === nt);
    if (byId) return byId;

    const i1 = nt - 1;
    if (i1 >= 0 && i1 < pool.length && pool[i1]) {
      return pool[i1];
    }
    if (nt >= 0 && nt < pool.length && pool[nt]) {
      return pool[nt];
    }
  }

  if (key) {
    const byKey = pool.find((q) => String(q.id) === key);
    if (byKey) return byKey;
    const num = Number(key);
    if (Number.isFinite(num)) {
      const byNum = pool.find((q) => q.id === num);
      if (byNum) return byNum;
    }
  }

  return undefined;
}
