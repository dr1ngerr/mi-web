import { siteConfig } from "@/content/site";
export { siteConfig, legalConfig } from "@/content/site";
export { servicePages, servicePages as navServicePages, localLandings, type SeoLanding } from "@/content/services";

import { caseStudies } from "./caseStudies";
import { getPriceLabel } from "./pricing";

export type { CaseStudy, CaseStudyScreenshot } from "./caseStudies";
export { caseStudies, getCaseStudy } from "./caseStudies";

export const navLinks = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const heroContent = {
  name: "Andrei Benedec",
  headline:
    "Desarrollo web y automatización con IA para empresas que quieren trabajar mejor.",
  support:
    "Webs pensadas para conseguir clientes. Automatización con IA que ahorra tiempo de verdad.",
  primaryCta: "Cuéntame tu proyecto",
  secondaryCta: "WhatsApp",
};

export const problemContent = {
  eyebrow: "El problema",
  title: "Tu empresa no necesita otra web. Necesita una solución.",
  points: [
    "Una web que genere contactos.",
    "Menos tareas manuales.",
    "Procesos más organizados.",
    "Herramientas que se adapten a tu empresa.",
  ],
};

export const servicesContent = {
  title: "Cómo te ayudo",
  subtitle: "Empezamos por lo que más te frena hoy.",
  primaryCta: "Cuéntame tu proyecto",
  secondaryCta: "WhatsApp",
};

export const services = [
  {
    id: "web",
    title: "Web",
    offer: "Que te escriban.",
    description: "Landings y webs con un camino claro al contacto.",
    icon: "globe" as const,
    href: "/desarrollo-web",
  },
  {
    id: "automatizacion",
    title: "Automatización con IA",
    offer: "Menos trabajo a mano.",
    description: "Conecto herramientas y automatizo procesos con IA cuando aporta.",
    icon: "workflow" as const,
    href: "/automatizacion",
  },
  {
    id: "software",
    title: "Software",
    offer: "A medida.",
    description: "Cuando lo que usáis hoy se os queda corto.",
    icon: "building" as const,
    href: "/desarrollo-software",
  },
] as const;

export const differentiationContent = {
  eyebrow: "Por qué yo",
  title: "Desarrollo con mentalidad empresarial",
  text: "Me importa cómo funciona dentro de tu empresa, no solo cómo se ve.",
  detail:
    "He construido software que equipos reales usan cada día. Parto de cómo trabajáis vosotros — cada empresa es distinta.",
  proofs: [
    { label: "En producción", value: "Uso diario real" },
    { label: "Operativa", value: "Según tu empresa" },
    { label: "Enfoque", value: "Proceso primero" },
  ],
};

export const trustContent = {
  eyebrow: "Confianza",
  title: "Lo que hay detrás",
  subtitle: "Hechos que puedes comprobar antes de escribirme.",
  items: [
    { label: "Titulación oficial DAM" },
    { label: "Software en producción" },
    { label: "Cerca de 200 personas en un sistema que desarrollé" },
    { label: "Procesos de empresa desde dentro" },
    { label: "Trato directo, sin intermediarios" },
    { label: "Precio y plazos antes de empezar" },
  ],
};

export const aboutAndreiContent = {
  eyebrow: "Sobre mí",
  name: "Andrei Benedec",
  role: "Desarrollo web y automatización con IA para empresas",
  location: "La Rioja · Toda España",
  story:
    "No soy una agencia anónima. Entiendo cómo opera una empresa por dentro y propongo lo que encaja — no una plantilla genérica.",
  credentials: [
    "Titulación oficial DAM",
    "Software en producción, usado a diario",
  ],
  linkedinCta: "LinkedIn",
  cta: "Hablemos",
};

