import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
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

  const canonical = localizedPath(`/proyectos/${study.slug}`, locale);
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: {
      canonical,
      languages: languageAlternates(`/proyectos/${study.slug}`),
    },
    openGraph: {
      title: study.metaTitle,
      description: study.metaDescription,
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
      title: study.metaTitle,
      description: study.metaDescription,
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
