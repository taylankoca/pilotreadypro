import type { Metadata } from "next";
import { cookies } from "next/headers";

import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookies";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dict = await getDictionary();
  const jar = await cookies();
  const authed = Boolean(jar.get(ACCESS_TOKEN_COOKIE)?.value);

  return (
    <div className="flex min-h-svh flex-col">
      <GoogleAnalytics />
      <SiteHeader dict={dict} authed={authed} />
      <main className="prp-page flex-1">{children}</main>
      <SiteFooter dict={dict} />
      <CookieBanner dict={dict} />
    </div>
  );
}
