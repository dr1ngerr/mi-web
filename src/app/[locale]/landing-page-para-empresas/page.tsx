import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { servicePages } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = servicePages.find((item) => item.slug === "landing-page-para-empresas")!;

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "Landing pages for businesses", description: "Give each campaign a focused page with a clear way to get in touch." }, ro: { title: "Pagini de prezentare pentru firme", description: "Oferă fiecărei campanii o pagină dedicată cu o modalitate clară de contact." } },
  path: `/${page.slug}`,
});

export default async function LandingPageParaEmpresasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "Landing pages for businesses" : "Pagini de prezentare pentru firme"} intro={locale === "en" ? "Give each campaign a focused page with a clear way to get in touch." : "Oferă fiecărei campanii o pagină dedicată cu o modalitate clară de contact."} service="web" />;
  return <SeoLandingPage page={page} />;
}
