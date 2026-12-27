import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getWhatsAppUrl, navServicePages, type SeoLanding } from "@/lib/content";
import { pagePrice, servicePageCopy, servicePrice } from "@/content/servicePages";
import { dictionaries } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { getPriceLabel } from "@/lib/pricing";
import { landingGraph } from "@/lib/structuredData";
import { Button } from "./Button";
import { CaseLink } from "./CaseLink";
import { Contact } from "./Contact";
import { Demos } from "./Demos";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { PageJsonLd } from "./JsonLd";
import { Navbar } from "./Navbar";
import { Portfolio } from "./Portfolio";
import { Process } from "./Process";
import { SavingsCalculator } from "./SavingsCalculator";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Textos de la página en cada idioma: el español usa la ficha completa; el resto, su resumen y el servicio. */
function pageTexts(page: SeoLanding, locale: Locale) {
  const t = dictionaries[locale];
  if (locale === "es") {
    return { headline: page.headline, intro: page.intro, points: page.points, cta: page.cta };
  }
  const service = t.services.items[page.service];
  const maintenance = page.slug === "mantenimiento";
  return {
    headline: page.localized[locale].title,
    intro: maintenance
      ? page.localized[locale].description
      : `${page.localized[locale].description} ${service.description}`,
    points: maintenance ? servicePageCopy[locale].maintenancePoints : service.bullets,
    cta: t.pricing.planCta,
  };
}

function LinkList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm font-medium text-wine underline-offset-4 hover:underline"
            >
              {link.label}
              <ArrowRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SeoLandingPage({ page, locale }: { page: SeoLanding; locale: Locale }) {
  const t = dictionaries[locale];
  const copy = servicePageCopy[locale];
  const texts = pageTexts(page, locale);
  const isMaintenance = page.slug === "mantenimiento";
  const price = getPriceLabel(pagePrice[page.slug] ?? servicePrice[page.service], locale);

  const relatedSource = [
    ...(page.relatedHref && page.relatedLabel ? [{ href: page.relatedHref, label: page.relatedLabel }] : []),
    ...(page.relatedLinks ?? []),
  ];
  // Las etiquetas de "relacionado" solo existen en español
  const related =
    locale === "es"
      ? relatedSource
          .filter((link, index) => relatedSource.findIndex((item) => item.href === link.href) === index)
          .map((link) => ({ ...link, href: `/es${link.href}` }))
      : [];
  const others = navServicePages
    .filter((item) => item.slug !== page.slug && !related.some((link) => link.href === `/es/${item.slug}`))
    .slice(0, 4)
    .map((item) => ({
      href: `/${locale}/${item.slug}`,
      label: locale === "es" ? item.title : item.localized[locale].title,
    }));

  return (
    <>
      <PageJsonLd graph={landingGraph(page, locale)} />
      <Navbar />
      <main>
        <section className="pt-28 pb-14 sm:pt-32 sm:pb-20">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:px-8">
            <div>
              <Link href={`/${locale}`} className="inline-flex min-h-8 items-center text-sm font-medium text-wine hover:underline">
                ← {t.nav.home}
              </Link>
              <h1 className="mt-5 font-display text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-medium tracking-tight text-ink">
                {texts.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{texts.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#contacto" className="min-h-13 px-7 text-base">
                  {texts.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Button>
                <Button href={getWhatsAppUrl(t.whatsappMessage)} variant="secondary" external className="min-h-13 px-6 text-base">
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  WhatsApp
                </Button>
              </div>
              {page.service !== "software" && <CaseLink className="mt-10" />}
            </div>

            <div className="rounded-3xl bg-ink p-7 text-paper sm:p-8 lg:mt-12">
              <p className="font-display text-4xl font-medium tracking-tight sm:text-5xl">{price}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/70">{copy.vat}</p>
              <h2 className="mt-6 border-t border-paper/15 pt-6 text-sm font-semibold">{copy.included}</h2>
              <ul className="mt-4 space-y-3">
                {texts.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.95rem] leading-snug text-paper/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blush" strokeWidth={2.5} aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {page.service === "web" && !isMaintenance && <Demos />}
        {page.service === "automatizacion" && <SavingsCalculator />}
        {page.service === "software" && <Portfolio />}

        <Process plain={page.service !== "software" && !isMaintenance} />
        <FAQ
          title={copy.faqTitle}
          subtitle={null}
          items={copy.faqs[isMaintenance ? "mantenimiento" : page.service]}
          tinted={page.service !== "software" && !isMaintenance}
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            {related.length > 0 && <LinkList title={copy.related} links={related} />}
            <LinkList title={copy.others} links={others} />
          </div>
        </section>

        <Contact defaultNeed={isMaintenance ? undefined : page.service} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
