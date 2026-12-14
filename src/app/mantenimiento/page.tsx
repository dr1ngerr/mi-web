import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

const page = getSeoLanding("mantenimiento");

export const metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function MantenimientoPage() {
  return <SeoLandingPage page={page} />;
}
