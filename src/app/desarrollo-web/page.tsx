import { SeoLandingPage } from "@/components/SeoLandingPage";
import { getSeoLanding } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

const page = getSeoLanding("desarrollo-web");

export const metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function DesarrolloWebPage() {
  return <SeoLandingPage page={page} />;
}
