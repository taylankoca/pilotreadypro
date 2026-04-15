import Link from "next/link";
import { User } from "lucide-react";
import { redirect } from "next/navigation";

import { fetchProfile, updateProfileAction } from "@/app/actions/profile-actions";
import { ApiFeaturesCard } from "@/components/account/api-features-card";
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

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const dict = await getDictionary();
  const sp = await searchParams;
  const profile = await fetchProfile();

  if (!profile) {
    redirect("/login?callbackUrl=/profile");
  }

  const success = sp.ok === "1";
  const errorMsg =
    sp.error === "update"
      ? dict.profile.updateError
      : sp.error === "empty"
        ? dict.profile.emptyError
        : null;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          {dict.nav.profile}
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.profile.title}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{dict.profile.subtitle}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,28rem)_1fr] lg:items-start">
        <Card className="prp-card-elevated border-border/70 ring-0">
          <div className="h-1.5 w-full bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
          <CardHeader className="space-y-1">
            <div className="flex items-start gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary ring-1 ring-border/80">
                <User className="size-6" aria-hidden />
              </span>
              <div>
                <CardTitle className="font-heading text-xl">{dict.profile.title}</CardTitle>
                <CardDescription className="mt-1">{dict.profile.subtitle}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <form action={updateProfileAction}>
            <CardContent className="space-y-5 pt-0">
              {success ? (
                <p
                  className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-sm text-foreground"
                  role="status"
                >
                  {dict.profile.saved}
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
                <Label htmlFor="email">{dict.profile.email}</Label>
                <Input
                  id="email"
                  name="email_display"
                  type="email"
                  readOnly
                  defaultValue={profile.email}
                  className="h-11 cursor-not-allowed rounded-xl border-border/80 bg-muted/40 text-muted-foreground shadow-sm"
                  aria-describedby="email-hint"
                />
                <p id="email-hint" className="text-xs text-muted-foreground">
                  {dict.profile.emailHint}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="full_name">{dict.profile.fullName}</Label>
                <Input
                  id="full_name"
                  name="full_name"
                  type="text"
                  autoComplete="name"
                  defaultValue={profile.full_name ?? ""}
                  className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{dict.profile.phone}</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  defaultValue={profile.phone ?? ""}
                  className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
                />
              </div>

              <Button type="submit" className="h-11 w-full rounded-xl shadow-sm">
                {dict.profile.save}
              </Button>

              <p className="text-center">
                <Link
                  href="/settings/password"
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {dict.profile.linkPassword}
                </Link>
              </p>
            </CardContent>
          </form>
        </Card>

        <ApiFeaturesCard dict={dict} />
      </div>
    </div>
  );
}
