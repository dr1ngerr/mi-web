import { ServiceTranslation } from "@/components/ServiceTranslation";
import { LocalServicePage } from "@/components/LocalServicePage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("desarrollo-software-la-rioja");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Custom business software in La Rioja", description: "Manage your business processes in one application designed around your team." }, ro: { title: "Software la comandă în La Rioja", description: "Gestionează procesele firmei într-o aplicație adaptată echipei tale." } },
  path: `/${page.slug}`,
});

export default async function DesarrolloSoftwareLaRiojaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Custom business software in La Rioja" : "Software la comandă în La Rioja"} intro={locale === "en" ? "Manage your business processes in one application designed around your team." : "Gestionează procesele firmei într-o aplicație adaptată echipei tale."} service="software" />;
  return <LocalServicePage page={page} />;
}
