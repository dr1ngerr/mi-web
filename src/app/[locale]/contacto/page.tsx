import { Navbar } from "@/components/Navbar";
import { Contact } from "@/components/Contact";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
  title: "Contacto | Andrei Benedec",
  description:
    "Pide tu auditoría gratis o cuéntame qué te frena. Te envío una propuesta con precio, plazos y qué incluye.",
  path: "/contacto",
  localized: {
    en: {
      title: "Contact | Andrei Benedec",
      description: "Get your free audit or tell me what's holding you back. I'll send a proposal with price, timeline and what's included.",
    },
    ro: {
      title: "Contact | Andrei Benedec",
      description: "Cere auditul gratuit sau spune-mi ce te frânează. Îți trimit o ofertă cu preț, termene și ce include.",
    },
  },
});

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Contact as="h1" />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
