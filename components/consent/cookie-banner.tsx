"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

import type { MessageDictionary } from "@/messages/tr";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "prp-consent";

type ConsentState = "accepted" | "rejected" | null;

function applyGtagConsent(mode: "granted" | "denied") {
  if (typeof window === "undefined") return;
  const w = window as Window & {
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag !== "function") return;
  const analytics = mode === "granted" ? "granted" : "denied";
  w.gtag("consent", "update", {
    ad_storage: analytics,
    ad_user_data: analytics,
    ad_personalization: analytics,
    analytics_storage: analytics,
  });
}

export function CookieBanner({ dict }: { dict: MessageDictionary }) {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ConsentState;
      if (stored === "accepted") {
        applyGtagConsent("granted");
        setConsent("accepted");
      } else if (stored === "rejected") {
        applyGtagConsent("denied");
        setConsent("rejected");
      }
    } catch {
      // ignore
    }
    setReady(true);
  }, []);

  if (!ready || consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-2xl border border-border/80 bg-background shadow-[0_12px_40px_-12px_rgba(15,23,42,0.35)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:left-auto sm:max-w-lg"
    >
      <div className="h-1 bg-[linear-gradient(90deg,var(--primary)_0%,oklch(0.72_0.14_252)_100%)]" />
      <div className="flex gap-4 p-5">
        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary ring-1 ring-border/80">
          <Cookie className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1 space-y-3">
          <div className="space-y-1">
            <p
              id="cookie-banner-title"
              className="font-heading text-sm font-semibold text-foreground"
            >
              {dict.consent.title}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {dict.consent.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-lg"
              onClick={() => {
                try {
                  localStorage.setItem(STORAGE_KEY, "rejected");
                } catch {
                  // ignore
                }
                applyGtagConsent("denied");
                setConsent("rejected");
              }}
            >
              {dict.consent.reject}
            </Button>
            <Button
              type="button"
              size="sm"
              className="rounded-lg font-semibold shadow-sm"
              onClick={() => {
                try {
                  localStorage.setItem(STORAGE_KEY, "accepted");
                } catch {
                  // ignore
                }
                applyGtagConsent("granted");
                setConsent("accepted");
              }}
            >
              {dict.consent.accept}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
