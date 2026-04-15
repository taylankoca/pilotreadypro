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

/** PATCH /me — e-posta yok */
export type ProfileUpdate = {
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

/**
 * `GET /me/exam-history/{attempt_id}` bitmiş denemede: `exams.data` havuzundaki sorunun kopyası.
 * `POST .../finish` yanıtında genelde gönderilmez (cevap sızıntısı önlenir).
 */
export type ExamQuestionEmbedded = Record<string, unknown>;

export type ExamQuestionResult = {
  question_no?: number;
  source_question_no?: number;
  question_key?: string;
  /** Çalışma zamanında API bazen 0/1 veya string dönebilir. */
  is_correct?: boolean | number | string | null;
  /** Detay uçta metin ise büyük harf dönebilir (OpenAPI). */
  correct_answer?: unknown;
  user_answer?: unknown;
  question?: ExamQuestionEmbedded | null;
};

export type ExamHistoryItem = {
  attempt_id: number;
  exam_id: number;
  exam_title?: string | null;
  finished_at?: string | null;
  started_at?: string | null;
  correct_count?: number | null;
  wrong_count?: number | null;
  unanswered_count?: number | null;
  total_questions?: number | null;
  score?: number | null;
  passed?: boolean | null;
};

export type ExamHistoryListResponse = {
  items: ExamHistoryItem[];
  total: number;
};

/** GET /me/exam-history/{attempt_id} — finish ile kayıtlı soru listesi (varsa). */
export type ExamAttemptDetailResponse = ExamHistoryItem & {
  questions?: ExamQuestionResult[] | null;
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
