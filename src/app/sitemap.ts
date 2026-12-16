import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { localLandings, servicePages } from "@/lib/content";
import { languageAlternates, localizedPath, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n/config";

const baseUrl = "https://www.andreibenedec.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/proyectos", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/contacto", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/sobre-mi", changeFrequency: "monthly" as const, priority: 0.7 },
    ...servicePages.map((page) => ({ path: `/${page.slug}`, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...localLandings.map((page) => ({ path: `/${page.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...caseStudies.map((study) => ({ path: `/proyectos/${study.slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
  ];

  return routes.flatMap((route) => {
    const languages = languageAlternates(route.path);
    return SUPPORTED_LOCALES.map((locale: Locale) => ({
      url: `${baseUrl}${localizedPath(route.path, locale)}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languages).map(([language, path]) => [language, `${baseUrl}${path}`]),
        ),
      },
    }));
  });
}
