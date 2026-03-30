import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <ForgotPasswordForm dict={dict} />
    </div>
  );
}
