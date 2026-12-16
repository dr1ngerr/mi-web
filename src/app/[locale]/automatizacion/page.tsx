import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("automatizacion");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Business automation", description: "Connect the tools your team uses and reduce repetitive work." }, ro: { title: "Automatizarea activității", description: "Conectează instrumentele echipei și redu munca repetitivă." } },
  path: `/${page.slug}`,
});

export default async function AutomatizacionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Business automation" : "Automatizarea activității"} intro={locale === "en" ? "Connect the tools your team uses and reduce repetitive work." : "Conectează instrumentele echipei și redu munca repetitivă."} service="automatizacion" />;
  return <SeoLandingPage page={page} />;
}
