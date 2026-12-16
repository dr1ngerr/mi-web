import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("desarrollo-web");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Business websites", description: "Help visitors understand your services and request a quote." }, ro: { title: "Site-uri pentru firme", description: "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă." } },
  path: `/${page.slug}`,
});

export default async function DesarrolloWebPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Business websites" : "Site-uri pentru firme"} intro={locale === "en" ? "Help visitors understand your services and request a quote." : "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă."} service="web" />;
  return <SeoLandingPage page={page} />;
}