/** @deprecated usar differentiationContent — se mantiene para páginas que aún importan aboutContent */
export const aboutContent = {
  title: differentiationContent.title,
  text: `${differentiationContent.text} ${differentiationContent.detail}`,
  proofs: differentiationContent.proofs,
  highlights: [
    {
      title: "Operativa real",
      description: "Sé lo que pasa entre “tenemos una web” y “el equipo pierde tiempo cada día”.",
      icon: "briefcase" as const,
    },
    {
      title: "Clientes y ventas",
      description: "Una web bonita que no genera mensajes no sirve. El objetivo es que te contacten.",
      icon: "zap" as const,
    },
    {
      title: "Procesos y costes",
      description: "Si un proceso se repite y frena al equipo, ahí hay tiempo y dinero escondidos.",
      icon: "workflow" as const,
    },
    {
      title: "Software real",
      description: "No demos: aplicaciones en uso, con gente de verdad delante.",
      icon: "building" as const,
    },
  ],
};

export const portfolioContent = {
  title: "Proyectos",
  subtitle: "Casos reales, con resultado.",
  projects: caseStudies.map((study) => ({
    slug: study.slug,
    title: study.title,
    category: study.category,
    image: study.coverImage,
    imageAlt: study.coverImageAlt,
    client: study.client,
    teaser: study.teaser,
    proof: study.proof,
    href: `/proyectos/${study.slug}`,
    ctaLabel: "Ver caso",
  })),
};

export const pricingContent = {
  title: "Orientación de precios",
  subtitle:
    "Proyecto puntual o continuidad. La entrada suele ser una web; después puedes seguir con mantenimiento, mejoras y más.",
  note: "Tras hablar, te mando una propuesta con precio, plazos y qué incluye. Sin extras inventados a mitad de camino. La continuidad se acuerda aparte, según lo que necesites mes a mes.",
  items: [
    {
      name: "Landing para conseguir contactos",
      price: getPriceLabel("landing", "es"),
      description:
        "Una página clara: quién eres, qué ofreces y cómo escribirte. Pensada para empresas que necesitan que les contacten — del tamaño que sean.",
      includes: [
        "Diseño limpio en móvil y escritorio",
        "Formulario o WhatsApp",
        "Publicación y puesta en marcha",
      ],
      featured: true,
    },
    {
      name: "Web de varias secciones",
      price: "Según alcance",
      description:
        "Más páginas o bloques (servicios, sobre ti, proyectos…). El precio sale del alcance, no de una tarifa inventada.",
      includes: [
        "Propuesta tras la primera conversación",
        "Precio y plazos antes de empezar",
        "Sin sorpresas de última hora",
      ],
      featured: false,
    },
    {
      name: "Herramientas internas y automatización",
      price: "Según alcance",
      description:
        "De procesos manuales o herramientas sueltas a un sistema más simple: software interno, conexiones o automatización. El precio sale de mapear cómo trabajáis.",
      includes: [
        "Análisis de cómo trabajáis hoy",
        "Propuesta con alcance cerrado",
        "Soporte después de lanzar",
      ],
      featured: false,
    },
    {
      name: "Continuidad (mantenimiento y mejoras)",
      price: "Según acuerdo",
      description:
        "Para no quedarte solo tras el lanzamiento: soporte, cambios, SEO, integraciones o nuevas automatizaciones cuando haga falta.",
      includes: [
        "Mantenimiento y soporte",
        "Mejoras y ajustes con el uso real",
        "SEO, integraciones o automatización bajo demanda",
      ],
      featured: false,
    },
  ],
  primaryCta: "Cuéntame qué quieres mejorar",
  secondaryCta: "WhatsApp",
};

