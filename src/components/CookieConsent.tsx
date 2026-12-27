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
          className="cookie-bar fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] text-paper shadow-[0_-16px_40px_-20px_rgb(23_20_15/0.55)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8 md:py-3.5 lg:px-8">
            <p className="text-sm leading-relaxed">
              {t.cookies.text}{" "}
              <Link href={`/${locale}/cookies`} className="font-semibold whitespace-nowrap underline decoration-blush decoration-2 underline-offset-4 hover:text-blush">
                {t.cookies.more}
              </Link>
            </p>
            {/* Mismo peso visual para las dos opciones: rechazar debe ser tan fácil como aceptar */}
            <div className="grid shrink-0 grid-cols-2 gap-2.5">
              {([["rejected", t.cookies.reject], ["accepted", t.cookies.accept]] as const).map(([choice, label]) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => saveConsent(choice)}
                  className="min-h-11 rounded-full bg-paper px-7 text-sm font-semibold text-ink transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
