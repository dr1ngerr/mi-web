import Link from "next/link";
import { LegalHolder, LegalPage } from "@/components/LegalPage";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
    title: "Aviso legal | Andrei Benedec",
    description: "Datos del titular y condiciones de uso de andreibenedec.com.",
    localized: { en: { title: "Legal notice", description: "Under Spanish Law 34/2002 (LSSI), the website operator is identified below." }, ro: { title: "Informații juridice", description: "Conform Legii spaniole 34/2002 (LSSI), datele titularului site-ului sunt indicate mai jos." } },
    path: "/aviso-legal",
    robots: { index: false, follow: true },
});

export default async function AvisoLegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") {
    const [title, ...paragraphs] = locale === "en" ? [
  "Legal notice",
  "Under Spanish Law 34/2002 (LSSI), the website operator is identified below.",
  "This website describes web development, automation and custom software services. Visitors must use it lawfully and avoid disrupting its operation.",
  "Unless otherwise stated, the operator owns the text, design and code. Reproduction requires permission. Prices are indicative. The written proposal accepted for each project sets the binding terms.",
  "I aim to keep information accurate and current. I am not responsible for content on linked external sites. Spanish law applies."
] : [
  "Informații juridice",
  "Conform Legii spaniole 34/2002 (LSSI), datele titularului site-ului sunt indicate mai jos.",
  "Site-ul prezintă servicii de dezvoltare web, automatizare și software la comandă. Vizitatorii trebuie să îl folosească legal și să evite afectarea funcționării sale.",
  "Dacă nu se precizează altfel, textele, grafica și codul aparțin titularului. Reproducerea necesită acord. Prețurile sunt orientative. Oferta acceptată în scris pentru fiecare proiect stabilește condițiile obligatorii.",
  "Urmăresc ca informațiile să fie corecte și actuale. Nu răspund pentru conținutul site-urilor externe accesate prin linkuri. Se aplică legea spaniolă."
];
    return <LegalPage title={title} locale={locale}>{paragraphs.map(text => <p key={text}>{text}</p>)}<LegalHolder locale={locale} /><p><Link href={"/"+locale+"/privacidad"}>{locale === "en" ? "Privacy policy" : "Confidențialitate"}</Link> · <Link href={"/"+locale+"/cookies"}>Cookies</Link></p></LegalPage>;
  }
  return (
    <LegalPage title="Aviso legal">
      <p>
        En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de
        comercio electrónico (LSSI), estos son los datos del titular de andreibenedec.com:
      </p>
      <LegalHolder />

      <h2>Uso de la web</h2>
      <p>
        Esta web informa sobre servicios de desarrollo web, automatización y software a medida. Quien
        la visita se compromete a usarla de forma lícita y a no dañar su funcionamiento.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, el diseño y el código de esta web pertenecen a su titular, salvo indicación en
        contrario. No pueden reproducirse sin autorización.
      </p>

      <h2>Precios y propuestas</h2>
      <p>
        Los precios de la web son orientativos. Lo que vincula a ambas partes es la propuesta
        aceptada por escrito para cada proyecto.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Procuro que la información sea correcta y esté actualizada, pero no respondo de los
        contenidos de sitios externos enlazados desde esta web.
      </p>

      <h2>Legislación aplicable</h2>
      <p>
        Esta web se rige por la legislación española. Consulta también la{" "}
        <Link href="/privacidad">política de privacidad</Link> y la{" "}
        <Link href="/cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
