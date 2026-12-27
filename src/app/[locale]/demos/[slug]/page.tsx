import { notFound } from "next/navigation";
import { DemoBar } from "@/components/demos/DemoBar";
import { DemoBodega } from "@/components/demos/DemoBodega";
import { DemoFisio } from "@/components/demos/DemoFisio";
import { DemoReformas } from "@/components/demos/DemoReformas";
import { DEMO_SLUGS, demos, demosCopy, isDemoSlug, type DemoSlug } from "@/content/demos";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DEMO_SLUGS.map((slug) => ({ slug }));
}

const pages: Record<DemoSlug, () => React.ReactNode> = {
  bodega: DemoBodega,
  fisioterapia: DemoFisio,
  reformas: DemoReformas,
};

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isDemoSlug(slug)) notFound();
  const copy = demosCopy[locale];

  // Negocios inventados: no deben aparecer en Google como si existieran
  return buildPageMetadata(
    {
      title: `${demos[slug].name} (${copy.tag.toLowerCase()}) | Andrei Benedec`,
      description: copy.items[slug].goal,
      path: `/demos/${slug}`,
      robots: { index: false, follow: true },
    },
    locale,
  );
}

export default async function DemoPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isDemoSlug(slug)) notFound();
  const Page = pages[slug];

  return (
    <>
      <DemoBar locale={locale} />
      <main lang="es" className="-mb-20 md:mb-0">
        <Page />
      </main>
    </>
  );
}
