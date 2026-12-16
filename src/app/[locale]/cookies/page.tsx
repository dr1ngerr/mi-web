import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
    title: "Política de cookies | Andrei Benedec",
    description: "Qué cookies usa andreibenedec.com y cómo gestionarlas.",
    localized: { en: { title: "Cookie policy", description: "Optional cookies are activated only with your permission. Your consent preference is saved locally and the language cookie remembers your selection." }, ro: { title: "Politica de cookie-uri", description: "Cookie-urile opționale sunt activate numai cu acordul tău. Preferința de consimțământ este stocată local, iar un cookie memorează limba aleasă." } },
    path: "/cookies",
    robots: { index: false, follow: true },
});

export default async function CookiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "ro") {
    const [title, ...paragraphs] = locale === "en" ? [
  "Cookie policy",
  "Optional cookies are activated only with your permission. Your consent preference is saved locally and the language cookie remembers your selection.",
  "Vercel Analytics counts visits without cookies. If you accept measurement, Google Analytics 4 uses first-party cookies to measure visits and contact events.",
  "You can change your choice here or delete cookies in your browser."
] : [
  "Politica de cookie-uri",
  "Cookie-urile opționale sunt activate numai cu acordul tău. Preferința de consimțământ este stocată local, iar un cookie memorează limba aleasă.",
  "Vercel Analytics numără vizitele fără cookie-uri. Dacă accepți măsurarea, Google Analytics 4 folosește cookie-uri proprii pentru vizite și acțiuni de contact.",
  "Poți modifica alegerea aici sau șterge cookie-urile din browser."
];
    return <LegalPage title={title} locale={locale}>{paragraphs.map(text => <p key={text}>{text}</p>)}<CookieSettingsButton /><p><Link href={"/"+locale+"/privacidad"}>{locale === "en" ? "Privacy policy" : "Confidențialitate"}</Link> · <Link href={"/"+locale+"/cookies"}>Cookies</Link></p></LegalPage>;
  }
  return (
    <LegalPage title="Política de cookies">
      <p>
        Una cookie es un pequeño archivo que un sitio guarda en tu navegador. Esta web solo activa
        cookies opcionales si las aceptas.
      </p>

      <h2>Qué uso</h2>
      <ul>
        <li>
          <strong>Preferencia de cookies (necesaria):</strong> tu elección se guarda en el
          almacenamiento local del navegador para no volver a preguntarte.
        </li>
        <li>
          <strong>Vercel Analytics (sin cookies):</strong> cuenta visitas de forma agregada y no usa
          cookies.
        </li>
        <li>
          <strong>Google Analytics 4 (opcional):</strong> mide visitas y acciones de contacto para
          entender qué canales y servicios generan solicitudes. Solo se activa si aceptas la
          medición y usa cookies propias de Google.
        </li>
      </ul>

      <h2>Cómo cambiar tu elección</h2>
      <p>Puedes cambiarla cuando quieras. También puedes borrar las cookies desde tu navegador.</p>
      <CookieSettingsButton />
    </LegalPage>
  );
}
