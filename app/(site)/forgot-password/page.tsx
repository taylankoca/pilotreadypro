import Link from "next/link";
import { Mail } from "lucide-react";

import { forgotPasswordAction } from "@/app/auth-actions";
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

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const sent = sp.sent === "1";

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="space-y-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md ring-1 ring-primary/20">
            <Mail className="size-7" aria-hidden />
          </div>
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            {dict.auth.forgotTitle}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{dict.auth.forgotSubtitle}</p>
        </div>

        <Card className="prp-card-elevated overflow-hidden border-border/70 ring-0">
          <div className="h-1 bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
          <CardHeader className="sr-only">
            <CardTitle>{dict.auth.forgotTitle}</CardTitle>
            <CardDescription>{dict.auth.forgotSubtitle}</CardDescription>
          </CardHeader>
          {sent ? (
            <CardContent className="space-y-4 pt-8">
              <p className="text-sm text-muted-foreground" role="status">
                {dict.auth.forgotSuccess}
              </p>
              <Link
                href="/login"
                className="inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {dict.nav.login}
              </Link>
            </CardContent>
          ) : (
            <form action={forgotPasswordAction}>
              <CardContent className="space-y-4 pt-8">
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
              </CardContent>
              <CardFooter className="pb-8 pt-2">
                <Button
                  type="submit"
                  className="h-11 w-full rounded-xl font-semibold shadow-sm"
                >
                  {dict.auth.forgotSubmit}
                </Button>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
