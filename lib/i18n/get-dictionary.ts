import type { MessageDictionary } from "@/messages/tr";

export async function getDictionary(): Promise<MessageDictionary> {
  const mod = await import("@/messages/tr");
  return mod.default;
}
