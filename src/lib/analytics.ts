import { getConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

type AnalyticsEvent =
  | "contact_view"
  | "contact_form_start"
  | "generate_lead"
  | "whatsapp_click"
  | "email_click";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

/** Envía eventos a Tag Manager solo después del consentimiento de medición. */
export function trackEvent(event: AnalyticsEvent, params: AnalyticsParams = {}): boolean {
  if (typeof window === "undefined" || getConsent() !== "accepted") return false;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event,
    page_path: window.location.pathname,
    page_location: window.location.href,
    page_title: document.title,
    language: document.documentElement.lang || "es",
    ...params,
  });
  return true;
}
