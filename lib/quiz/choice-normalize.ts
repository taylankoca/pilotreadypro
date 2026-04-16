/**
 * Sonuç ekranında şık / cevap anahtarı her zaman tutarlı görünsün diye (A–D büyük harf).
 * API küçük harf döndürse bile gösterim büyük harfle.
 */
export function displayChoiceValue(value: unknown): string {
  const s = String(value ?? "").trim();
  if (s.length === 0) return s;

  const first = s.charAt(0);
  if (!/^[a-dA-D]$/u.test(first)) return s;

  // Tek harf: "a" → "A"
  if (s.length === 1) return first.toUpperCase();

  // "a)", "b.", "c - ...", "d: ..." — ilk karakter şık harfi
  const second = s.charAt(1);
  if (/[\s).:,\-–—]/.test(second)) {
    return first.toUpperCase() + s.slice(1);
  }

  return s;
}

/** API / JSON bazen küçük harf doğru cevap döner (a); kullanıcı yanıtı büyük (A). */
export function mcqLettersEqual(a: unknown, b: unknown): boolean {
  const x = String(a ?? "").trim();
  const y = String(b ?? "").trim();
  if (x.length === 1 && y.length === 1 && /^[a-dA-D]$/i.test(x) && /^[a-dA-D]$/i.test(y)) {
    return x.toUpperCase() === y.toUpperCase();
  }
  return x.toLowerCase() === y.toLowerCase();
}

const ORDER = ["A", "B", "C", "D"] as const;

/** Metnin başındaki şık harfi (A–D); yoksa null. */
export function extractChoiceLetter(value: unknown): string | null {
  const s = String(value ?? "").trim();
  if (s.length === 0) return null;
  const first = s.charAt(0);
  if (/^[a-dA-D]$/u.test(first)) return first.toUpperCase();
  return null;
}

/**
 * Sonuç / geçmiş ekranında hem şık harfi hem tam metin (örn. `A) …`).
 * `value`: API’den harf, indeks veya şık metni; `options` oturum sırasıyla A–D metinleri.
 */
export function formatResultAnswerLine(
  value: unknown,
  options: readonly string[],
): string {
  if (!options.length) return displayChoiceValue(value);

  const letter = extractChoiceLetter(value);
  if (letter) {
    const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
    if (idx >= 0 && idx < options.length) {
      const body = options[idx]?.trim();
      if (body) return `${letter}) ${body}`;
    }
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    const n = Math.trunc(value);
    let idx: number | null = null;
    if (n >= 0 && n <= 3) idx = n;
    else if (n >= 1 && n <= 4) idx = n - 1;
    if (idx !== null && idx >= 0 && idx < options.length) {
      const L = ORDER[idx];
      const body = options[idx]?.trim();
      if (body) return `${L}) ${body}`;
    }
  }

  const t = String(value ?? "").trim();
  if (/^[0-3]$/u.test(t)) {
    const idx = Number(t);
    const L = ORDER[idx];
    const body = options[idx]?.trim();
    if (body) return `${L}) ${body}`;
  }
  if (t === "4") {
    const idx = 3;
    const L = ORDER[idx];
    const body = options[idx]?.trim();
    if (body) return `${L}) ${body}`;
  }

  if (t.length > 1) {
    const optIdx = options.findIndex((o) => o.trim() === t);
    if (optIdx >= 0) {
      const L = ORDER[optIdx];
      return `${L}) ${options[optIdx]}`;
    }
  }

  return displayChoiceValue(value);
}

/** Oturumdaki seçilen şık indeksi (0–3) → `A) …` gösterimi. */
export function formatResultAnswerFromSelectedIndex(
  selectedIndex: number,
  options: readonly string[],
): string {
  if (
    !Number.isFinite(selectedIndex) ||
    selectedIndex < 0 ||
    selectedIndex >= options.length
  ) {
    return "";
  }
  return formatResultAnswerLine(ORDER[selectedIndex], options);
}

