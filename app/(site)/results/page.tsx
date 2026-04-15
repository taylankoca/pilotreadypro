import { ResultsClient } from "@/components/results/results-client";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function ResultsPage() {
  const dict = await getDictionary();
  return <ResultsClient dict={dict} />;
}
