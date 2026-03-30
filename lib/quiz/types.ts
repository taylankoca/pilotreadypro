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
  quizId: string;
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
};
