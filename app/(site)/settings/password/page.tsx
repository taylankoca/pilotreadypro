import Link from "next/link";
import { KeyRound } from "lucide-react";
import { redirect } from "next/navigation";

import { changePasswordAction, fetchProfile } from "@/app/actions/profile-actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function PasswordSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const profile = await fetchProfile();

  if (!profile) {
    redirect("/login?callbackUrl=/settings/password");
  }

  const success = sp.ok === "1";
  const errorMsg =
    sp.error === "invalid"
      ? dict.passwordPage.errorInvalid
      : sp.error === "mismatch"
        ? dict.passwordPage.errorMismatch
        : sp.error === "short"
          ? dict.passwordPage.errorShort
          : sp.error === "missing"
            ? dict.passwordPage.errorMissing
            : null;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-8 px-4 py-12 sm:px-6">
      <div className="text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md ring-1 ring-primary/20">
          <KeyRound className="size-7" aria-hidden />
        </div>
        <h1 className="font-heading text-2xl font-bold tracking-tight">
          {dict.passwordPage.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{dict.passwordPage.subtitle}</p>
      </div>

      <Card className="prp-card-elevated overflow-hidden border-border/70 ring-0">
        <div className="h-1 bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
        <CardHeader className="sr-only">
          <CardTitle>{dict.passwordPage.title}</CardTitle>
          <CardDescription>{dict.passwordPage.subtitle}</CardDescription>
        </CardHeader>
        <form action={changePasswordAction}>
          <CardContent className="space-y-5 pt-8">
            {success ? (
              <p
                className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-sm text-foreground"
                role="status"
              >
                {dict.passwordPage.ok}
              </p>
            ) : null}
            {errorMsg ? (
              <p
                className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                role="alert"
              >
                {errorMsg}
              </p>
            ) : null}

            <div className="space-y-2">
              <Label htmlFor="current_password">{dict.passwordPage.current}</Label>
              <Input
                id="current_password"
                name="current_password"
                type="password"
                autoComplete="current-password"
                required
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new_password">{dict.passwordPage.new}</Label>
              <Input
                id="new_password"
                name="new_password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new_password_confirm">{dict.passwordPage.confirm}</Label>
              <Input
                id="new_password_confirm"
                name="new_password_confirm"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>

            <Button type="submit" className="h-11 w-full rounded-xl shadow-sm">
              {dict.passwordPage.submit}
            </Button>

            <p className="text-center">
              <Link
                href="/profile"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {dict.passwordPage.backProfile}
              </Link>
            </p>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}
