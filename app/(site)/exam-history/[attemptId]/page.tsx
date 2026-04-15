import Link from "next/link";
import { ArrowLeft, Award } from "lucide-react";
import { redirect } from "next/navigation";

import { fetchExamAttemptDetail } from "@/app/actions/exam-history-actions";
import { AttemptReviewClient } from "@/components/exam-history/attempt-review-client";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { loadRawExam } from "@/lib/quiz/exam-imports";
import { getExamEntry, getQuizSlugByApiExamId } from "@/lib/quiz/exam-registry";
import { buildAttemptReviewRows } from "@/lib/quiz/attempt-review-rows";
import type { RawExam } from "@/lib/quiz/raw-types";
import { cn } from "@/lib/utils";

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

function percentFromDetail(detail: {
  score?: number | null;
  correct_count?: number | null;
  total_questions?: number | null;
}): number {
  if (
    typeof detail.score === "number" &&
    detail.score >= 0 &&
    detail.score <= 100
  ) {
    return Math.round(detail.score);
  }
  const c = detail.correct_count;
  const t = detail.total_questions;
  if (typeof c === "number" && typeof t === "number" && t > 0) {
    return Math.round((c / t) * 100);
  }
  return 0;
}

export default async function ExamAttemptDetailPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const dict = await getDictionary();
  const { attemptId: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id) || id < 1) {
    redirect("/exam-history");
  }

  const fetched = await fetchExamAttemptDetail(id);
  if (!fetched.ok) {
    if (fetched.reason === "unauthorized") {
      redirect(
        "/login?callbackUrl=" + encodeURIComponent(`/exam-history/${id}`),
      );
    }
    redirect("/exam-history");
  }
  const detail = fetched.data;

  const slug = getQuizSlugByApiExamId(detail.exam_id);
  let raw: RawExam | null = null;
  if (slug) {
    const entry = getExamEntry(slug);
    if (entry) {
      try {
        raw = await loadRawExam(entry.fileBase);
      } catch {
        raw = null;
      }
    }
  }

  const rows = buildAttemptReviewRows(detail, raw);
  const percent = percentFromDetail(detail);
  const strong = percent >= 75;

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-10 sm:px-6">
      <p>
        <Link
          href="/exam-history"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {dict.history.backToList}
        </Link>
      </p>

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
            <p className="text-sm font-medium text-primary">
              {detail.exam_title ?? `Sınav #${detail.exam_id}`}
            </p>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {dict.history.detailTitle}
            </h1>
            <p className="text-sm text-muted-foreground">
              {dict.history.finished}: {formatDate(detail.finished_at)}
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-4 py-2 text-sm font-semibold tabular-nums text-foreground">
                {dict.results.scoreLabel}: {formatScore(detail)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <AttemptReviewClient dict={dict} rows={rows} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/exam-history"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-xl px-8 font-semibold",
          )}
        >
          {dict.history.backToList}
        </Link>
        <Link
          href="/dashboard"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-xl px-8 font-semibold shadow-sm",
          )}
        >
          {dict.nav.dashboard}
        </Link>
      </div>
    </div>
  );
}
