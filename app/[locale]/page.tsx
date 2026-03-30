import Link from "next/link";
import { ListChecks, Shuffle, Timer } from "lucide-react";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  const features = [
    {
      icon: Timer,
      title: dict.home.featureTimed,
      detail: dict.dashboard.minutes,
    },
    {
      icon: Shuffle,
      title: dict.home.featureRandom,
      detail: dict.dashboard.questions,
    },
    {
      icon: ListChecks,
      title: dict.home.featureReview,
      detail: dict.results.review,
    },
  ] as const;

  return (
    <div className="overflow-x-hidden">
      <section className="prp-hero relative px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="prp-hero-grid" aria-hidden />
        <div className="prp-horizon" aria-hidden />
        <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
          <p className="prp-pill mx-auto mb-6 max-w-[min(100%,42rem)] px-3 py-1.5 text-center text-[13px] leading-snug sm:text-sm">
            {dict.meta.description}
          </p>
          <h1 className="font-heading text-balance text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
            {dict.home.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
            {dict.home.heroSubtitle}
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Link
              href={`/${locale}/login`}
              className="inline-flex h-11 min-h-[2.75rem] w-full items-center justify-center rounded-xl bg-white px-6 text-sm font-semibold text-slate-900 shadow-lg shadow-black/20 ring-1 ring-white/30 transition hover:bg-white/95 sm:w-auto sm:min-w-[10rem]"
            >
              {dict.home.ctaLogin}
            </Link>
            <Link
              href={`/${locale}/dashboard`}
              className="inline-flex h-11 min-h-[2.75rem] w-full items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-white/15 sm:w-auto sm:min-w-[10rem]"
            >
              {dict.home.ctaDashboard}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl -mt-8 px-4 pb-16 sm:-mt-12 sm:px-6 sm:pb-24">
        <div className="grid auto-rows-fr gap-5 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, detail }) => (
            <Card
              key={title}
              className="prp-card-elevated flex h-full flex-col border-border/70 ring-0"
            >
              <CardHeader className="pb-2">
                <div className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                  <Icon className="size-5" aria-hidden />
                </div>
                <CardTitle className="text-left text-base font-semibold leading-snug">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="mt-auto text-left text-sm text-muted-foreground">
                {detail}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-dashed border-border/80 bg-muted/30 p-6 text-center sm:p-8">
          <p className="font-heading text-lg font-semibold text-foreground">
            {dict.dashboard.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {dict.dashboard.subtitle}
          </p>
        </div>
      </section>
    </div>
  );
}
