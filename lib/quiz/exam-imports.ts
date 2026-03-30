import type { Locale } from "@/lib/i18n/config";
import { defaultLocale } from "@/lib/i18n/config";
import type { RawExam } from "@/lib/quiz/raw-types";

type Loader = () => Promise<{ default: RawExam }>;

const C172_RG: Record<Locale, Loader> = {
  tr: () => import("@/data/c172-rg-test-tr.json"),
  en: () => import("@/data/c172-rg-test-en.json"),
  de: () => import("@/data/c172-rg-test-de.json"),
  fr: () => import("@/data/c172-rg-test-fr.json"),
  ar: () => import("@/data/c172-rg-test-ar.json"),
  it: () => import("@/data/c172-rg-test-it.json"),
  es: () => import("@/data/c172-rg-test-es.json"),
};

const C172_S: Record<Locale, Loader> = {
  tr: () => import("@/data/c172-s-test-tr.json"),
  en: () => import("@/data/c172-s-test-en.json"),
  de: () => import("@/data/c172-s-test-de.json"),
  fr: () => import("@/data/c172-s-test-fr.json"),
  ar: () => import("@/data/c172-s-test-ar.json"),
  it: () => import("@/data/c172-s-test-it.json"),
  es: () => import("@/data/c172-s-test-es.json"),
};

const C172_PROCEDURES: Record<Locale, Loader> = {
  tr: () => import("@/data/c172-procedures-test-tr.json"),
  en: () => import("@/data/c172-procedures-test-en.json"),
  de: () => import("@/data/c172-procedures-test-de.json"),
  fr: () => import("@/data/c172-procedures-test-fr.json"),
  ar: () => import("@/data/c172-procedures-test-ar.json"),
  it: () => import("@/data/c172-procedures-test-it.json"),
  es: () => import("@/data/c172-procedures-test-es.json"),
};

const EXAM_LOADERS: Record<string, Record<Locale, Loader>> = {
  "c172-rg-test": C172_RG,
  "c172-s-test": C172_S,
  "c172-procedures-test": C172_PROCEDURES,
};

export async function loadRawExam(
  fileBase: string,
  locale: Locale,
): Promise<RawExam> {
  const row = EXAM_LOADERS[fileBase];
  if (!row) {
    throw new Error(`Unknown exam: ${fileBase}`);
  }
  const load = row[locale] ?? row[defaultLocale] ?? row.en;
  const mod = await load();
  return mod.default;
}
