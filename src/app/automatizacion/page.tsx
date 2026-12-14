import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

const page = getSeoLanding("automatizacion");

export const metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function AutomatizacionPage() {
  return <SeoLandingPage page={page} />;
}
