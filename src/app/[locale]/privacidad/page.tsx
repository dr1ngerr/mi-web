import Link from "next/link";
import { LegalHolder, LegalPage } from "@/components/LegalPage";
import { legalConfig } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
    title: "Política de privacidad | Andrei Benedec",
    description: "Cómo se tratan los datos personales en andreibenedec.com.",
    localized: { en: { title: "Privacy policy", description: "I use your name, email and message to answer enquiries, including those received through WhatsApp or email, and to prepare a proposal when requested." }, ro: { title: "Politica de confidențialitate", description: "Folosesc numele, e-mailul și mesajul pentru a răspunde solicitărilor primite prin formular, WhatsApp sau e-mail și pentru a pregăti o ofertă la cerere." } },
    path: "/privacidad",
    robots: { index: false, follow: true },
});

export default async function PrivacidadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") {
    const [title, ...paragraphs] = locale === "en" ? [
  "Privacy policy",
  "I use your name, email and message to answer enquiries, including those received through WhatsApp or email, and to prepare a proposal when requested.",
  "The legal bases are steps taken at your request before a contract (GDPR Article 6(1)(b)), my legitimate interest in replying (6(1)(f)), and consent for optional cookies (6(1)(a)).",
  "I keep the conversation for up to 12 months if we do not work together. For contracts, statutory retention periods apply.",
  "Vercel provides hosting and cookieless visit counts. The mail provider delivers enquiries. With consent, Google Analytics 4 receives page and conversion events without names, email addresses or messages. WhatsApp (Meta) processes data if you contact me there. Some providers process data outside the EEA under GDPR safeguards. I do not sell your information.",
  "You can request access, correction, erasure, restriction, objection or portability by email, or lodge a complaint with the Spanish Data Protection Agency."
] : [
  "Politica de confidențialitate",
  "Folosesc numele, e-mailul și mesajul pentru a răspunde solicitărilor primite prin formular, WhatsApp sau e-mail și pentru a pregăti o ofertă la cerere.",
  "Temeiurile sunt măsurile precontractuale solicitate de tine (art. 6 alin. 1 lit. b RGPD), interesul legitim de a răspunde (lit. f) și consimțământul pentru cookie-urile opționale (lit. a).",
  "Dacă nu colaborăm, păstrez conversația cel mult 12 luni. În cazul contractelor se aplică termenele legale.",
  "Vercel găzduiește site-ul și numără vizitele fără cookie-uri. Furnizorul de e-mail livrează mesajele. Cu acordul tău, Google Analytics 4 primește evenimente de vizită și conversie fără nume, e-mail sau conținutul mesajelor. WhatsApp (Meta) prelucrează date dacă mă contactezi acolo. Unii furnizori prelucrează date în afara SEE cu garanțiile prevăzute de RGPD. Nu vând datele tale.",
  "Prin e-mail poți solicita accesul, rectificarea, ștergerea, restricționarea, opoziția sau portabilitatea. Poți depune o plângere la autoritatea spaniolă pentru protecția datelor."
];
    return <LegalPage title={title} locale={locale}>{paragraphs.map(text => <p key={text}>{text}</p>)}<LegalHolder locale={locale} /><a href="https://www.aepd.es">Agencia Española de Protección de Datos</a><p><Link href={"/"+locale+"/privacidad"}>{locale === "en" ? "Privacy policy" : "Confidențialitate"}</Link> · <Link href={"/"+locale+"/cookies"}>Cookies</Link></p></LegalPage>;
  }
  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <LegalHolder />

      <h2>Qué datos trato y para qué</h2>
      <p>
        Si me escribes por el formulario, trato tu nombre, tu email y lo que me cuentes en el mensaje
        para responderte y, si lo pides, prepararte una propuesta. Si me escribes por WhatsApp o por
        email, trato los datos que me envíes con la misma finalidad.
      </p>

      <h2>Base legal</h2>
      <p>
        La aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD) y mi interés
        legítimo en responder a quien me contacta (art. 6.1.f RGPD). Las cookies opcionales se basan
        en tu consentimiento (art. 6.1.a RGPD).
      </p>

      <h2>Cuánto tiempo los conservo</h2>
      <p>
        Mientras dure la conversación y, si no llegamos a trabajar juntos, hasta un máximo de 12
        meses. Si hay contrato, durante los plazos que exija la ley.
      </p>

      <h2>Quién más interviene</h2>
      <p>No vendo ni cedo tus datos. Solo acceden proveedores necesarios para que la web funcione:</p>
      <ul>
        <li>Vercel Inc. (alojamiento de la web y medición de visitas sin cookies).</li>
        <li>El proveedor de correo que entrega los mensajes del formulario.</li>
        <li>
          Google Analytics 4, solo si aceptas las cookies opcionales. Recibe eventos de página y
          conversión sin el nombre, el correo ni el contenido de los mensajes.
        </li>
        <li>WhatsApp (Meta), solo si decides escribirme por ese canal.</li>
      </ul>
      <p>
        Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las
        garantías previstas en el RGPD.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad
        escribiendo a <a href={`mailto:${legalConfig.email}`}>{legalConfig.email}</a>. Si crees que no
        he atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos
        (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">aepd.es</a>).
      </p>

      <p>
        Más información sobre cookies en la <Link href="/cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
