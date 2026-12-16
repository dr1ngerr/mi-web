import type { Locale } from "./i18n/config";

/** Importes y periodicidad editables en un solo sitio. */
export const PRICES = {
  landing: { amount: 300, basis: "project" },
  multiSectionWebsite: { amount: 450, basis: "project" },
  webMaintenance: { amount: 25, basis: "month" },
  websiteImprovements: { amount: 150, basis: "project" },
  fullRedesign: { amount: 450, basis: "project" },
  localSeo: { amount: 120, basis: "project" },
  automation: { amount: 200, basis: "project" },
  automationSupport: { amount: 40, basis: "month" },
  customSoftware: { amount: 650, basis: "project" },
  softwareSupport: { amount: 60, basis: "month" },
  hourlyChanges: { amount: 25, basis: "hour" },
} as const;

export type PriceKey = keyof typeof PRICES;
type PriceBasis = (typeof PRICES)[PriceKey]["basis"];

const localeTags: Record<Locale, string> = {
  es: "es-ES",
  en: "en-IE",
  ro: "ro-RO",
};

const fromLabels: Record<Locale, string> = {
  es: "desde ",
  en: "from ",
  ro: "de la ",
};

const periodLabels: Record<Locale, Record<Exclude<PriceBasis, "project">, string>> = {
  es: { month: "/mes", hour: "/hora" },
  en: { month: "/month", hour: "/hour" },
  ro: { month: "/lună", hour: "/oră" },
};

/** Devuelve el precio visible, manteniendo formato, moneda e idioma consistentes. */
export function getPriceLabel(key: PriceKey, locale: Locale): string {
  const { amount: value, basis } = PRICES[key];
  const amount = new Intl.NumberFormat(localeTags[locale], { maximumFractionDigits: 0 }).format(
    value,
  );
  const money = locale === "en" ? `€${amount}` : `${amount}\u00a0€`;
  const prefix = basis === "hour" ? "" : fromLabels[locale];
  const suffix = basis === "project" ? "" : periodLabels[locale][basis];

  return `${prefix}${money}${suffix}`;
}
