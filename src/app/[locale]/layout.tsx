import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CookieConsent } from "@/components/CookieConsent";
import { JsonLd } from "@/components/JsonLd";
import { LanguageProvider } from "@/components/LanguageProvider";
import { isLocale, localeOptions, type Locale } from "@/lib/i18n/config";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const siteUrl = "https://www.andreibenedec.com";
const siteCopy: Record<Locale, { title: string; description: string; openGraphLocale: string }> = {
  es: {
    title: "Andrei Benedec | Desarrollo web y automatización con IA para empresas",
    description:
      "Webs pensadas para conseguir clientes y automatizaciones que ahorran horas a tu equipo. Trato directo y precio cerrado. La Rioja y toda España.",
    openGraphLocale: "es_ES",
  },
  en: {
    title: "Andrei Benedec | Web development and AI automation for businesses",
    description:
      "Websites that bring in customers and automations that save your team hours. Direct contact and clear pricing. La Rioja and across Spain.",
    openGraphLocale: "en_GB",
  },
  ro: {
    title: "Andrei Benedec | Dezvoltare web și automatizări cu AI pentru companii",
    description:
      "Site-uri care atrag clienți și automatizări care economisesc timp echipei. Contact direct și preț clar. La Rioja și toată Spania.",
    openGraphLocale: "ro_RO",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return localeOptions.map(({ code }) => ({ locale: code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = siteCopy[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: { default: copy.title, template: "%s" },
    description: copy.description,
    applicationName: "Andrei Benedec",
    authors: [{ name: "Andrei Benedec", url: siteUrl }],
    creator: "Andrei Benedec",
    publisher: "Andrei Benedec",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: "website",
      locale: copy.openGraphLocale,
      url: locale === "es" ? siteUrl : `${siteUrl}/${locale}`,
      siteName: "Andrei Benedec",
      title: copy.title,
      description: copy.description,
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description },
    category: "technology",
    verification: {
      other: { "msvalidate.01": "CB9B8C247727DC47CC1A223C7CD8C518" },
    },
    keywords: [
      "Andrei Benedec",
      "desarrollo web La Rioja",
      "desarrollo web para empresas",
      "automatización con IA",
      "automatización para empresas",
      "software interno",
      "landing page para conseguir clientes",
      "SEO La Rioja",
      "freelance desarrollo web España",
    ],
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <body
        className="min-h-screen overflow-x-clip bg-paper pb-20 font-sans text-ink antialiased md:pb-0"
        suppressHydrationWarning
      >
        <JsonLd />
        <LanguageProvider initialLocale={locale}>
          {children}
          <CookieConsent />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
