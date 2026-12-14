import { LocalServicePage } from "@/components/LocalServicePage";
import { getSeoLanding } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

const page = getSeoLanding("automatizacion-empresas-la-rioja");

export const metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function AutomatizacionEmpresasLaRiojaPage() {
  return <LocalServicePage page={page} />;
}
