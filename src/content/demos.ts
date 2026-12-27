import type { Locale } from "@/lib/i18n/config";

export const DEMO_SLUGS = ["bodega", "fisioterapia", "reformas"] as const;
export type DemoSlug = (typeof DEMO_SLUGS)[number];

export function isDemoSlug(value: string): value is DemoSlug {
  return (DEMO_SLUGS as readonly string[]).includes(value);
}

/**
 * Webs de ejemplo: negocios ficticios, siempre etiquetados como tales.
 * No son trabajos para clientes; enseñan cómo resuelvo el diseño y el contacto en cada sector.
 */
export const demos: Record<DemoSlug, { name: string; image: string; imageMobile: string }> = {
  bodega: { name: "Bodega Altocierzo", image: "/demos/bodega.webp", imageMobile: "/demos/bodega-movil.webp" },
  fisioterapia: { name: "Fisio Aliso", image: "/demos/fisioterapia.webp", imageMobile: "/demos/fisioterapia-movil.webp" },
  reformas: { name: "Reformas Cuadrante", image: "/demos/reformas.webp", imageMobile: "/demos/reformas-movil.webp" },
};

type DemosCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  open: string;
  tag: string;
  want: string;
  barText: string;
  barBack: string;
  items: Record<DemoSlug, { sector: string; goal: string }>;
};

export const demosCopy: Record<Locale, DemosCopy> = {
  es: {
    eyebrow: "Webs de ejemplo",
    title: "Pruébalas como si fueras tu cliente",
    subtitle:
      "Tres webs completas que he diseñado y programado para negocios inventados. Ábrelas, reserva, calcula un precio: así puede funcionar la tuya.",
    open: "Abrir la web",
    tag: "Negocio ficticio",
    want: "Quiero una web así",
    barText: "Web de ejemplo · negocio ficticio",
    barBack: "Volver",
    items: {
      bodega: { sector: "Bodega y enoturismo", goal: "El visitante elige visita y personas, y ve el total antes de reservar." },
      fisioterapia: { sector: "Clínica y salud", goal: "El paciente pide cita en tres toques, sin llamar por teléfono." },
      reformas: { sector: "Reformas y oficios", goal: "El cliente compara el antes y el después y calcula un precio orientativo." },
    },
  },
  en: {
    eyebrow: "Example websites",
    title: "Try them as if you were your own customer",
    subtitle:
      "Three complete websites I designed and built for made-up businesses. Open them, make a booking, get a price: yours could work like this. The examples are in Spanish.",
    open: "Open the website",
    tag: "Fictional business",
    want: "I want a site like this",
    barText: "Example website · fictional business",
    barBack: "Back",
    items: {
      bodega: { sector: "Winery and wine tourism", goal: "Visitors choose a tour and group size, and see the total before booking." },
      fisioterapia: { sector: "Clinic and health", goal: "Patients book an appointment in three taps, without phoning." },
      reformas: { sector: "Renovations and trades", goal: "Customers compare before and after, and work out a rough price." },
    },
  },
  ro: {
    eyebrow: "Site-uri de exemplu",
    title: "Încearcă-le ca și cum ai fi clientul tău",
    subtitle:
      "Trei site-uri complete, proiectate și programate de mine pentru firme inventate. Deschide-le, fă o rezervare, calculează un preț: așa poate funcționa și al tău. Exemplele sunt în spaniolă.",
    open: "Deschide site-ul",
    tag: "Firmă fictivă",
    want: "Vreau un site ca acesta",
    barText: "Site de exemplu · firmă fictivă",
    barBack: "Înapoi",
    items: {
      bodega: { sector: "Cramă și turism viticol", goal: "Vizitatorul alege turul și numărul de persoane și vede totalul înainte de rezervare." },
      fisioterapia: { sector: "Clinică și sănătate", goal: "Pacientul își face programare din trei atingeri, fără telefon." },
      reformas: { sector: "Renovări și meserii", goal: "Clientul compară înainte și după și calculează un preț orientativ." },
    },
  },
};
