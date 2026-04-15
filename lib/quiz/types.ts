import type { ExamFinishResponse } from "@/lib/api/types";

export type QuizQuestionSource = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export type QuizSource = {
  id: string;
  displayTitle: string;
  questions: QuizQuestionSource[];
};

export type QuizQuestionSession = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export type QuizSessionPayload = {
  /** `exam_id` string (sonuç / tekrar linki için) */
  quizId: string;
  /** `POST /exams/{exam_id}/start` ile gelen sınav kimliği */
  apiExamId: number;
  attemptId: number;
  /** Soru indeksi ile aynı uzunlukta attempt içi question_no */
  questionNos: number[];
  questionKeys: string[];
  displayTitle: string;
  questions: QuizQuestionSession[];
};

export type QuizAnswer = {
  questionId: string;
  selectedIndex: number | null;
};

export type QuizResultsPayload = {
  quizId: string;
  displayTitle: string;
  questions: QuizQuestionSession[];
  answers: QuizAnswer[];
  elapsedSeconds: number;
  /** API `finish` yanıtı (varsa sonuç ekranı buna göre) */
  serverResult?: ExamFinishResponse | null;
};
