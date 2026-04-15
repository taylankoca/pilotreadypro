"use client";

import { Check, Clock, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { finishExamAction } from "@/app/actions/exam-actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  QuizResultsPayload,
  QuizSessionPayload,
} from "@/lib/quiz/types";
import type { MessageDictionary } from "@/messages/tr";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "prp-quiz-results";
const QUIZ_SECONDS = 20 * 60;

const optionLabels = ["A", "B", "C", "D"];

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function QuizClient({
  dict,
  session,
}: {
  dict: MessageDictionary;
  session: QuizSessionPayload;
}) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [remaining, setRemaining] = useState(QUIZ_SECONDS);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const answersRef = useRef<(number | null)[]>(
    session.questions.map(() => null),
  );
  const finishedRef = useRef(false);

  const total = session.questions.length;
  const current = session.questions[index];
  const progressPercent = Math.round(
    ((index + (answered ? 1 : 0)) / total) * 100,
  );

  const finishQuiz = useCallback(async () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setSubmitError(null);

    /** API cevapları `question_key` veya attempt içi `question_no` ile eşleştirir; anahtar olarak stabil `question_key` kullan. */
    const answersMap: Record<string, string> = {};
    session.questionNos.forEach((qNo, i) => {
      const sel = answersRef.current[i];
      const letter =
        sel === null || sel === undefined ? "" : optionLabels[sel] ?? "";
      const key = session.questionKeys[i] ?? String(qNo);
      answersMap[key] = letter;
    });

    const result = await finishExamAction({
      apiExamId: session.apiExamId,
      attemptId: session.attemptId,
      answers: answersMap,
    });

    if (!result.ok) {
      finishedRef.current = false;
      setSubmitError(result.error);
      return;
    }

    const payload: QuizResultsPayload = {
      quizId: session.quizId,
      displayTitle: session.displayTitle,
      questions: session.questions,
      answers: session.questions.map((q, i) => ({
        questionId: q.id,
        selectedIndex: answersRef.current[i] ?? null,
      })),
      elapsedSeconds: QUIZ_SECONDS - remaining,
      serverResult: result.data,
    };

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
    router.push("/results");
  }, [remaining, router, session]);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [remaining]);

  useEffect(() => {
    if (remaining === 0) {
      void finishQuiz();
    }
  }, [remaining, finishQuiz]);

  const handleSelect = (optionIndex: number) => {
    if (answered) return;
    setSelected(optionIndex);
    setAnswered(true);
    answersRef.current[index] = optionIndex;
    if (optionIndex === current.correctIndex) {
      setCorrect((c) => c + 1);
    } else {
      setWrong((w) => w + 1);
    }
  };

  const goNext = () => {
    if (index >= total - 1) {
      void finishQuiz();
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  const timerUrgent = remaining <= 120;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      <p className="mb-4 text-center text-sm font-medium text-muted-foreground sm:text-left">
        {session.displayTitle}
      </p>
      {submitError ? (
        <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
          {submitError}
        </p>
      ) : null}
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border/80 bg-background/90 px-4 py-3 sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium shadow-sm",
              timerUrgent
                ? "border-red-300/80 bg-red-50 text-red-900 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-100"
                : "border-border/80 bg-card text-foreground",
            )}
          >
            <Clock className="size-4 shrink-0 opacity-80" aria-hidden />
            <span className="text-muted-foreground">{dict.quiz.timer}:</span>
            <span className="font-sans tabular-nums text-foreground">
              {formatTime(remaining)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-100">
              <Check className="size-4" aria-hidden />
              {correct}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-50 px-3 py-1 text-sm font-semibold text-red-900 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-100">
              <X className="size-4" aria-hidden />
              {wrong}
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-xs font-medium text-muted-foreground">
            <span>
              {dict.quiz.progress}{" "}
              <span className="text-foreground">{index + 1}</span>{" "}
              {dict.quiz.of}{" "}
              <span className="text-foreground">{total}</span>
            </span>
            <span className="tabular-nums">{Math.min(100, progressPercent)}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted shadow-inner">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.62_0.14_252)_100%)] transition-[width] duration-300 ease-out"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            />
          </div>
        </div>
      </div>

      <Card className="prp-card-elevated border-border/70 ring-0">
        <CardHeader className="space-y-4 border-b border-border/60 bg-muted/15 pb-6">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm ring-1 ring-primary/20">
              {index + 1}
            </span>
            <CardTitle className="text-left text-lg font-semibold leading-snug tracking-tight sm:text-xl">
              {current.question}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-6">
          {current.options.map((opt, i) => {
            const isSelected = selected === i;
            const showCorrect = answered && i === current.correctIndex;
            const showWrong = answered && isSelected && i !== current.correctIndex;
            return (
              <button
                key={`${current.id}-${i}`}
                type="button"
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={cn(
                  "group flex w-full gap-3 rounded-2xl border px-3 py-3.5 text-left text-sm transition-all sm:px-4",
                  showCorrect &&
                    "border-emerald-500/50 bg-emerald-50 shadow-sm dark:border-emerald-500/40 dark:bg-emerald-950/45",
                  showWrong &&
                    "border-red-500/50 bg-red-50 shadow-sm dark:border-red-500/40 dark:bg-red-950/45",
                  !showCorrect &&
                    !showWrong &&
                    isSelected &&
                    "border-primary/50 bg-primary/5 shadow-sm ring-1 ring-primary/15",
                  !showCorrect &&
                    !showWrong &&
                    !isSelected &&
                    "border-border/80 bg-card hover:border-primary/25 hover:bg-muted/40",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ring-1",
                    showCorrect &&
                      "bg-emerald-600 text-white ring-emerald-700/20 dark:bg-emerald-600",
                    showWrong && "bg-red-600 text-white ring-red-700/20 dark:bg-red-600",
                    !showCorrect &&
                      !showWrong &&
                      "bg-muted text-muted-foreground ring-border/80 group-hover:bg-background",
                  )}
                >
                  {optionLabels[i] ?? String(i + 1)}
                </span>
                <span
                  className={cn(
                    "flex-1 leading-relaxed",
                    showCorrect && "text-emerald-950 dark:text-emerald-50",
                    showWrong && "text-red-950 dark:text-red-50",
                  )}
                >
                  {opt}
                </span>
              </button>
            );
          })}
        </CardContent>
        <CardFooter className="flex justify-end border-t border-border/60 bg-muted/15 pt-6">
          <Button
            type="button"
            size="lg"
            className="h-11 min-w-[8.5rem] rounded-xl font-semibold shadow-sm"
            disabled={!answered}
            onClick={goNext}
          >
            {index >= total - 1 ? dict.quiz.finish : dict.quiz.next}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
