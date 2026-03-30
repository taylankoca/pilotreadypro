import Link from "next/link";
import { Plane } from "lucide-react";

import type { Locale } from "@/lib/i18n/config";
import type { MessageDictionary } from "@/messages/en";

export function SiteFooter({
  locale,
  dict,
}: {
  locale: Locale;
  dict: MessageDictionary;
}) {
  return (
    <footer className="border-t border-border/80 bg-[linear-gradient(180deg,oklch(0.97_0.012_250)_0%,oklch(0.955_0.014_250)_100%)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card text-muted-foreground shadow-sm">
            <Plane className="size-4" aria-hidden />
          </span>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-heading text-sm font-semibold text-foreground">
              {dict.footer.credit}
            </p>
            <p>
              <span>{dict.footer.by}</span>{" "}
              <Link
                href="https://livstag.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                {dict.footer.author}
              </Link>
            </p>
          </div>
        </div>
        <p className="text-xs tabular-nums text-muted-foreground" lang={locale}>
          © {new Date().getFullYear()} · {dict.footer.credit}
        </p>
      </div>
    </footer>
  );
}
