"use client";

import { useEffect } from "react";

import { isRtl } from "@/lib/i18n/config";

export function LocaleHtml({
  locale,
  children,
}: {
  locale: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl(locale) ? "rtl" : "ltr";
  }, [locale]);

  return <>{children}</>;
}
