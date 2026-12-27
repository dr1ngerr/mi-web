import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { isProjectSlug, projectDictionaries } from "@/lib/i18n/projects";
import { languageAlternates, localizedPath, isLocale, DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale: routeLocale } = await params;
  const locale: Locale = isLocale(routeLocale) ? routeLocale : DEFAULT_LOCALE;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Proyecto no encontrado" };

  const copy = isProjectSlug(study.slug) ? projectDictionaries[locale][study.slug] : null;
  const title = locale === "es" || !copy ? study.metaTitle : `${copy.title} | Andrei Benedec`;
  const description = locale === "es" || !copy ? study.metaDescription : copy.teaser;
  const canonical = localizedPath(`/proyectos/${study.slug}`, locale);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(`/proyectos/${study.slug}`),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      images: [
        {
          url: study.coverImage,
          alt: study.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [study.coverImage],
    },
  };
}

export default async function ProyectoCasoPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <CaseStudyPage study={study} />;
}
