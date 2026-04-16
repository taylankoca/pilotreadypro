"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Award, CheckCircle2, XCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  choiceIndexFromValue,
  formatResultAnswerFromCorrectIndex,
  formatResultAnswerFromSelectedIndex,
  formatResultAnswerLine,
  isExamQuestionCorrect,
} from "@/lib/quiz/choice-normalize";
import { countCorrectFromResultsPayload } from "@/lib/quiz/score-from-payload";
import type { QuizResultsPayload } from "@/lib/quiz/types";
import type { MessageDictionary } from "@/messages/tr";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "prp-quiz-results";

function feedbackForPercent(
  dict: MessageDictionary,
  percent: number,
): string {
  if (percent >= 90) return dict.results.feedbackExcellent;
  if (percent >= 75) return dict.results.feedbackGreat;
  if (percent >= 60) return dict.results.feedbackGood;
  return dict.results.feedbackNeedsWork;
}

export function ResultsClient({ dict }: { dict: MessageDictionary }) {
  const router = useRouter();
  const [data, setData] = useState<QuizResultsPayload | null | undefined>(
    undefined,
  );

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setData(null);
        return;
      }
      const parsed = JSON.parse(raw) as QuizResultsPayload;
      setData({
        ...parsed,
        displayTitle: parsed.displayTitle ?? dict.meta.title,
      });
    } catch {
      setData(null);
    }
  }, [dict.meta.title]);

  if (data === undefined) {
    return (
      <div
        className="mx-auto flex max-w-3xl justify-center px-4 py-20"
        role="status"
        aria-live="polite"
      >
        <span
          className="h-10 w-10 animate-spin rounded-full border-2 border-muted border-t-primary"
          aria-hidden
        />
      </div>
    );
  }

  if (data === null) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="prp-card-elevated border-border/70 p-8 ring-0">
          <p className="text-muted-foreground">{dict.results.noResults}</p>
          <button
            type="button"
            className={cn(buttonVariants({ size: "default" }), "mt-6 rounded-xl")}
            onClick={() => router.push("/dashboard")}
          >
            {dict.nav.dashboard}
          </button>
        </div>
      </div>
    );
  }

  const srv = data.serverResult;
  const { correct: correctCount, total: totalQ } =
    countCorrectFromResultsPayload(data);
  const percent =
    totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

  const feedback = feedbackForPercent(dict, percent);
  const strong = percent >= 75;

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-10 sm:px-6">
      <section className="prp-card-elevated overflow-hidden border-border/70 ring-0">
        <div className="h-1.5 bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
        <div className="grid gap-8 p-8 sm:grid-cols-[auto,1fr] sm:items-center">
          <div
            className={cn(
              "relative mx-auto flex size-36 items-center justify-center rounded-full bg-muted shadow-inner ring-1 ring-border/80 sm:mx-0",
              strong && "bg-primary/10 ring-primary/20",
            )}
          >
            <div className="absolute inset-2 rounded-full border-4 border-primary/25" />
            <div className="text-center">
              <p className="font-heading text-4xl font-bold tabular-nums text-foreground">
                {percent}%
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {dict.results.percentLabel}
              </p>
            </div>
            <span className="absolute -right-1 -top-1 flex size-11 items-center justify-center rounded-full bg-card text-primary shadow-md ring-1 ring-border/80">
              <Award className="size-6" aria-hidden />
            </span>
          </div>
          <div className="space-y-3 text-center sm:text-left">
            <p className="text-sm font-medium text-primary">{data.displayTitle}</p>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {dict.results.title}
            </h1>
            <p className="text-base text-muted-foreground">{feedback}</p>
            <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-4 py-2 text-sm font-semibold tabular-nums text-foreground">
                {dict.results.scoreLabel}: {correctCount}/{totalQ}
              </span>
            </div>
          </div>
        </div>
      </section>

      <Card className="prp-card-elevated border-border/70 ring-0">
        <CardHeader className="border-b border-border/60 bg-muted/15">
          <CardTitle className="font-heading text-lg">{dict.results.review}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          {data.questions.map((q, i) => {
            const sel = data.answers[i]?.selectedIndex;
            const srvRow = srv?.questions?.[i];
            const hasUserApi =
              srvRow?.user_answer !== undefined &&
              srvRow.user_answer !== null &&
              String(srvRow.user_answer).trim() !== "";
            const userText = hasUserApi
              ? formatResultAnswerLine(srvRow.user_answer, q.options)
              : sel === null || sel === undefined
                ? dict.results.unanswered
                : formatResultAnswerFromSelectedIndex(sel, q.options);
            const hasCorrectApi =
              srvRow?.correct_answer !== undefined &&
              srvRow.correct_answer !== null &&
              String(srvRow.correct_answer).trim() !== "";
            const correctText = hasCorrectApi
              ? formatResultAnswerLine(srvRow.correct_answer, q.options)
              : formatResultAnswerFromCorrectIndex(q.correctIndex, q.options);
            const userIdx = hasUserApi
              ? choiceIndexFromValue(srvRow?.user_answer, q.options)
              : sel === null || sel === undefined
                ? null
                : sel;
            const correctIdx = hasCorrectApi
              ? choiceIndexFromValue(srvRow?.correct_answer, q.options)
              : q.correctIndex;
            const ok = srvRow
              ? isExamQuestionCorrect(srvRow)
              : sel === q.correctIndex;
            return (
              <div
                key={q.id}
                className={cn(
                  "rounded-2xl border p-4 text-sm shadow-sm",
                  ok
                    ? "border-emerald-500/40 bg-emerald-50 dark:border-emerald-500/35 dark:bg-emerald-950/35"
                    : "border-red-500/35 bg-red-50/90 dark:border-red-500/30 dark:bg-red-950/30",
                )}
              >
                <div className="flex gap-3">
                  <span className="mt-0.5 shrink-0">
                    {ok ? (
                      <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <XCircle className="size-5 text-red-600 dark:text-red-400" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1 space-y-3">
                    <p className="font-medium leading-snug text-foreground">
                      {q.question}
                    </p>
                    <dl className="space-y-2 text-muted-foreground">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-foreground/80">
                          {dict.results.yourAnswer}
                        </dt>
                        <dd
                          className={cn(
                            "mt-1 leading-relaxed",
                            ok
                              ? "text-emerald-800 dark:text-emerald-200"
                              : "text-red-800 dark:text-red-200",
                          )}
                        >
                          {userText}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-foreground/80">
                          {dict.results.correctAnswer}
                        </dt>
                        <dd className="mt-1 leading-relaxed text-foreground">
                          {correctText}
                        </dd>
                      </div>
                    </dl>
                    <ul className="space-y-2 rounded-xl border border-border/60 bg-background/60 p-3 text-sm">
                      {q.options.map((opt, optIdx) => {
                        const L = ["A", "B", "C", "D"][optIdx] ?? String(optIdx + 1);
                        const isUser = userIdx === optIdx;
                        const isCorrect = correctIdx === optIdx;
                        return (
                          <li
                            key={`${q.id}-opt-${optIdx}`}
                            className={cn(
                              "rounded-lg px-2 py-1.5",
                              isCorrect && "bg-emerald-100/80 font-medium text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100",
                              isUser &&
                                !isCorrect &&
                                "bg-red-100/80 font-medium text-red-900 dark:bg-red-900/40 dark:text-red-100",
                            )}
                          >
                            <span className="mr-2 font-semibold">{L})</span>
                            {opt}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-xl px-8 font-semibold",
          )}
        >
          {dict.results.backHome}
        </Link>
        <Link
          href={`/quiz?exam=${data.quizId}`}
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-xl px-8 font-semibold shadow-sm",
          )}
        >
          {dict.results.retake}
        </Link>
      </div>
    </div>
  );
}
