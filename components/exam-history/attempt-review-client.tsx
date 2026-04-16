"use client";

import { CheckCircle2, XCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  choiceIndexFromValue,
  formatResultAnswerFromCorrectIndex,
  formatResultAnswerLine,
  isExamQuestionCorrect,
} from "@/lib/quiz/choice-normalize";
import type { ExamHistoryReviewRow } from "@/lib/quiz/attempt-review-rows";
import type { MessageDictionary } from "@/messages/tr";
import { cn } from "@/lib/utils";

export function AttemptReviewClient({
  dict,
  rows,
}: {
  dict: MessageDictionary;
  rows: ExamHistoryReviewRow[];
}) {
  if (rows.length === 0) {
    return (
      <p className="rounded-2xl border border-border/80 bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
        {dict.history.noStoredQuestions}
      </p>
    );
  }

  return (
    <Card className="prp-card-elevated border-border/70 ring-0">
      <CardHeader className="border-b border-border/60 bg-muted/15">
        <CardTitle className="font-heading text-lg">{dict.results.review}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {rows.map((row) => {
          const q = row.question;
          const srvRow = row.result;
          const ok = isExamQuestionCorrect(srvRow);
          const hasUserApi =
            srvRow.user_answer !== undefined &&
            srvRow.user_answer !== null &&
            String(srvRow.user_answer).trim() !== "";
          const userText = hasUserApi
            ? formatResultAnswerLine(srvRow.user_answer, q.options)
            : dict.results.unanswered;
          const hasCorrectApi =
            srvRow.correct_answer !== undefined &&
            srvRow.correct_answer !== null &&
            String(srvRow.correct_answer).trim() !== "";
          const correctText = hasCorrectApi
            ? formatResultAnswerLine(srvRow.correct_answer, q.options)
            : formatResultAnswerFromCorrectIndex(q.correctIndex, q.options);
          const userIdx = hasUserApi
            ? choiceIndexFromValue(srvRow.user_answer, q.options)
            : null;
          const correctIdx = hasCorrectApi
            ? choiceIndexFromValue(srvRow.correct_answer, q.options)
            : q.correctIndex;
          return (
            <div
              key={`${q.id}-${srvRow.question_no ?? ""}`}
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
  );
}