/** Yerel `correctIndex` ile doğru şık satırı. */
export function formatResultAnswerFromCorrectIndex(
  correctIndex: number,
  options: readonly string[],
): string {
  if (!options.length) return "";
  const idx = Math.max(0, Math.min(options.length - 1, correctIndex));
  return formatResultAnswerLine(ORDER[idx], options);
}

/** API cevabını (harf/sayı/metin) seçenek indeksine (0-3) çevirir. */
export function choiceIndexFromValue(
  value: unknown,
  options: readonly string[],
): number | null {
  const letter = extractChoiceLetter(value);
  if (letter) {
    const idx = ORDER.indexOf(letter as (typeof ORDER)[number]);
    if (idx >= 0 && idx < options.length) return idx;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    const n = Math.trunc(value);
    if (n >= 0 && n < options.length) return n;
    if (n >= 1 && n <= options.length) return n - 1;
  }

  const t = String(value ?? "").trim();
  if (/^[0-3]$/u.test(t)) {
    const idx = Number(t);
    if (idx < options.length) return idx;
  }
  if (/^[1-4]$/u.test(t)) {
    const idx = Number(t) - 1;
    if (idx >= 0 && idx < options.length) return idx;
  }

  if (t.length > 1) {
    const idx = options.findIndex((o) => o.trim() === t);
    if (idx >= 0) return idx;
  }

  return null;
}

/**
 * Aynı şık için olası harfler (API eski kayıtlarda 0–3 indeks, 1–4 veya "A" karışabiliyor).
 */
function choiceLettersFromValue(value: unknown): Set<string> {
  const out = new Set<string>();
  const L = extractChoiceLetter(value);
  if (L) out.add(L);

  if (typeof value === "number" && Number.isFinite(value)) {
    const n = Math.trunc(value);
    if (n >= 0 && n <= 3) out.add(ORDER[n]);
    if (n >= 1 && n <= 4) out.add(ORDER[n - 1]);
  }

  if (typeof value === "string") {
    const t = value.trim();
    if (/^[0-3]$/u.test(t)) out.add(ORDER[Number(t)]);
    if (t === "4") out.add("D");
  }

  return out;
}

/**
 * PHP / esnek JSON: `is_correct` bazen boolean değil 0/1 veya "true"/"false" string.
 * Not: `is_correct` için gelen `"0"` false demektir; cevap alanı `"0"` ile karışmaz (ayrı alan).
 */
export function coerceIsCorrectFlag(value: unknown): boolean | null {
  if (value === true || value === 1) return true;
  if (value === false || value === 0) return false;
  if (typeof value === "string") {
    const s = value.trim().toLowerCase();
    if (s === "true" || s === "1") return true;
    if (s === "false" || s === "0") return false;
  }
  return null;
}

/**
 * Kullanıcı / doğru cevap harf, tam şık metni, 0–3 veya 1–4 indeks karışık olabilir.
 */
export function compareExamAnswers(user: unknown, correct: unknown): boolean {
  const su = choiceLettersFromValue(user);
  const sc = choiceLettersFromValue(correct);
  if (su.size > 0 && sc.size > 0) {
    for (const x of su) {
      if (sc.has(x)) return true;
    }
    return false;
  }
  if (String(user ?? "").trim() === "" && correct !== undefined && correct !== null) {
    return false;
  }
  return mcqLettersEqual(user, correct);
}

/**
 * Eski kayıtlarda `is_correct` bazen hatalı; `false` ise şık karşılaştırmasına güvenilir.
 * `true` ise sunucu onayını koru.
 */
export function isExamQuestionCorrect(row: {
  is_correct?: unknown;
  user_answer?: unknown;
  correct_answer?: unknown;
}): boolean {
  const byCompare = compareExamAnswers(row.user_answer, row.correct_answer);
  const byFlag = coerceIsCorrectFlag(row.is_correct);
  if (byFlag === true) return true;
  if (byFlag === false) return byCompare;
  return byCompare;
}
