"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { TR, US, DE, FR, SA, IT, ES } from "country-flag-icons/react/3x2";

import { locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const LANGUAGE_NAMES: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  ar: "العربية",
  it: "Italiano",
  es: "Español",
};

const FLAG_BY_LOCALE: Record<Locale, typeof TR> = {
  tr: TR,
  en: US,
  de: DE,
  fr: FR,
  ar: SA,
  it: IT,
  es: ES,
};

function Flag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const Cmp = FLAG_BY_LOCALE[locale];
  return (
    <Cmp
      className={cn(
        "h-4 w-6 shrink-0 overflow-hidden rounded-sm shadow-sm ring-1 ring-black/10 dark:ring-white/10",
        className,
      )}
      aria-hidden
    />
  );
}

export function LocaleSelect({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const navigateTo = (nextLocale: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      router.push(`/${nextLocale}`);
    } else {
      segments[0] = nextLocale;
      router.push(`/${segments.join("/")}`);
    }
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        id="locale-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="locale-select-listbox"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 min-w-[11.5rem] cursor-pointer items-center gap-2 rounded-lg border border-border/80 bg-background py-1.5 pl-2.5 pr-8 text-left text-sm font-medium text-foreground shadow-sm outline-none transition-colors hover:border-border focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        aria-label="Language"
      >
        <Flag locale={locale} />
        <span className="min-w-0 flex-1 truncate">{LANGUAGE_NAMES[locale]}</span>
      </button>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />

      {open ? (
        <ul
          id="locale-select-listbox"
          role="listbox"
          aria-labelledby="locale-select-trigger"
          className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[11.5rem] overflow-hidden rounded-lg border border-border/80 bg-popover py-1 text-popover-foreground shadow-md"
        >
          {locales.map((code) => (
            <li key={code} role="none">
              <button
                type="button"
                role="option"
                aria-selected={code === locale}
                onClick={() => navigateTo(code)}
                className={cn(
                  "flex w-full items-center gap-2 px-2.5 py-2 text-left text-sm transition-colors",
                  code === locale
                    ? "bg-muted font-medium"
                    : "hover:bg-muted/70",
                )}
              >
                <Flag locale={code} />
                <span className="min-w-0 flex-1">{LANGUAGE_NAMES[code]}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