export const serviceLadderContent = {
  title: "Una relación que puede crecer contigo",
  subtitle:
    "Lo normal es empezar por una web. Si encaja, podemos seguir: más contactos, menos trabajo a mano y soporte en el tiempo.",
  note: "No hace falta contratarlo todo de golpe. Empezamos por lo que más te frena hoy.",
  primaryCta: "Empezar por lo que más te frena",
  steps: [
    {
      stage: "Entrada",
      title: "Web profesional",
      description: "Landing o web clara para que te escriban y te encuentren.",
      href: "/desarrollo-web",
      ticket: "Punto de partida",
    },
    {
      stage: "Siguiente paso",
      title: "Optimización y conversión",
      description: "Mejorar mensaje, SEO y el camino hasta el contacto cuando ya tienes web.",
      href: "/contacto",
      ticket: "Más rendimiento",
    },
    {
      stage: "Mayor ticket",
      title: "Automatización con IA",
      description: "Quitar pasos a mano conectando herramientas y usando IA cuando aporta.",
      href: "/automatizacion",
      ticket: "Más valor",
    },
    {
      stage: "Mayor ticket todavía",
      title: "Software interno",
      description: "Herramientas a medida cuando lo actual se os queda corto.",
      href: "/desarrollo-software",
      ticket: "Proyecto grande",
    },
    {
      stage: "En el tiempo",
      title: "Mantenimiento y soporte",
      description: "Cambios, mejoras y acompañamiento después del lanzamiento.",
      href: "/mantenimiento",
      ticket: "Relación continua",
    },
  ],
};

export const continuityContent = {
  eyebrow: "Continuidad",
  title: "No termino el día que publicamos.",
  subtitle:
    "Una web o una herramienta sin alguien detrás se queda quieta. Yo ofrezco seguir: mantenimiento, mejoras y lo que tu empresa vaya necesitando.",
  text: "El objetivo no es solo cerrar un proyecto. Es construir una relación útil: cuando hace falta un cambio, una integración, más SEO o automatizar algo nuevo, ya me conoces y conoces cómo trabajo.",
  items: [
    {
      title: "Mantenimiento",
      description: "Que la web o la herramienta siga funcionando, actualizada y sin sorpresas.",
    },
    {
      title: "Soporte",
      description: "Dudas, incidencias y ayuda cuando algo no cuadra en el día a día.",
    },
    {
      title: "Mejoras continuas",
      description: "Textos, secciones, formularios o flujos que se van afinando con el uso real.",
    },
    {
      title: "SEO y conversión",
      description: "Que te encuentren mejor y que más visitas acaben escribiéndote.",
    },
    {
      title: "Integraciones",
      description: "Conectar formularios, email, chat o las herramientas que ya usáis.",
    },
    {
      title: "Nuevas automatizaciones",
      description: "Cuando el equipo vuelve a perder tiempo a mano, ordenamos el siguiente proceso.",
    },
  ],
  primaryCta: "Hablar de continuidad",
  secondaryCta: "Ver mantenimiento",
  secondaryHref: "/mantenimiento",
};

export const faqContent = {
  title: "Preguntas frecuentes",
  subtitle: "Lo esencial.",
  items: [
    {
      question: "¿Cuánto cuesta una web?",
      answer:
        `Una landing parte ${getPriceLabel("landing", "es")}. Proyectos mayores se presupuestan según alcance.`,
    },
    {
      question: "¿Cuánto tarda?",
      answer:
        "Una landing suele ir en días o pocas semanas. Te lo confirmo en la propuesta.",
    },
    {
      question: "¿Trabajas fuera de La Rioja?",
      answer: "Sí. Trabajo con empresas de toda España, en remoto.",
    },
    {
      question: "¿Haces mantenimiento?",
      answer:
        "Sí. Soporte, mejoras e integraciones después del lanzamiento.",
    },
  ],
};

export const contactContent = {
  title: "¿Tienes un proyecto en mente?",
  subtitle: "Cuéntamelo. Aunque aún no sepas cómo categorizarlo.",
  closing: "",
  emailButton: "Enviar email",
  whatsappButton: "WhatsApp",
  formLabels: {
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    submit: "Enviar mensaje",
  },
  messagePlaceholder: "Qué quieres mejorar.",
};

export const footerContent = {
  cta: "Cuéntame tu proyecto",
  servicesTitle: "Servicios",
  localLinksTitle: "Servicios en La Rioja",
};

export const whatsappMessage =
  "Hola Andrei, quiero contarte qué me gustaría mejorar en mi empresa.";

export function getWhatsAppUrl(message = whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
