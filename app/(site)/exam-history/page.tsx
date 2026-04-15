import Link from "next/link";
import { CheckCircle2, History, XCircle } from "lucide-react";
import { redirect } from "next/navigation";

import { fetchExamHistory } from "@/app/actions/exam-history-actions";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDictionary } from "@/lib/i18n/get-dictionary";

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("tr-TR", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "—";
  }
}

function formatScore(item: {
  score?: number | null;
  correct_count?: number | null;
  total_questions?: number | null;
}): string {
  if (
    typeof item.score === "number" &&
    item.score >= 0 &&
    item.score <= 100
  ) {
    return `${Math.round(item.score)}%`;
  }
  const c = item.correct_count;
  const t = item.total_questions;
  if (typeof c === "number" && typeof t === "number" && t > 0) {
    return `${c}/${t}`;
  }
  return "—";
}

export default async function ExamHistoryPage() {
  const dict = await getDictionary();
  const payload = await fetchExamHistory(50, 0);

  if (payload === null) {
    redirect("/login?callbackUrl=/exam-history");
  }

  const items = payload.items ?? [];
  const total = payload.total ?? items.length;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {dict.nav.history}
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.history.title}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{dict.history.subtitle}</p>
        {total > 0 ? (
          <p className="text-sm text-muted-foreground">
            {total} kayıt
          </p>
        ) : null}
      </header>

      {items.length === 0 ? (
        <Card className="prp-card-elevated border-border/70 p-8 text-center ring-0">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-primary">
            <History className="size-7" aria-hidden />
          </div>
          <p className="text-muted-foreground">{dict.history.empty}</p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {dict.nav.dashboard}
          </Link>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <Card
              key={String(item.attempt_id)}
              className="prp-card-elevated border-border/70 ring-0"
            >
              <CardHeader className="space-y-1">
                <CardTitle className="font-heading text-lg">
                  {item.exam_title ?? `Sınav #${item.exam_id}`}
                </CardTitle>
                <CardDescription>
                  {dict.history.finished}: {formatDate(item.finished_at)}
                </CardDescription>
              </CardHeader>
              <CardFooter className="border-t border-border/60 bg-muted/15 pt-5">
                <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-between sm:gap-6">
                  <div className="min-w-0 flex-1 space-y-3 rounded-2xl border border-border/70 bg-background/80 p-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {dict.history.resultDetail}
                    </p>
                    <p className="font-heading text-3xl font-bold tabular-nums tracking-tight text-foreground">
                      {formatScore(item)}
                    </p>
                    {typeof item.total_questions === "number" ? (
                      <p className="text-sm text-muted-foreground">
                        {item.total_questions} {dict.history.questionsShort}
                      </p>
                    ) : null}
                    {typeof item.correct_count === "number" &&
                    typeof item.wrong_count === "number" ? (
                      <p className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-1 font-semibold text-emerald-900 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-100">
                          <CheckCircle2
                            className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden
                          />
                          {dict.quiz.correct}: {item.correct_count}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/12 px-2.5 py-1 font-semibold text-red-900 dark:border-red-500/35 dark:bg-red-500/15 dark:text-red-100">
                          <XCircle
                            className="size-4 shrink-0 text-red-600 dark:text-red-400"
                            aria-hidden
                          />
                          {dict.quiz.incorrect}: {item.wrong_count}
                        </span>
                        {typeof item.unanswered_count === "number" &&
                        item.unanswered_count > 0 ? (
                          <span className="inline-flex items-center rounded-lg border border-border/80 bg-muted/50 px-2.5 py-1 text-muted-foreground">
                            {dict.history.unanswered}: {item.unanswered_count}
                          </span>
                        ) : null}
                      </p>
                    ) : null}
                  </div>
                  {item.passed === true ? (
                    <div className="flex shrink-0 items-center justify-center sm:justify-end">
                      <span className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-100">
                        <CheckCircle2 className="size-5 shrink-0" aria-hidden />
                        {dict.history.passed}
                      </span>
                    </div>
                  ) : item.passed === false ? (
                    <div className="flex shrink-0 items-center justify-center sm:justify-end">
                      <span className="inline-flex items-center gap-2 rounded-2xl border border-amber-500/35 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950 shadow-sm dark:border-amber-500/30 dark:bg-amber-950/45 dark:text-amber-100">
                        <XCircle className="size-5 shrink-0" aria-hidden />
                        {dict.history.notPassed}
                      </span>
                    </div>
                  ) : null}
                </div>
                <div className="mt-4 flex w-full justify-end border-t border-border/50 pt-4">
                  <Link
                    href={`/exam-history/${item.attempt_id}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm ring-1 ring-primary/15 transition hover:bg-primary/92"
                  >
                    {dict.history.detailCta}
                  </Link>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
