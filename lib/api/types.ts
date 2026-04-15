/** OpenAPI `docs/openapi.yaml` ile uyumlu özet tipler. */

export type AuthResponse = {
  access_token: string;
  refresh_token?: string | null;
  token_type?: string;
  expires_in?: number;
  user: Profile;
};

export type Profile = {
  id: number;
  email: string;
  full_name?: string | null;
  phone?: string | null;
};

export type ExamStartQuestion = {
  question_no: number;
  source_question_no: number;
  question_key: string;
};

export type ExamStartResponse = {
  attempt_id: number;
  exam_id: number;
  started_at: string;
  total_questions: number;
  questions: ExamStartQuestion[];
};

export type ExamQuestionResult = {
  question_no?: number;
  source_question_no?: number;
  question_key?: string;
  is_correct: boolean;
  correct_answer?: unknown;
  user_answer?: unknown;
};

export type ExamFinishResponse = {
  attempt_id: number;
  exam_id: number;
  correct_count: number;
  wrong_count: number;
  unanswered_count?: number | null;
  total_questions: number;
  score?: number | null;
  passed?: boolean | null;
  started_at?: string | null;
  finished_at?: string | null;
  questions?: ExamQuestionResult[];
};
