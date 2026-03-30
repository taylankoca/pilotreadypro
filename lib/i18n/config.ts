export const locales = ["tr", "en", "de", "fr", "ar", "it", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "tr";

export const rtlLocales: readonly Locale[] = ["ar"];

export function isRtl(locale: string): boolean {
  return rtlLocales.includes(locale as Locale);
}

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
