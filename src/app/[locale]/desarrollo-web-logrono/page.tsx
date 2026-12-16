import { ServiceTranslation } from "@/components/ServiceTranslation";
import { LocalServicePage } from "@/components/LocalServicePage";
import { localLandings } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = localLandings.find((item) => item.slug === "desarrollo-web-logrono")!;

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Business websites in Logroño", description: "Help visitors understand your services and request a quote." }, ro: { title: "Site-uri pentru firme în Logroño", description: "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă." } },
  path: `/${page.slug}`,
});

export default async function DesarrolloWebLogronoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Business websites in Logroño" : "Site-uri pentru firme în Logroño"} intro={locale === "en" ? "Help visitors understand your services and request a quote." : "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă."} service="web" />;
  return <LocalServicePage page={page} />;
}
