import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("desarrollo-software");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Custom business software", description: "Manage your business processes in one application designed around your team." }, ro: { title: "Software la comandă", description: "Gestionează procesele firmei într-o aplicație adaptată echipei tale." } },
  path: `/${page.slug}`,
});

export default async function DesarrolloSoftwarePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Custom business software" : "Software la comandă"} intro={locale === "en" ? "Manage your business processes in one application designed around your team." : "Gestionează procesele firmei într-o aplicație adaptată echipei tale."} service="software" />;
  return <SeoLandingPage page={page} />;
}
