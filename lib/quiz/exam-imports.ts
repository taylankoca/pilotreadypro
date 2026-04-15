import type { RawExam } from "@/lib/quiz/raw-types";

type Loader = () => Promise<{ default: RawExam }>;

const EXAM_LOADERS: Record<string, Loader> = {
  "c172-rg-test": () => import("@/data/c172-rg-test-tr.json"),
  "c172-s-test": () => import("@/data/c172-s-test-tr.json"),
  "c172-procedures-test": () => import("@/data/c172-procedures-test-tr.json"),
};

export async function loadRawExam(fileBase: string): Promise<RawExam> {
  const load = EXAM_LOADERS[fileBase];
  if (!load) {
    throw new Error(`Unknown exam: ${fileBase}`);
  }
  const mod = await load();
  return mod.default;
}
