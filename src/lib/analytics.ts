import { getConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    pendingAnalyticsEvents?: { event: string; params: Record<string, unknown> }[];
  }
}

type AnalyticsEvent =
  | "contact_view"
  | "contact_form_start"
  | "generate_lead"
  | "whatsapp_click"
  | "email_click";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

/** Envía eventos a Google Analytics solo después del consentimiento de medición. */
export function trackEvent(event: AnalyticsEvent, params: AnalyticsParams = {}): boolean {
  if (typeof window === "undefined" || getConsent() !== "accepted") return false;

  window.dataLayer = window.dataLayer ?? [];
  const payload = {
    page_path: window.location.pathname,
    page_location: window.location.href,
    page_title: document.title,
    language: document.documentElement.lang || "es",
    ...params,
  };
  window.dataLayer.push({ event, ...payload });

  if (window.gtag) {
    window.gtag("event", event, payload);
  } else {
    window.pendingAnalyticsEvents = window.pendingAnalyticsEvents ?? [];
    window.pendingAnalyticsEvents.push({ event, params: payload });
  }
  return true;
}
