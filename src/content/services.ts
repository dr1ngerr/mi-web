import type { ServiceKey } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { getPriceLabel } from "@/lib/pricing";

export type SeoLanding = {
  slug: string;
  service: ServiceKey;
  kind: "service" | "local";
  localized: Record<Exclude<Locale, "es">, { title: string; description: string }>;
  relatedLinks?: { href: string; label: string }[];
  title: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  points: readonly string[];
  cta: string;
  eyebrow?: string;
  relatedHref?: string;
  relatedLabel?: string;
};

// Cada ficha genera una ruta por idioma. Las de tipo service aparecen en el pie.
export const catalog: SeoLanding[] = [
  {
    slug: "desarrollo-web",
    service: "web",
    kind: "service",
    localized: {
      en: { title: "Business websites", description: "Help visitors understand your services and request a quote." },
      ro: { title: "Site-uri pentru firme", description: "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă." },
    },
    title: "Desarrollo web",
    metaTitle: "Desarrollo web para conseguir clientes | Andrei Benedec",
    metaDescription:
      "Webs y landings con mensaje claro, formulario o WhatsApp a la vista, y un camino obvio para que te escriban o te llamen.",
    headline: "Una web que explique qué haces y haga fácil contactarte.",
    intro:
      "Si alguien llega desde Google o desde un enlace, en pocos segundos debería saber qué ofreces y cómo pedirte presupuesto. Diseño la página alrededor de ese contacto — no alrededor de relleno genérico.",
    points: [
      `Landing ${getPriceLabel("landing", "es")}, con formulario o WhatsApp`,
      "Web de varias secciones si tu empresa lo necesita",
      "Mensaje, estructura y llamada a la acción claros",
      "Publicación y dominio si lo necesitas",
    ],
    cta: "Pedir presupuesto para tu web",
    eyebrow: "Servicio",
    relatedHref: "/desarrollo-web-la-rioja",
    relatedLabel: "También: desarrollo web en La Rioja",
    relatedLinks: [
      { href: "/landing-page-para-empresas", label: "Landing page para conseguir clientes" },
    ],
  },
  {
    slug: "automatizacion",
    service: "automatizacion",
    kind: "service",
    localized: {
      en: { title: "Business automation", description: "Connect the tools your team uses and reduce repetitive work." },
      ro: { title: "Automatizarea activității", description: "Conectează instrumentele echipei și redu munca repetitivă." },
    },
    title: "Automatización con IA",
    metaTitle: "Automatización con IA para empresas | Andrei Benedec",
    metaDescription:
      "Automatización con IA: conecto herramientas, elimino pasos a mano y aplico IA solo cuando ahorra tiempo de verdad.",
    headline: "Automatización con IA para las tareas que te hacen perder tiempo.",
    intro:
      "Conecto tus herramientas y quito lo repetitivo. Cuando tiene sentido, uso IA — el criterio es el tiempo que recuperáis, no poner IA de adorno.",
    points: [
      "Mapear el proceso real de tu equipo",
      "Conectar las herramientas que ya usáis",
      "IA solo cuando el ahorro es claro",
      "Propuesta con alcance, precio y plazos cerrados",
    ],
    cta: "Hablar de automatizar tu empresa",
    eyebrow: "Servicio",
    relatedHref: "/automatizacion-empresas-la-rioja",
    relatedLabel: "También: automatización para empresas en La Rioja",
    relatedLinks: [
      { href: "/automatizacion-whatsapp-empresas", label: "Automatización con WhatsApp" },
    ],
  },
  {
    slug: "desarrollo-software",
    service: "software",
    kind: "service",
    localized: {
      en: { title: "Custom business software", description: "Manage your business processes in one application designed around your team." },
      ro: { title: "Software la comandă", description: "Gestionează procesele firmei într-o aplicație adaptată echipei tale." },
    },
    title: "Herramientas internas",
    metaTitle: "Herramientas internas para empresas | Andrei Benedec",
    metaDescription:
      "¿Las herramientas actuales se os quedan cortas? Las convierto en software más simple, conectado y usable para el día a día.",
    headline: "¿Las herramientas actuales se os quedan cortas?",
    intro:
      "Puedo ayudarte a convertir procesos manuales o improvisados en herramientas digitales más claras. El punto de partida es cómo trabajáis vosotros — no una plantilla genérica.",
    points: [
      "Mapear el proceso real del equipo",
      "Sustituir lo improvisado por una herramienta clara",
      "Adaptado a cómo operáis, no al revés",
      "Alcance, precio y plazos antes de empezar",
    ],
    cta: "Hablar de tu operativa",
    eyebrow: "Servicio",
    relatedHref: "/desarrollo-software-la-rioja",
    relatedLabel: "También: herramientas internas en La Rioja",
    relatedLinks: [
      { href: "/proyectos/gestion-personal", label: "Caso: gestión de personal en producción" },
    ],
  },
  {
    slug: "mantenimiento",
    service: "web",
    kind: "service",
    localized: {
      en: { title: "Website maintenance", description: "Keep your website up to date and get support after launch." },
      ro: { title: "Mentenanță web", description: "Menține site-ul actualizat și primește asistență după lansare." },
    },
    title: "Mantenimiento y continuidad",
    metaTitle: "Mantenimiento web y soporte continuo | Andrei Benedec",
    metaDescription:
      "Mantenimiento, soporte, mejoras, SEO, integraciones y automatizaciones. De proyecto puntual a relación recurrente.",
    headline: "No termino el día que publicamos.",
    intro:
      "Una web o una herramienta sin alguien detrás se queda quieta. Ofrezco continuidad: mantenimiento, soporte, mejoras, SEO, integraciones y nuevas automatizaciones cuando tu empresa lo pida — para convertir un proyecto en una relación útil en el tiempo.",
    points: [
      "Mantenimiento y soporte tras el lanzamiento",
      "Mejoras continuas según el uso real",
      "SEO, conversión e integraciones",
      "Nuevas automatizaciones cuando haga falta",
    ],
    cta: "Hablar de continuidad",
    eyebrow: "Continuidad",
  },
  {
    slug: "landing-page-para-empresas",
    service: "web",
    kind: "service",
    localized: {
      en: { title: "Landing pages for businesses", description: "Give each campaign a focused page with a clear way to get in touch." },
      ro: { title: "Pagini de prezentare pentru firme", description: "Oferă fiecărei campanii o pagină dedicată cu o modalitate clară de contact." },
    },
    title: "Landing page para empresas",
    metaTitle: "Landing page para conseguir clientes | Andrei Benedec",
    metaDescription:
      "Landing page para empresas: una sola página clara, con oferta y WhatsApp o formulario a la vista, pensada para convertir visitas en contactos.",
    headline: "Una landing page que convierta visitas en clientes.",
    intro:
      "No hace falta una web enorme. Una landing bien hecha explica qué ofreces, para quién y cómo contactarte — en una sola pantalla, sin rodeos. Ideal si estás lanzando un servicio, una campaña o quieres medir si tu oferta funciona.",
    points: [
      "Una página, un mensaje, una llamada a la acción",
      "Formulario o WhatsApp visibles desde el primer scroll",
      `${getPriceLabel("landing", "es")}, con publicación si la necesitas`,
      "Enfocada en contactos, no en relleno",
    ],
    cta: "Pedir presupuesto para tu landing",
    eyebrow: "Servicio",
    relatedHref: "/desarrollo-web",
    relatedLabel: "¿Necesitas una web más completa? Ver desarrollo web",
    relatedLinks: [
      { href: "/desarrollo-web", label: "Servicio: desarrollo web" },
    ],
  },
  {
    slug: "automatizacion-whatsapp-empresas",
    service: "automatizacion",
    kind: "service",
    localized: {
      en: { title: "WhatsApp automation", description: "Organise incoming enquiries and automate routine replies." },
      ro: { title: "Automatizări pentru WhatsApp", description: "Organizează solicitările primite și automatizează răspunsurile repetitive." },
    },
    title: "Automatización con WhatsApp",
    metaTitle: "Automatización WhatsApp para empresas | Andrei Benedec",
    metaDescription:
      "Automatiza WhatsApp en tu empresa: avisos, seguimientos y datos entre herramientas sin copiar a mano. Menos olvidos, más respuestas a tiempo.",
    headline: "WhatsApp dejando de ser un caos manual.",
    intro:
      "Si el equipo responde, avisa o apunta cosas a mano por WhatsApp, se pierden mensajes y tiempo. Conecto WhatsApp (o tus formularios) con el resto de herramientas para que los avisos y seguimientos salgan solos — o casi.",
    points: [
      "Avisos y recordatorios sin depender de memoria",
      "Conectar formularios, CRM o hojas con WhatsApp",
      "Menos copiar pegar y menos mensajes perdidos",
      "Propuesta cerrada según tu flujo real",
    ],
    cta: "Hablar de automatizar WhatsApp",
    eyebrow: "Servicio",
    relatedHref: "/automatizacion",
    relatedLabel: "Ver automatización con IA en general",
    relatedLinks: [
      { href: "/automatizacion", label: "Servicio: automatización con IA" },
    ],
  },
  {
    slug: "desarrollo-web-la-rioja",
    service: "web",
    kind: "local",
    localized: {
      en: { title: "Business websites in La Rioja", description: "Help visitors understand your services and request a quote." },
      ro: { title: "Site-uri pentru firme în La Rioja", description: "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă." },
    },
    title: "Desarrollo web en La Rioja",
    metaTitle: "Desarrollo web en La Rioja | Andrei Benedec",
    metaDescription:
      "Desarrollo web en La Rioja y Logroño: mensaje claro, contacto fácil (formulario o WhatsApp) y una página pensada para que te escriban.",
    headline: "Webs en La Rioja para empresas que necesitan más contactos.",
    intro:
      "Si tienes una empresa en La Rioja o Logroño y casi nadie te escribe desde la web, lo arreglamos: texto claro, estructura simple y un camino obvio para contactar.",
    points: [
      "Landing o web comercial según tu empresa",
      "Formulario o WhatsApp a la vista",
      "Que te encuentren y sepan qué pedir",
      "Trabajo local, entrega seria",
    ],
    cta: "Pedir presupuesto para tu web",
    eyebrow: "La Rioja",
    relatedHref: "/desarrollo-web",
    relatedLabel: "Ver servicio de desarrollo web",
    relatedLinks: [
      { href: "/desarrollo-web", label: "Servicio: desarrollo web" },
      { href: "/desarrollo-web-logrono", label: "También: desarrollo web en Logroño" },
    ],
  },
  {
    slug: "automatizacion-empresas-la-rioja",
    service: "automatizacion",
    kind: "local",
    localized: {
      en: { title: "Business automation in La Rioja", description: "Connect the tools your team uses and reduce repetitive work." },
      ro: { title: "Automatizarea activității în La Rioja", description: "Conectează instrumentele echipei și redu munca repetitivă." },
    },
    title: "Automatización con IA en La Rioja",
    metaTitle: "Automatización con IA en La Rioja | Andrei Benedec",
    metaDescription:
      "Automatización con IA en La Rioja: conecto herramientas, elimino pasos a mano y aplico IA cuando ahorra tiempo.",
    headline: "Automatización con IA para las tareas que te hacen perder tiempo (La Rioja).",
    intro:
      "Para empresas riojanas: conecto lo que ya usáis, corto el trabajo a mano y uso IA cuando aporta.",
    points: [
      "Menos copiar y pegar entre herramientas",
      "Menos errores al pasar datos",
      "Tiempo recuperado en admin y operativa",
      "Propuesta cerrada según tu caso",
    ],
    cta: "Hablar de automatizar tu empresa",
    eyebrow: "La Rioja",
    relatedHref: "/automatizacion",
    relatedLabel: "Ver servicio de automatización",
    relatedLinks: [
      { href: "/automatizacion", label: "Servicio: automatización con IA" },
    ],
  },
  {
    slug: "desarrollo-software-la-rioja",
    service: "software",
    kind: "local",
    localized: {
      en: { title: "Custom business software in La Rioja", description: "Manage your business processes in one application designed around your team." },
      ro: { title: "Software la comandă în La Rioja", description: "Gestionează procesele firmei într-o aplicație adaptată echipei tale." },
    },
    title: "Herramientas internas en La Rioja",
    metaTitle: "Herramientas internas en La Rioja | Andrei Benedec",
    metaDescription:
      "¿Tu empresa en La Rioja necesita herramientas internas más claras? Las adapto a cómo trabajáis.",
    headline: "¿Las herramientas actuales se os quedan cortas?",
    intro:
      "Para empresas en La Rioja: convierto procesos manuales o improvisados en herramientas digitales más simples, conectadas y pensadas para el día a día del equipo.",
    points: [
      "Mapear cómo trabajáis hoy",
      "De lo improvisado a una herramienta clara",
      "Pensado para uso diario",
      "Menos fricción, más control",
    ],
    cta: "Hablar de tu operativa",
    eyebrow: "La Rioja",
    relatedHref: "/desarrollo-software",
    relatedLabel: "Ver servicio de herramientas internas",
    relatedLinks: [
      { href: "/desarrollo-software", label: "Servicio: desarrollo de software" },
      { href: "/proyectos/gestion-personal", label: "Caso: software interno" },
    ],
  },
  {
    slug: "desarrollo-web-logrono",
    service: "web",
    kind: "local",
    localized: {
      en: { title: "Business websites in Logroño", description: "Help visitors understand your services and request a quote." },
      ro: { title: "Site-uri pentru firme în Logroño", description: "Ajută vizitatorii să înțeleagă serviciile tale și să ceară o ofertă." },
    },
    title: "Desarrollo web en Logroño",
    metaTitle: "Desarrollo web en Logroño | Andrei Benedec",
    metaDescription:
      "Desarrollo web en Logroño: landings y webs claras para empresas locales. Mensaje nítido, contacto fácil y página pensada para que te escriban.",
    headline: "Webs en Logroño para empresas que quieren más contactos.",
    intro:
      "Si tu negocio está en Logroño y la web no te trae llamadas ni mensajes, la rediseñamos alrededor del contacto: qué haces, para quién y cómo pedirte presupuesto — sin plantillas genéricas.",
    points: [
      "Landing o web comercial para tu empresa en Logroño",
      "WhatsApp o formulario a la vista",
      "Texto y estructura pensados para convertir",
      "Trabajo cercano, plazos y precio cerrados",
    ],
    cta: "Pedir presupuesto para tu web en Logroño",
    eyebrow: "Logroño",
    relatedHref: "/desarrollo-web-la-rioja",
    relatedLabel: "También: desarrollo web en La Rioja",
    relatedLinks: [
      { href: "/desarrollo-web", label: "Servicio: desarrollo web" },
      { href: "/desarrollo-web-la-rioja", label: "También: desarrollo web en La Rioja" },
    ],
  },
];

export const servicePages = catalog.filter(page => page.kind === "service");
export const localLandings = catalog.filter(page => page.kind === "local");
