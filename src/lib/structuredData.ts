import { siteUrl } from "@/content/site";
/**
 * Datos estructurados (schema.org) para buscadores y asistentes de IA.
 * Todo sale de los mismos textos y precios que muestra la web, para que nunca se contradigan.
 */
import { siteConfig, servicePages, localLandings, type SeoLanding } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { dictionaries } from "@/lib/i18n/dictionaries";

export { siteUrl };

const es = dictionaries.es;

/** Zonas en las que se ofrece el servicio (en persona o en remoto). */
const areaServed = [
  { "@type": "AdministrativeArea", name: "La Rioja" },
  { "@type": "City", name: "Logroño" },
  { "@type": "AdministrativeArea", name: "Navarra" },
  { "@type": "AdministrativeArea", name: "País Vasco" },
  { "@type": "Country", name: "España" },
];

/** "desde 1.500 €" o "desde 25 €/mes" → 1500 / 25 */
function minPrice(price: string): number | undefined {
  if (/gratis|free|gratuit/i.test(price)) return 0;
  const match = price.replace(/\./g, "").match(/(\d+)/);
  return match ? Number(match[1]) : undefined;
}

function offerFor(name: string, description: string, price: string) {
  const amount = minPrice(price);
  // Códigos UN/CEFACT: MON = mes, HUR = hora
  const unit = /mes/.test(price) ? "MON" : /hora/.test(price) ? "HUR" : undefined;
  return {
    "@type": "Offer",
    priceCurrency: "EUR",
    ...(amount !== undefined && {
      priceSpecification: {
        "@type": unit ? "UnitPriceSpecification" : "PriceSpecification",
        minPrice: amount,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: false,
        ...(unit && { unitCode: unit, unitText: unit === "MON" ? "mes" : "hora" }),
      },
    }),
    itemOffered: {
      "@type": "Service",
      name,
      description,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed,
    },
  };
}

export const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: siteConfig.name,
  url: siteUrl,
  email: siteConfig.email,
  jobTitle: "Desarrollador web y de automatizaciones con IA",
  worksFor: { "@id": `${siteUrl}/#business` },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Titulación oficial",
    name: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
  },
  knowsLanguage: ["es", "en", "ro"],
  address: { "@type": "PostalAddress", addressRegion: "La Rioja", addressCountry: "ES" },
  sameAs: [siteConfig.linkedin, siteConfig.github],
};

export const business = {
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${siteUrl}/#business`,
  name: "Andrei Benedec — Desarrollo web y automatización con IA",
  alternateName: siteConfig.name,
  url: siteUrl,
  logo: `${siteUrl}/icon`,
  image: `${siteUrl}/opengraph-image`,
  email: siteConfig.email,
  telephone: `+${siteConfig.whatsapp}`,
  description:
    "Desarrollador freelance en La Rioja: páginas web y landings para conseguir clientes, automatizaciones con IA y WhatsApp, y software a medida para empresas. Precio cerrado por escrito y trato directo.",
  slogan: "Webs que consiguen clientes. Sistemas que te devuelven horas.",
  address: { "@type": "PostalAddress", addressRegion: "La Rioja", addressCountry: "ES" },
  areaServed,
  founder: { "@id": `${siteUrl}/#person` },
  priceRange: "€€",
  currenciesAccepted: "EUR",
  availableLanguage: ["Spanish", "English", "Romanian"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.email,
    telephone: `+${siteConfig.whatsapp}`,
    availableLanguage: ["Spanish", "English", "Romanian"],
    areaServed: "ES",
  },
  sameAs: [siteConfig.linkedin, siteConfig.github],
  knowsAbout: [
    "Diseño y desarrollo de páginas web",
    "Landing pages para captar clientes",
    "SEO local",
    "Automatización de procesos con inteligencia artificial",
    "Automatización de WhatsApp para empresas",
    "Integración de herramientas y APIs",
    "Software a medida y herramientas internas",
    "Gestión de turnos, fichajes y personal",
    "Mantenimiento web",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios y precios",
    itemListElement: [
      ...es.pricing.plans.map((plan) => offerFor(plan.name, plan.description, plan.price)),
      ...es.pricing.catalog
        .filter((item) => !es.pricing.plans.some((plan) => plan.name === item.name))
        .map((item) => offerFor(item.name, item.description, item.price)),
    ],
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteConfig.name,
  description:
    "Páginas web, automatizaciones con IA y software a medida para empresas de La Rioja y toda España.",
  publisher: { "@id": `${siteUrl}/#business` },
  inLanguage: ["es-ES", "en", "ro"],
};

export const faqPage = {
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: es.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/** Datos de una página de servicio o de zona: el servicio y su ruta de migas de pan. */
export function landingGraph(page: SeoLanding, locale: Locale) {
  const home = `${siteUrl}/${locale}`;
  const url = `${home}/${page.slug}`;
  const nameOf = (item: SeoLanding) => (locale === "es" ? item.title : item.localized[locale].title);
  const name = nameOf(page);
  const isLocal = localLandings.some((item) => item.slug === page.slug);
  const parent = isLocal ? servicePages.find((item) => `/${item.slug}` === page.relatedHref) : undefined;

  return [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      description: locale === "es" ? page.metaDescription : page.localized[locale].description,
      url,
      serviceType: name,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: isLocal ? areaServed.slice(0, 2) : areaServed,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dictionaries[locale].nav.home, item: home },
        ...(parent
          ? [{ "@type": "ListItem", position: 2, name: nameOf(parent), item: `${home}/${parent.slug}` }]
          : []),
        { "@type": "ListItem", position: parent ? 3 : 2, name, item: url },
      ],
    },
  ];
}

/** Serializa para <script type="application/ld+json"> evitando inyección de HTML. */
export function toJsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
