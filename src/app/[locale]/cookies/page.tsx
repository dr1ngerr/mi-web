import { LegalPage } from "@/components/LegalPage";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { createPageMetadata } from "@/lib/seo";

export const generateMetadata = createPageMetadata({
    title: "Política de cookies | Andrei Benedec",
    description: "Qué cookies usa andreibenedec.com y cómo gestionarlas.",
    path: "/cookies",
    robots: { index: false, follow: true },
});

export default function CookiesPage() {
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
