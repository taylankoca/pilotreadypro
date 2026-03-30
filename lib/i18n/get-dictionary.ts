import type { Locale } from "./config";
import type { MessageDictionary } from "@/messages/en";

const loaders: Record<Locale, () => Promise<{ default: MessageDictionary }>> = {
  en: () => import("@/messages/en"),
  tr: () => import("@/messages/tr"),
  de: () => import("@/messages/de"),
  fr: () => import("@/messages/fr"),
  ar: () => import("@/messages/ar"),
  it: () => import("@/messages/it"),
  es: () => import("@/messages/es"),
};

export async function getDictionary(locale: Locale): Promise<MessageDictionary> {
  const loader = loaders[locale] ?? loaders.tr;
  const mod = await loader();
  return mod.default;
}
