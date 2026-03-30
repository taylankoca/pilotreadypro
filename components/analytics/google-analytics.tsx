"use client";

import Script from "next/script";

const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  if (!MEASUREMENT_ID) return null;

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
      strategy="afterInteractive"
      onLoad={() => {
        if (typeof window.gtag !== "function") return;
        window.gtag("js", new Date());
        window.gtag("config", MEASUREMENT_ID, { anonymize_ip: true });
      }}
    />
  );
}
