import { ServiceTranslation } from "@/components/ServiceTranslation";
import { LocalServicePage } from "@/components/LocalServicePage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("automatizacion-empresas-la-rioja");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Business automation in La Rioja", description: "Connect the tools your team uses and reduce repetitive work." }, ro: { title: "Automatizarea activității în La Rioja", description: "Conectează instrumentele echipei și redu munca repetitivă." } },
  path: `/${page.slug}`,
});

export default async function AutomatizacionEmpresasLaRiojaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Business automation in La Rioja" : "Automatizarea activității în La Rioja"} intro={locale === "en" ? "Connect the tools your team uses and reduce repetitive work." : "Conectează instrumentele echipei și redu munca repetitivă."} service="automatizacion" />;
  return <LocalServicePage page={page} />;
}
