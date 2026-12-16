import type { Metadata } from "next";
import { DEFAULT_LOCALE, isLocale, languageAlternates, localizedPath, type Locale } from "./i18n/config";

type LocalizedCopy = Partial<Record<Locale, { title: string; description: string }>>;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  localized?: LocalizedCopy;
  robots?: Metadata["robots"];
};

type LocalePageProps = { params: Promise<{ locale: string }> };

/** Metadata helper for paths rendered under app/[locale]. */
export function buildPageMetadata(input: PageMetadataInput, locale: Locale): Metadata {
  const copy = input.localized?.[locale] ?? input;
  const canonical = localizedPath(input.path, locale);
  const localeTags: Record<Locale, string> = {
    es: "es_ES",
    en: "en_GB",
    ro: "ro_RO",
  };

  return {
    title: copy.title,
    description: copy.description,
    ...(input.robots && { robots: input.robots }),
    alternates: {
      canonical,
      languages: languageAlternates(input.path),
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      type: "website",
      locale: localeTags[locale],
      siteName: "Andrei Benedec",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: copy.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ["/opengraph-image"],
    },
  };
}

export function createPageMetadata(input: PageMetadataInput) {
  return async ({ params }: LocalePageProps): Promise<Metadata> => {
    const { locale: routeLocale } = await params;
    const locale = isLocale(routeLocale) ? routeLocale : DEFAULT_LOCALE;
    return buildPageMetadata(input, locale);
  };
}
