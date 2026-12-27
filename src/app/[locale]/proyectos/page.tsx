import { Navbar } from "@/components/Navbar";
import { Demos } from "@/components/Demos";
import { Portfolio } from "@/components/Portfolio";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Contact } from "@/components/Contact";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
  title: "Proyectos y webs de ejemplo | Andrei Benedec",
  description:
    "Un sistema de gestión de personal en uso diario, con cerca de 200 personas, y tres webs de ejemplo que puedes probar.",
  path: "/proyectos",
  localized: {
    en: {
      title: "Projects and example websites | Andrei Benedec",
      description: "A workforce system in daily use, with nearly 200 people, and three example websites you can try.",
    },
    ro: {
      title: "Proiecte și site-uri de exemplu | Andrei Benedec",
      description: "Un sistem de personal folosit zilnic, cu aproape 200 de persoane, și trei site-uri de exemplu pe care le poți încerca.",
    },
  },
});

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Portfolio as="h1" />
        <Demos />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
