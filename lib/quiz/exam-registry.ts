import examsManifest from "@/data/exams-manifest.json";

export function getFileBaseForQuizId(quizId: string): string {
  const exam = examsManifest.exams.find((e) => e.id === quizId);
  if (!exam) {
    return examsManifest.exams[0].fileBase;
  }
  return exam.fileBase;
}

export function getDefaultQuizId(): string {
  return examsManifest.exams[0].id;
}

export function isKnownQuizId(quizId: string): boolean {
  return examsManifest.exams.some((e) => e.id === quizId);
}
