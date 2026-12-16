import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Contact } from "@/components/Contact";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
  title: "Proyectos | Andrei Benedec",
  description:
    "Caso real: software de gestión de personal en producción, con 200 personas, turnos, fichajes y varios centros.",
  path: "/proyectos",
});

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Portfolio as="h1" />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
