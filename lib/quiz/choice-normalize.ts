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
