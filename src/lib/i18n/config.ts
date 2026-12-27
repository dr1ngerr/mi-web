export type Locale = "es" | "en" | "ro";

export const DEFAULT_LOCALE: Locale = "es";
export const SUPPORTED_LOCALES: Locale[] = ["es", "en", "ro"];

export const localeOptions: { code: Locale; label: string }[] = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "ro", label: "Română" },
];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "es" || value === "en" || value === "ro";
}

export function localeFromPath(pathname: string): Locale | undefined {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : undefined;
}

export function pathWithoutLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (!locale) return pathname.startsWith("/") ? pathname : `/${pathname}`;

  const path = pathname.slice(locale.length + 1).replace(/^\/+/, "");
  return path ? `/${path}` : "/";
}

/** Canonical URLs include the language for every supported locale. */
export function localizedPath(pathname: string, locale: Locale): string {
  const path = pathWithoutLocale(pathname);
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Versiones por idioma para hreflang; x-default apunta al español. */
export function languageAlternates(pathname: string): Record<Locale | "x-default", string> {
  return {
    "x-default": localizedPath(pathname, DEFAULT_LOCALE),
    es: localizedPath(pathname, "es"),
    en: localizedPath(pathname, "en"),
    ro: localizedPath(pathname, "ro"),
  };
}
