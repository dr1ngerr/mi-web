import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PageJsonLd } from "@/components/JsonLd";
import { faqPage } from "@/lib/structuredData";
import { siteConfig } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

const Services = dynamic(() =>
  import("@/components/Services").then((mod) => mod.Services),
);
const Demos = dynamic(() =>
  import("@/components/Demos").then((mod) => mod.Demos),
);
const Portfolio = dynamic(() =>
  import("@/components/Portfolio").then((mod) => mod.Portfolio),
);
const Differentiation = dynamic(() =>
  import("@/components/Differentiation").then((mod) => mod.Differentiation),
);
const Process = dynamic(() =>
  import("@/components/Process").then((mod) => mod.Process),
);
const Pricing = dynamic(() =>
  import("@/components/Pricing").then((mod) => mod.Pricing),
);
const Testimonials = dynamic(() =>
  import("@/components/Testimonials").then((mod) => mod.Testimonials),
);
const AboutAndrei = dynamic(() =>
  import("@/components/AboutAndrei").then((mod) => mod.AboutAndrei),
);
const FAQ = dynamic(() => import("@/components/FAQ").then((mod) => mod.FAQ));
const Contact = dynamic(() =>
  import("@/components/Contact").then((mod) => mod.Contact),
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((mod) => mod.Footer),
);
const WhatsAppFloat = dynamic(() =>
  import("@/components/WhatsAppFloat").then((mod) => mod.WhatsAppFloat),
);

const title = "Andrei Benedec | Desarrollo web y automatización con IA para empresas";
const description =
  "Webs que consiguen clientes y automatizaciones que ahorran horas a tu equipo. Auditoría gratis, precio cerrado y trato directo. La Rioja y toda España.";

export const generateMetadata = createPageMetadata({
  title,
  description,
  path: "/",
  localized: {
    en: {
      title: "Andrei Benedec | Web development and AI automation for businesses",
      description: "Websites that bring in customers and automations that save your team hours. Free audit, clear pricing and direct contact. La Rioja and across Spain.",
    },
    ro: {
      title: "Andrei Benedec | Dezvoltare web și automatizări cu AI pentru companii",
      description: "Site-uri care atrag clienți și automatizări care economisesc timp echipei. Audit gratuit, preț clar și contact direct. La Rioja și toată Spania.",
    },
  },
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Demos />
        <Portfolio />
        <Differentiation />
        <Process />
        <Pricing />
        {siteConfig.showTestimonials && <Testimonials />}
        <AboutAndrei />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollReveal />
      <PageJsonLd graph={[faqPage]} />
    </>
  );
}
