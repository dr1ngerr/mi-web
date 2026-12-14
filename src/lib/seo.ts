import type { Metadata } from "next";

/** Metadata común para landings de servicio / locales. */
export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: input.path,
      type: "website",
      locale: "es_ES",
      siteName: "Andrei Benedec",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: input.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: ["/opengraph-image"],
    },
  };
}
