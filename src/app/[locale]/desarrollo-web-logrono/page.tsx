import { LocalServicePage } from "@/components/LocalServicePage";
import { localLandings } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const page = localLandings.find((item) => item.slug === "desarrollo-web-logrono")!;

export const generateMetadata = createPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/${page.slug}`,
});

export default function DesarrolloWebLogronoPage() {
  return <LocalServicePage page={page} />;
}
