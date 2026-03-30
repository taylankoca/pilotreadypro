export type RawExamMeta = {
  title: string;
  aircraft: string;
  language: string;
  question_count: number;
  description: string;
};

export type RawExamQuestion = {
  id: number;
  text: string;
  options: Record<"A" | "B" | "C" | "D", string>;
  correct: string;
};

export type RawExam = {
  meta: RawExamMeta;
  questions: RawExamQuestion[];
};
