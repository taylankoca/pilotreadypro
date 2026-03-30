import Link from "next/link";
import { Compass } from "lucide-react";

import { logoutAction } from "@/app/[locale]/auth-actions";
import type { Locale } from "@/lib/i18n/config";
import type { MessageDictionary } from "@/messages/en";
import { Button } from "@/components/ui/button";

import { LocaleSelect } from "./locale-select";

export async function SiteHeader({
  locale,
  dict,
  authed,
}: {
  locale: Locale;
  dict: MessageDictionary;
  authed: boolean;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 shadow-[0_1px_0_oklch(0_0_0_/4%)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group flex min-w-0 shrink-0 items-center gap-2.5 font-heading text-base font-semibold tracking-tight text-foreground"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-primary/20 transition-transform group-hover:scale-[1.02]">
            <Compass className="size-5" aria-hidden />
          </span>
          <span className="truncate leading-tight">{dict.meta.title}</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-1 text-sm sm:flex-1 sm:justify-center">
          <Link
            href={`/${locale}`}
            className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {dict.nav.home}
          </Link>
          {authed ? (
            <Link
              href={`/${locale}/dashboard`}
              className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {dict.nav.dashboard}
            </Link>
          ) : null}
        </nav>
        <div className="flex flex-wrap items-center justify-end gap-2 sm:min-w-[220px] sm:justify-end sm:gap-3">
          <LocaleSelect locale={locale} />
          {authed ? (
            <form action={logoutAction.bind(null, locale)}>
              <Button type="submit" variant="outline" size="sm" className="shadow-sm">
                {dict.nav.logout}
              </Button>
            </form>
          ) : (
            <Link
              href={`/${locale}/login`}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm ring-1 ring-primary/15 transition-colors hover:bg-primary/92"
            >
              {dict.nav.login}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
