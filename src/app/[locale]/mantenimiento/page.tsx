import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = getSeoLanding("mantenimiento");

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function MantenimientoPage() {
  return <SeoLandingPage page={page} />;
}
