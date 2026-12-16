import { notFound } from "next/navigation";
import { catalog } from "@/content/services";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { ServiceTranslation } from "@/components/ServiceTranslation";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const occupied = new Set([
    "contacto", "proyectos", "sobre-mi", "solicitudes", "cookies", "privacidad", "aviso-legal",
  ]);

  return catalog.map(({ slug, localized, title, metaTitle, metaDescription, headline, intro, points, cta }) => {
    if (occupied.has(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`Ruta de servicio inválida, duplicada o reservada: ${slug}`);
    }
    occupied.add(slug);
    const texts = [title, metaTitle, metaDescription, headline, intro, cta, ...points];
    for (const translation of Object.values(localized)) {
      texts.push(translation.title, translation.description);
    }
    if (!points.length || texts.some(text => !text.trim())) {
      throw new Error(`Contenido incompleto en el servicio ${slug}`);
    }
    return { slug };
  });
}

async function resolvePage(params: Props["params"]) {
  const { locale, slug } = await params;
  const page = catalog.find(item => item.slug === slug);
  if (!page || !isLocale(locale)) notFound();
  return { page, locale };
}

export async function generateMetadata({ params }: Props) {
  const { page, locale } = await resolvePage(params);
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    localized: page.localized,
    path: `/${page.slug}`,
  }, locale);
}

export default async function ServicePage({ params }: Props) {
  const { page, locale } = await resolvePage(params);
  if (locale === "es") return <SeoLandingPage page={page} />;

  const copy = page.localized[locale];
  return (
    <ServiceTranslation
      locale={locale}
      title={copy.title}
      intro={copy.description}
      service={page.service}
    />
  );
}
