"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { getConsent, saveConsent, subscribeConsent, type Consent } from "@/lib/consent";
import { useLanguage } from "./LanguageProvider";

const GA_MEASUREMENT_ID = "G-6271J0XRJ0";

export function CookieConsent() {
  const { locale, t } = useLanguage();
  const consent = useSyncExternalStore<Consent | "server">(
    subscribeConsent,
    getConsent,
    () => "server",
  );

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            id="google-analytics"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            (window.pendingAnalyticsEvents || []).forEach(({event, params}) => gtag('event', event, params));
            window.pendingAnalyticsEvents = [];
          `}</Script>
        </>
      )}

      {consent === "unset" && (
        <div
          role="region"
          aria-label={t.footer.cookies}
          className="fixed inset-x-3 bottom-20 z-[60] rounded-2xl border border-line bg-card p-5 shadow-xl md:right-4 md:bottom-4 md:left-auto md:max-w-md"
        >
          <p className="text-sm leading-relaxed text-ink">
            {t.cookies.text}{" "}
            <Link href={`/${locale}/cookies`} className="font-medium text-wine underline underline-offset-2">
              {t.cookies.more}
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => saveConsent("rejected")}
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink hover:bg-paper-deep"
            >
              {t.cookies.reject}
            </button>
            <button
              type="button"
              onClick={() => saveConsent("accepted")}
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink hover:bg-paper-deep"
            >
              {t.cookies.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
