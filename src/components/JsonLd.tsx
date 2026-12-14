import { business, person, toJsonLd, website } from "@/lib/structuredData";

/**
 * Datos comunes a toda la web (quién soy, el negocio y la web).
 * Cada página añade los suyos: preguntas frecuentes en la portada, servicio en cada landing.
 */
export function JsonLd({ extra = [] }: { extra?: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd([person, business, website, ...extra]) }}
    />
  );
}

/** Bloque adicional de datos estructurados para una página concreta. */
export function PageJsonLd({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(graph) }} />;
}
