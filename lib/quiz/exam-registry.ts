import examsManifest from "@/data/exams-manifest.json";

export type ExamManifestEntry = {
  id: string;
  fileBase: string;
  apiExamId: number;
};

function asEntries(): ExamManifestEntry[] {
  return examsManifest.exams as ExamManifestEntry[];
}

export function getFileBaseForQuizId(quizId: string): string {
  const exam = asEntries().find((e) => e.id === quizId);
  if (!exam) {
    return asEntries()[0].fileBase;
  }
  return exam.fileBase;
}

export function getExamEntry(quizId: string): ExamManifestEntry | undefined {
  return asEntries().find((e) => e.id === quizId);
}

export function getDefaultQuizId(): string {
  return asEntries()[0].id;
}

export function isKnownQuizId(quizId: string): boolean {
  return asEntries().some((e) => e.id === quizId);
}

/** API `exam_id` → manifest slug (sınav geçmişi linkleri için). */
export function getQuizSlugByApiExamId(apiExamId: number): string | undefined {
  return asEntries().find((e) => e.apiExamId === apiExamId)?.id;
}
