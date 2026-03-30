import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";

import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { LocaleHtml } from "@/components/layout/locale-html";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { locales, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

const AUTH_COOKIE = "prp-auth";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const dict = await getDictionary(locale);
  const jar = await cookies();
  const authed = Boolean(jar.get(AUTH_COOKIE)?.value);

  return (
    <LocaleHtml locale={locale}>
      <div className="flex min-h-svh flex-col">
        <GoogleAnalytics />
        <SiteHeader locale={locale} dict={dict} authed={authed} />
        <main className="prp-page flex-1">{children}</main>
        <SiteFooter locale={locale} dict={dict} />
        <CookieBanner dict={dict} />
      </div>
    </LocaleHtml>
  );
}
