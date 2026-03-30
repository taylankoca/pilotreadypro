"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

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
import type { MessageDictionary } from "@/messages/en";

export function ForgotPasswordForm({
  dict,
}: {
  dict: MessageDictionary;
}) {
  const [sent, setSent] = useState(false);

  return (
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <CardContent className="space-y-4 pt-8">
            <div className="space-y-2">
              <Label htmlFor="email">{dict.auth.email}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={sent}
                className="h-11 rounded-xl border-border/80 bg-background shadow-sm"
              />
            </div>
            {sent ? (
              <p className="text-sm text-muted-foreground" role="status">
                {dict.auth.forgotSuccess}
              </p>
            ) : null}
          </CardContent>
          <CardFooter className="pb-8 pt-2">
            <Button
              type="submit"
              className="h-11 w-full rounded-xl font-semibold shadow-sm"
              disabled={sent}
            >
              {dict.auth.forgotSubmit}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
