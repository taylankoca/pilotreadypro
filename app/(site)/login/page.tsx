import Link from "next/link";
import { Lock } from "lucide-react";

import { loginAction } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const callbackUrl = sp.callbackUrl ?? "/dashboard";

  const errorMsg =
    sp.error === "invalid"
      ? dict.auth.loginErrorInvalid
      : sp.error === "session"
        ? dict.auth.loginErrorSession
        : sp.error === "missing"
          ? dict.auth.loginErrorMissing
          : sp.error === "network"
            ? dict.auth.loginErrorNetwork
            : null;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-8 px-4 py-14 sm:px-6">
      <div className="text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md ring-1 ring-primary/20">
          <Lock className="size-7" aria-hidden />
        </div>
        <h1 className="font-heading text-2xl font-bold tracking-tight">
          {dict.auth.loginTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{dict.auth.loginSubtitle}</p>
      </div>

      <Card className="prp-card-elevated overflow-hidden border-border/70 ring-0">
        <div className="h-1 bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
        <CardHeader className="sr-only">
          <CardTitle>{dict.auth.loginTitle}</CardTitle>
          <CardDescription>{dict.auth.loginSubtitle}</CardDescription>
        </CardHeader>
        <form action={loginAction}>
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          <CardContent className="space-y-5 pt-8">
            {errorMsg ? (
              <p
                className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                role="alert"
              >
                {errorMsg}
              </p>
            ) : null}
            <div className="space-y-2">
              <Label htmlFor="email">{dict.auth.email}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{dict.auth.password}</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pb-8 pt-2">
            <Button type="submit" className="h-11 w-full rounded-xl font-semibold shadow-sm">
              {dict.auth.submit}
            </Button>
            <Link
              href="/forgot-password"
              className="text-center text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {dict.auth.forgot}
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
