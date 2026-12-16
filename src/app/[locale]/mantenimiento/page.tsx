import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("mantenimiento");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Website maintenance", description: "Keep your website up to date and get support after launch." }, ro: { title: "Mentenanță web", description: "Menține site-ul actualizat și primește asistență după lansare." } },
  path: `/${page.slug}`,
});

export default async function MantenimientoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Website maintenance" : "Mentenanță web"} intro={locale === "en" ? "Keep your website up to date and get support after launch." : "Menține site-ul actualizat și primește asistență după lansare."} service="web" />;
  return <SeoLandingPage page={page} />;
}
