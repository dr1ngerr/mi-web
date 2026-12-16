import { ServiceTranslation } from "@/components/ServiceTranslation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { servicePages } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = servicePages.find((item) => item.slug === "automatizacion-whatsapp-empresas")!;

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  localized: { en: { title: "WhatsApp automation", description: "Organise incoming enquiries and automate routine replies." }, ro: { title: "Automatizări pentru WhatsApp", description: "Organizează solicitările primite și automatizează răspunsurile repetitive." } },
  path: `/${page.slug}`,
});

export default async function AutomatizacionWhatsappEmpresasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") return <ServiceTranslation locale={locale} title={locale === "en" ? "WhatsApp automation" : "Automatizări pentru WhatsApp"} intro={locale === "en" ? "Organise incoming enquiries and automate routine replies." : "Organizează solicitările primite și automatizează răspunsurile repetitive."} service="automatizacion" />;
  return <SeoLandingPage page={page} />;
}
