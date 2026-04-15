import Link from "next/link";
import { PlayCircle } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import examsManifest from "@/data/exams-manifest.json";
import { loadRawExam } from "@/lib/quiz/exam-imports";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function DashboardPage() {
  const dict = await getDictionary();

  const exams = await Promise.all(
    examsManifest.exams.map(async (exam) => {
      const raw = await loadRawExam(exam.fileBase);
      return {
        id: exam.id,
        title: raw.meta.title,
        aircraft: raw.meta.aircraft,
      };
    }),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {dict.nav.dashboard}
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.dashboard.title}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{dict.dashboard.subtitle}</p>
        <p>
          <Link
            href="/exam-history"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {dict.dashboard.viewHistory}
          </Link>
        </p>
      </header>

      <div className="flex w-full flex-col gap-6">
        {exams.map((exam) => (
          <Card
            key={exam.id}
            className="prp-card-elevated group w-full overflow-hidden border-border/70 ring-0 transition hover:border-primary/25"
          >
            <div className="h-1.5 w-full bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
            <CardHeader className="space-y-3">
              <div className="flex w-full items-start justify-between gap-3">
                <div className="min-w-0">
                  <CardTitle className="font-heading text-xl font-semibold leading-snug">
                    {exam.title}
                  </CardTitle>
                  <CardDescription className="mt-1.5 text-sm">
                    {exam.aircraft} · {dict.dashboard.questions} · {dict.dashboard.minutes}
                  </CardDescription>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary ring-1 ring-border/80">
                  <PlayCircle className="size-6" aria-hidden />
                </span>
              </div>
            </CardHeader>
            <CardFooter className="w-full border-t border-border/60 bg-muted/20 pt-5">
              <Link
                href={`/quiz?quiz=${exam.id}`}
                className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm ring-1 ring-primary/20 transition hover:bg-primary/92"
              >
                {dict.dashboard.startQuiz}
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
