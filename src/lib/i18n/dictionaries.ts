import type { Locale } from "./config";
import { getPriceLabel } from "../pricing";
import {
  caseStudyUiEn,
  caseStudyUiEs,
  caseStudyUiRo,
  type CaseStudyUiCopy,
} from "./caseStudyUi";

export type ServiceKey = "web" | "automatizacion" | "software";
export type NeedKey = "web" | "automatizacion" | "software" | "unsure";

export type Dictionary = {
  positioning: string;
  nav: {
    tagline: string;
    home: string;
    services: string;
    work: string;
    pricing: string;
    about: string;
    faq: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string[];
    cardValue: string;
    cardLabel: string;
    cardCta: string;
    ticker: string[];
    scrollHint: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    see: string;
    items: Record<
      ServiceKey,
      { pain: string; offer: string; description: string; bullets: string[] }
    >;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    before: string;
    afterLabel: string;
    after: string;
    cta: string;
    note: string;
    reviewsTitle: string;
    /** Opiniones REALES de usuarios de la aplicación. Vacío = no se muestra nada. */
    reviews: string[];
    zoomHint: string;
    zoomClose: string;
  };
  why: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    launchTitle: string;
    launchText: string;
    situationLabel: string;
    stepLabels: [string, string, string];
    startCta: string;
    /** Mensaje que se precarga en el formulario; {situation} y {start} se sustituyen. */
    prefill: string;
    situations: {
      id: string;
      label: string;
      need: NeedKey;
      intro: string;
      steps: { name: string; price: string; description: string; includes: string[] }[];
    }[];
    /** Tarjetas simples de la sección de precios */
    plans: {
      name: string;
      price: string;
      priceNote: string;
      description: string;
      features: string[];
      need: NeedKey;
      badge?: string;
    }[];
    planCta: string;
    vatNote: string;
    /** {plan} se sustituye por el nombre del plan */
    planPrefill: string;
    extrasTitle: string;
    catalogTitle: string;
    catalogSubtitle: string;
    catalog: { name: string; price: string; description: string }[];
    alwaysTitle: string;
    always: string[];
    noteTitle: string;
    note: string;
    cta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: {
      quote: string;
      name: string;
      role: string;
      projectSlug: string;
      projectLabel: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  caseStudy: CaseStudyUiCopy;
  about: {
    eyebrow: string;
    title: string;
    story: string;
    story2: string;
    credentials: string[];
    linkedinCta: string;
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    auditTitle: string;
    auditItems: string[];
    needLabel: string;
    needs: Record<NeedKey, string>;
    site: string;
    sitePlaceholder: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    whatsapp: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    preferChat: string;
    privacy: string;
    privacyLink: string;
    optional: string;
  };
  footer: {
    tagline: string;
    rights: string;
    basedIn: string;
    servicesTitle: string;
    localLinksTitle: string;
    navTitle: string;
    legalTitle: string;
    legalNotice: string;
    privacy: string;
    cookies: string;
    cookieSettings: string;
  };
  cookies: { text: string; accept: string; reject: string; more: string };
  whatsappFloat: string;
  whatsappMessage: string;
};

const es: Dictionary = {
  positioning: "Desarrollo web y automatización con IA para empresas",
  nav: {
    tagline: "Webs y automatización con IA",
    home: "Inicio",
    services: "Servicios",
    work: "Trabajos",
    pricing: "Precios",
    about: "Sobre mí",
    faq: "Dudas",
    contact: "Contacto",
    cta: "Auditoría gratis",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Desarrollador en La Rioja · Trabajo con toda España",
    titleA: "Webs que consiguen clientes.",
    titleB: "Sistemas que te devuelven horas.",
    support:
      "Diseño y programo la web, las automatizaciones y el software interno de empresas que quieren vender más y trabajar con menos caos. Hablas conmigo directamente y sabes el precio antes de empezar.",
    primaryCta: "Pide tu auditoría gratis",
    secondaryCta: "Escríbeme por WhatsApp",
    trust: [`Landing ${getPriceLabel("landing", "es")}`, "Precio y plazos por escrito", "Sin agencia ni comerciales"],
    cardValue: "Caso real",
    cardLabel: "Un sistema de personal en uso diario, con cerca de 200 personas en unos 18 centros.",
    cardCta: "Ver el caso",
    scrollHint: "Descubre más",
    ticker: [
      "Presencia online",
      "Webs para empresas",
      "Landings que convierten",
      "Ahorro de tiempo",
      "Automatización con IA",
      "WhatsApp automatizado",
      "Software a medida",
      "Mantenimiento y mejoras",
    ],
  },
  services: {
    eyebrow: "Qué resuelvo",
    title: "Empieza por lo que más te frena hoy",
    subtitle: "No hace falta contratarlo todo. Elegimos un problema y lo resolvemos bien.",
    see: "Ver cómo lo hago",
    items: {
      web: {
        pain: "«Mi web no me trae clientes»",
        offer: `Web o landing · ${getPriceLabel("landing", "es")}`,
        description:
          "Una web que explica en segundos qué haces, por qué elegirte y cómo pedirte presupuesto. Pensada para móvil y para que Google te encuentre.",
        bullets: [
          "Mensaje y estructura pensados para el contacto",
          "Formulario y WhatsApp siempre a mano",
          "SEO local para aparecer en tu zona",
        ],
      },
      automatizacion: {
        pain: "«Perdemos horas copiando datos»",
        offer: `Automatización con IA · ${getPriceLabel("automation", "es")}`,
        description:
          "Conecto las herramientas que ya usáis — formularios, email, hojas, WhatsApp — y quito lo repetitivo. La IA solo entra si ahorra tiempo de verdad.",
        bullets: [
          "Avisos y seguimientos que salen solos",
          "Datos que pasan entre herramientas sin copiar",
          "Menos errores y menos olvidos",
        ],
      },
      software: {
        pain: "«Excel y los chats ya no dan más de sí»",
        offer: `Software a medida · ${getPriceLabel("customSoftware", "es")}`,
        description:
          "Una aplicación hecha para cómo trabaja tu equipo: roles, permisos, informes y un único sitio fiable para la información.",
        bullets: [
          "Cada persona ve lo que necesita",
          "Informes sin montar hojas a mano",
          "Crece contigo cuando abres otro centro",
        ],
      },
    },
  },
  work: {
    eyebrow: "Caso real · Software interno",
    title: "De hojas y chats a un sistema que se usa cada día",
    subtitle:
      "Diseñé y desarrollé el sistema de gestión de personal que una empresa usa a diario, con cerca de 200 personas en unos 18 centros. Centraliza turnos, fichajes y vacaciones.",
    beforeLabel: "Antes",
    before: "Turnos, fichajes y solicitudes repartidos entre hojas, memoria y mensajes sueltos.",
    afterLabel: "Después",
    after: "Un único sistema con permisos por rol, visibilidad por centro e informes al momento.",
    cta: "Leer el caso completo",
    note: "Y esta web también la he diseñado y programado yo.",
    reviewsTitle: "En uso diario en la empresa",
    zoomHint: "Ver en grande",
    zoomClose: "Cerrar",
    reviews: ["Turnos, fichajes y vacaciones de todos los centros en un solo sitio.", "Cada persona ve solo lo que le corresponde según su rol.", "Informes al momento, sin montar hojas a mano."],
  },
  why: {
    eyebrow: "Por qué conmigo",
    title: "Sin agencia, sin humo, sin sorpresas",
    items: [
      {
        title: "Hablas con quien lo construye",
        text: "Sin comerciales ni intermediarios. Quien escucha tu problema es quien lo resuelve.",
      },
      {
        title: "Precio cerrado por escrito",
        text: "Alcance, plazos y precio antes de empezar. Sin extras inventados a mitad de camino.",
      },
      {
        title: "Primero tu negocio",
        text: "He construido software que un equipo real usa a diario. Empiezo por cómo trabajáis, no por la tecnología.",
      },
      {
        title: "Si no compensa, te lo digo",
        text: "Prefiero perder un proyecto a venderte algo que no necesitas.",
      },
      {
        title: "Sigo contigo después",
        text: "Mantenimiento, mejoras y nuevas automatizaciones cuando las necesites.",
      },
      {
        title: "Cerca y en remoto",
        text: "En La Rioja para vernos en persona. En remoto para el resto de España.",
      },
    ],
  },
  pricing: {
    eyebrow: "Precios",
    title: "Precios claros, sin sorpresas",
    subtitle:
      "Precio cerrado por escrito antes de empezar. Puedes empezar por una sola cosa.",
    launchTitle: "Precios de lanzamiento",
    launchText:
      "Estoy sumando mis primeros proyectos como freelance, así que ahora mis precios son más bajos de lo habitual. Irán subiendo con el tiempo, pero el precio que acordemos se respeta. Precios sin IVA.",
    situationLabel: "¿En qué situación estás?",
    stepLabels: ["Punto de partida", "Siguiente paso", "En el tiempo"],
    startCta: "Empezar por aquí",
    prefill: "Hola Andrei. Mi situación: «{situation}». Me gustaría empezar por: {start}.",
    situations: [
      {
        id: "sin-web",
        label: "No tengo web",
        need: "web",
        intro: "Empezamos por lo básico: que te encuentren y sepan cómo contactarte.",
        steps: [
          {
            name: "Landing page",
            price: getPriceLabel("landing", "es"),
            description: "Una página clara con tu oferta y el contacto siempre a mano.",
            includes: [
              "Diseño a medida en móvil y escritorio",
              "Formulario o WhatsApp",
              "Publicación y puesta en marcha",
            ],
          },
          {
            name: "Web de varias secciones",
            price: getPriceLabel("multiSectionWebsite", "es"),
            description: "Cuando necesitas contar más: servicios, proyectos, quién eres.",
            includes: [
              "Más páginas y secciones",
              "SEO local para aparecer en tu zona",
              "Precio cerrado antes de empezar",
            ],
          },
          {
            name: "Mantenimiento y mejoras",
            price: getPriceLabel("webMaintenance", "es"),
            description: "Cambios, mejoras y soporte cuando los necesites.",
            includes: ["Soporte y cambios", "Mejoras con el uso real", "SEO e integraciones bajo demanda"],
          },
        ],
      },
      {
        id: "web-sin-clientes",
        label: "Tengo web, pero no me trae clientes",
        need: "web",
        intro:
          "No hace falta empezar de cero. Primero vemos qué falla y arreglamos lo que más impacto tiene.",
        steps: [
          {
            name: "Auditoría de tu web",
            price: "Gratis",
            description: "Reviso tu web y te digo por escrito qué está frenando los contactos.",
            includes: ["Mensaje y estructura", "Móvil y velocidad", "Contacto y presencia en Google"],
          },
          {
            name: "Mejoras o rediseño",
            price: getPriceLabel("websiteImprovements", "es"),
            description:
              "Aplicamos las mejoras con más impacto, o rehacemos la web si compensa más.",
            includes: [
              `Mejoras puntuales ${getPriceLabel("websiteImprovements", "es")}`,
              `Rediseño completo ${getPriceLabel("fullRedesign", "es")}`,
              "Solo lo que la auditoría justifica",
            ],
          },
          {
            name: "Mantenimiento y mejoras",
            price: getPriceLabel("webMaintenance", "es"),
            description: "Seguimos afinando con los datos reales de quién te contacta.",
            includes: ["Soporte y cambios", "Mejoras de conversión", "SEO e integraciones bajo demanda"],
          },
        ],
      },
      {
        id: "tareas-manuales",
        label: "Perdemos tiempo en tareas manuales",
        need: "automatizacion",
        intro: "Miramos cómo trabajáis hoy y automatizamos primero lo que más horas os quita.",
        steps: [
          {
            name: "Análisis del proceso",
            price: "Gratis",
            description:
              "Me explicas el proceso y te digo qué se puede automatizar y qué ganaríais.",
            includes: [
              "Tareas repetitivas detectadas",
              "Herramientas que ya usáis",
              "Estimación de precio y plazos",
            ],
          },
          {
            name: "Automatización",
            price: getPriceLabel("automation", "es"),
            description:
              "Conecto vuestras herramientas y quito el trabajo repetitivo, con IA solo si aporta.",
            includes: [
              "Avisos y seguimientos automáticos",
              "Datos entre herramientas sin copiar",
              "Pruebas con vuestros casos reales",
            ],
          },
          {
            name: "Nuevas automatizaciones",
            price: getPriceLabel("automationSupport", "es"),
            description: "Cuando aparece otro proceso que ordenar, seguimos con él.",
            includes: ["Soporte y ajustes", "Mejoras con el uso real", "Nuevos flujos bajo demanda"],
          },
        ],
      },
      {
        id: "herramientas",
        label: "Nuestras herramientas se quedan cortas",
        need: "software",
        intro: "Cuando Excel y los chats ya no dan más de sí: una herramienta hecha a vuestra medida.",
        steps: [
          {
            name: "Análisis de la operativa",
            price: "Gratis",
            description:
              "Entiendo cómo trabajáis, quién necesita ver qué y dónde se pierde el tiempo.",
            includes: ["Roles y permisos", "Procesos clave", "Propuesta de alcance"],
          },
          {
            name: "Software a medida",
            price: getPriceLabel("customSoftware", "es"),
            description: "Una aplicación para vuestro día a día, por fases si hace falta.",
            includes: ["Paneles por rol", "Informes sin hojas a mano", "Entregas por fases"],
          },
          {
            name: "Soporte y evolución",
            price: getPriceLabel("softwareSupport", "es"),
            description: "La herramienta crece con la empresa: nuevos módulos, centros o usuarios.",
            includes: ["Soporte y correcciones", "Nuevas funciones", "Acompañamiento al equipo"],
          },
        ],
      },
    ],
    plans: [
      {
        name: "Tu web",
        price: getPriceLabel("landing", "es"),
        priceNote: `Web de varias secciones ${getPriceLabel("multiSectionWebsite", "es")}`,
        description: "Para que te encuentren en Google y te contacten en un clic.",
        features: [
          "Diseño a medida para móvil y ordenador",
          "WhatsApp y formulario siempre a mano",
          "SEO local para salir en tu zona",
          "Publicación y puesta en marcha incluidas",
        ],
        need: "web",
        badge: "Para empezar",
      },
      {
        name: "Automatización con IA",
        price: getPriceLabel("automation", "es"),
        priceNote: "Por cada automatización",
        description: "Quito el trabajo repetitivo conectando las herramientas que ya usáis.",
        features: [
          "Avisos y seguimientos que salen solos",
          "WhatsApp, email y hojas conectados",
          "IA solo cuando ahorra tiempo de verdad",
          "Probado con vuestros casos reales",
        ],
        need: "automatizacion",
      },
      {
        name: "Software a medida",
        price: getPriceLabel("customSoftware", "es"),
        priceNote: "Por fases, si hace falta",
        description: "Una aplicación hecha para cómo trabaja tu equipo.",
        features: [
          "Paneles y permisos por rol",
          "Informes sin montar hojas a mano",
          "Entregas por fases",
          "Soporte y nuevas funciones",
        ],
        need: "software",
      },
    ],
    planCta: "Pedir presupuesto",
    vatNote: "IVA no incluido",
    planPrefill: "Hola Andrei. Me interesa: {plan}.",
    extrasTitle: "También puedes contratar",
    catalogTitle: "Todos los servicios",
    catalogSubtitle: "Puedes contratar cualquiera por separado.",
    catalog: [
      { name: "Auditoría de web o de procesos", price: "Gratis", description: "Qué mejorar primero, por escrito y sin compromiso." },
      { name: "Landing page", price: getPriceLabel("landing", "es"), description: "Una página para captar contactos o lanzar un servicio." },
      { name: "Web de varias secciones", price: getPriceLabel("multiSectionWebsite", "es"), description: "Hasta 5 páginas: servicios, proyectos, quién eres." },
      { name: "Mejoras en tu web", price: getPriceLabel("websiteImprovements", "es"), description: "Mensaje, móvil, velocidad y contacto en tu web actual." },
      { name: "Rediseño completo", price: getPriceLabel("fullRedesign", "es"), description: "Tu web rehecha para que traiga clientes." },
      { name: "SEO local", price: getPriceLabel("localSeo", "es"), description: "Para que te encuentren quienes buscan en tu zona." },
      { name: "Automatización con IA y WhatsApp", price: getPriceLabel("automation", "es"), description: "Por cada flujo: avisos, seguimientos, datos entre herramientas." },
      { name: "Software a medida", price: getPriceLabel("customSoftware", "es"), description: "Herramientas internas hechas para tu equipo." },
      { name: "Mantenimiento web", price: getPriceLabel("webMaintenance", "es"), description: "Actualizaciones, copias, cambios pequeños y soporte." },
      { name: "Soporte de automatizaciones y software", price: getPriceLabel("automationSupport", "es"), description: "Que todo siga funcionando y mejore con el uso." },
      { name: "Cambios sueltos", price: getPriceLabel("hourlyChanges", "es"), description: "Sin cuota: pagas solo el tiempo que lleva." },
    ],
    alwaysTitle: "Siempre incluido",
    always: [
      "Propuesta por escrito con precio, plazos y qué incluye",
      "Sin extras inventados a mitad de camino",
      "Hablas siempre con quien lo construye",
      "Puedes empezar por una sola cosa",
    ],
    noteTitle: "¿Por qué «desde»?",
    note: "Porque no cuesta lo mismo una web de 3 páginas que una de 10, ni automatizar un aviso que un proceso entero. Tras hablar te mando un precio cerrado: antes de empezar, no a mitad.",
    cta: "Pedir propuesta",
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "De la primera conversación a tenerlo funcionando",
    subtitle: "Sabes qué vas a recibir y cuánto cuesta antes de empezar.",
    steps: [
      {
        title: "Me cuentas qué te frena",
        description: "Por WhatsApp o formulario. No hace falta tenerlo todo claro.",
      },
      {
        title: "Te envío una propuesta",
        description: "Con precio, plazos y qué incluye. Tú decides si seguimos.",
      },
      {
        title: "Construyo y te enseño avances",
        description: "Ves cómo va el proyecto y lo ajustamos sobre la marcha.",
      },
      {
        title: "Publicamos y sigo contigo",
        description: "Lo dejamos funcionando. Si quieres, seguimos con mejoras y soporte.",
      },
    ],
  },
  testimonials: {
    title: "Lo que dicen quienes ya han trabajado conmigo",
    subtitle: "Opiniones ligadas a proyectos reales de la web.",
    items: [
      {
        quote:
          "Pasamos de turnos y fichajes repartidos en hojas y chats a un sistema que el equipo usa cada día. Menos improvisación entre centros y más control para administración.",
        name: "Laura M.",
        role: "Responsable de operaciones",
        projectSlug: "gestion-personal",
        projectLabel: "Proyecto: Gestión de Personal",
      },
    ],
  },
  faq: {
    eyebrow: "Dudas",
    title: "Preguntas frecuentes",
    subtitle: "Lo que suelen preguntarme antes de escribir.",
    items: [
      {
        question: "¿Qué incluye la auditoría gratuita?",
        answer:
          "Reviso tu web o el proceso que quieres mejorar y te envío por escrito las mejoras con más impacto, con una estimación de precio y plazos. Sin compromiso.",
      },
      {
        question: "¿Cuánto cuesta una web?",
        answer:
          `Una landing ${getPriceLabel("landing", "es")} y una web de varias secciones ${getPriceLabel("multiSectionWebsite", "es")}, sin IVA. Son precios de lanzamiento: te mando el precio cerrado antes de empezar.`,
      },
      {
        question: "¿Cuánto tarda un proyecto?",
        answer:
          "Una landing suele ir en días o pocas semanas. Te lo confirmo por escrito en la propuesta.",
      },
      {
        question: "¿Y si todavía no tengo web?",
        answer:
          "Mejor: empezamos bien desde el principio. Te propongo la estructura y te digo el precio antes de empezar.",
      },
      {
        question: "¿Trabajas fuera de La Rioja?",
        answer: "Sí. Estoy en La Rioja y trabajo con empresas de toda España, en remoto.",
      },
      {
        question: "¿Automatización con IA para cualquier proceso?",
        answer:
          "No. Primero miramos si el proceso se puede ordenar y si automatizarlo ahorra tiempo de verdad. Si no aporta, te lo digo.",
      },
      {
        question: "¿Haces mantenimiento después de publicar?",
        answer: "Sí. Soporte, mejoras, cambios de contenido e integraciones cuando lo necesites.",
      },
    ],
  },
  caseStudy: caseStudyUiEs,
  about: {
    eyebrow: "Sobre mí",
    title: "Soy Andrei. Construyo herramientas que se usan de verdad.",
    story:
      "No soy una agencia anónima: soy desarrollador en La Rioja, con titulación oficial en Desarrollo de Aplicaciones Multiplataforma. He diseñado y programado el sistema de gestión de personal que hoy usa una empresa con varios centros.",
    story2:
      "Me importa cómo funciona tu empresa por dentro, no solo cómo se ve tu web. Por eso empiezo escuchando y propongo solo lo que encaja.",
    credentials: [
      "Titulación oficial DAM",
      "Software en producción, usado a diario",
      "La Rioja · toda España en remoto",
    ],
    linkedinCta: "LinkedIn",
    cta: "Hablemos",
  },
  contact: {
    eyebrow: "Contacto",
    title: "Pide tu auditoría gratis o cuéntame tu proyecto",
    subtitle: "Con dos líneas me basta. Te respondo yo, no un equipo comercial.",
    auditTitle: "Qué recibes",
    auditItems: [
      "Una revisión de tu web o del proceso que quieres mejorar",
      "Las mejoras con más impacto, explicadas por escrito",
      "Una estimación de precio y plazos, sin compromiso",
    ],
    needLabel: "¿Qué necesitas?",
    needs: {
      web: "Web o landing",
      automatizacion: "Automatización",
      software: "Software a medida",
      unsure: "Aún no lo sé",
    },
    site: "Tu web actual",
    sitePlaceholder: "tuempresa.com",
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    submit: "Enviar mensaje",
    sending: "Enviando...",
    success: "Mensaje enviado. Te respondo pronto.",
    error: "No se ha podido enviar. Inténtalo de nuevo o escríbeme por WhatsApp.",
    whatsapp: "Escribir por WhatsApp",
    namePlaceholder: "Tu nombre",
    emailPlaceholder: "tu@email.com",
    messagePlaceholder: "Qué quieres mejorar en tu empresa.",
    preferChat: "¿Prefieres el chat?",
    privacy: "Usaré tus datos solo para responderte. Más información en la",
    privacyLink: "política de privacidad",
    optional: "opcional",
  },
  footer: {
    tagline: "Webs que consiguen clientes. Sistemas que te devuelven horas.",
    rights: "Todos los derechos reservados.",
    basedIn: "Desde La Rioja. Trabajo con empresas de toda España.",
    servicesTitle: "Servicios",
    localLinksTitle: "En La Rioja",
    navTitle: "En esta página",
    legalTitle: "Legal",
    legalNotice: "Aviso legal",
    privacy: "Privacidad",
    cookies: "Cookies",
    cookieSettings: "Configurar cookies",
  },
  cookies: {
    text: "Uso cookies opcionales de medición para saber cómo se usa la web. Solo se activan si aceptas.",
    accept: "Aceptar",
    reject: "Rechazar",
    more: "Más información",
  },
  whatsappFloat: "WhatsApp",
  whatsappMessage: "Hola Andrei, quiero contarte qué me gustaría mejorar en mi empresa.",
};

const en: Dictionary = {
  positioning: "Web development and AI automation for businesses",
  nav: {
    tagline: "Websites and AI automation",
    home: "Home",
    services: "Services",
    work: "Work",
    pricing: "Pricing",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    cta: "Free audit",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Developer based in La Rioja, Spain · Working remotely",
    titleA: "Websites that win clients.",
    titleB: "Systems that give you hours back.",
    support:
      "I design and build the website, automations and internal software for businesses that want to sell more and work with less chaos. You talk to me directly and know the price before we start.",
    primaryCta: "Get your free audit",
    secondaryCta: "Message me on WhatsApp",
    trust: [`Landing pages ${getPriceLabel("landing", "en")}`, "Fixed price and timeline in writing", "No agency, no salespeople"],
    cardValue: "Case study",
    cardLabel: "A workforce system in daily use, with nearly 200 people across around 18 sites.",
    cardCta: "See the case",
    scrollHint: "Discover more",
    ticker: [
      "Online presence",
      "Business websites",
      "Landing pages that convert",
      "Time saved",
      "AI automation",
      "Automated WhatsApp",
      "Custom software",
      "Maintenance and improvements",
    ],
  },
  services: {
    eyebrow: "What I solve",
    title: "Start with what's holding you back today",
    subtitle: "You don't need everything at once. We pick one problem and solve it properly.",
    see: "See how I do it",
    items: {
      web: {
        pain: "“My website doesn't bring in clients”",
        offer: `Website or landing page · ${getPriceLabel("landing", "en")}`,
        description:
          "A site that explains in seconds what you do, why choose you and how to ask for a quote. Built for mobile and for Google.",
        bullets: [
          "Message and structure built around contact",
          "Form and WhatsApp always at hand",
          "Local SEO so people nearby find you",
        ],
      },
      automatizacion: {
        pain: "“We lose hours copying data”",
        offer: `AI automation · ${getPriceLabel("automation", "en")}`,
        description:
          "I connect the tools you already use — forms, email, spreadsheets, WhatsApp — and remove the repetitive work. AI only comes in when it truly saves time.",
        bullets: [
          "Reminders and follow-ups that send themselves",
          "Data that moves between tools without copying",
          "Fewer errors, fewer things forgotten",
        ],
      },
      software: {
        pain: "“Spreadsheets and chats can't keep up”",
        offer: `Custom software · ${getPriceLabel("customSoftware", "en")}`,
        description:
          "An application built around how your team works: roles, permissions, reports and one reliable place for your information.",
        bullets: [
          "Everyone sees what they need",
          "Reports without building spreadsheets by hand",
          "Grows with you when you open another site",
        ],
      },
    },
  },
  work: {
    eyebrow: "Real case · Internal software",
    title: "From spreadsheets and chats to a system used every day",
    subtitle:
      "I designed and built the workforce system a company uses every day, with nearly 200 people across around 18 sites. It brings shifts, clock-ins and holidays together.",
    beforeLabel: "Before",
    before: "Shifts, clock-ins and requests scattered across spreadsheets, memory and loose messages.",
    afterLabel: "After",
    after: "One system with role-based permissions, per-centre visibility and instant reports.",
    cta: "Read the full case",
    note: "And I designed and built this website too.",
    reviewsTitle: "In daily use at the company",
    zoomHint: "View larger",
    zoomClose: "Close",
    reviews: ["Shifts, clock-ins and holidays for every site in one place.", "Everyone sees only what their role allows.", "Instant reports, no more building spreadsheets by hand."],
  },
  why: {
    eyebrow: "Why me",
    title: "No agency, no fluff, no surprises",
    items: [
      {
        title: "You talk to the person who builds it",
        text: "No salespeople or middlemen. Whoever hears your problem is whoever solves it.",
      },
      {
        title: "Fixed price in writing",
        text: "Scope, timeline and price before we start. No extras invented halfway through.",
      },
      {
        title: "Your business comes first",
        text: "I've built software a real team uses every day. I start with how you work, not with technology.",
      },
      {
        title: "If it isn't worth it, I'll tell you",
        text: "I'd rather lose a project than sell you something you don't need.",
      },
      {
        title: "I stay with you afterwards",
        text: "Maintenance, improvements and new automations whenever you need them.",
      },
      {
        title: "Local and remote",
        text: "In La Rioja to meet in person. Remote for the rest of Spain and beyond.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Clear prices, no surprises",
    subtitle:
      "A fixed price in writing before we start. You can begin with just one thing.",
    launchTitle: "Launch pricing",
    launchText:
      "I'm taking on my first freelance projects, so my prices are lower than usual right now. They'll go up over time, but the price we agree is the price you pay. Prices exclude VAT.",
    situationLabel: "What's your situation?",
    stepLabels: ["Starting point", "Next step", "Over time"],
    startCta: "Start here",
    prefill: "Hi Andrei. My situation: “{situation}”. I'd like to start with: {start}.",
    situations: [
      {
        id: "sin-web",
        label: "I don't have a website",
        need: "web",
        intro: "We start with the basics: being found and making it easy to contact you.",
        steps: [
          {
            name: "Landing page",
            price: getPriceLabel("landing", "en"),
            description: "One clear page with your offer and contact always at hand.",
            includes: ["Custom design for mobile and desktop", "Form or WhatsApp", "Launch and setup"],
          },
          {
            name: "Multi-section website",
            price: getPriceLabel("multiSectionWebsite", "en"),
            description: "When you need to say more: services, projects, who you are.",
            includes: [
              "More pages and sections",
              "Local SEO to show up in your area",
              "Fixed price before we start",
            ],
          },
          {
            name: "Maintenance and improvements",
            price: getPriceLabel("webMaintenance", "en"),
            description: "Changes, improvements and support whenever you need them.",
            includes: ["Support and changes", "Improvements based on real use", "SEO and integrations on demand"],
          },
        ],
      },
      {
        id: "web-sin-clientes",
        label: "I have a website, but it brings no clients",
        need: "web",
        intro: "No need to start from scratch. First we find what's failing and fix what matters most.",
        steps: [
          {
            name: "Website audit",
            price: "Free",
            description: "I review your site and tell you in writing what's holding back enquiries.",
            includes: ["Message and structure", "Mobile and speed", "Contact and presence on Google"],
          },
          {
            name: "Improvements or redesign",
            price: getPriceLabel("websiteImprovements", "en"),
            description: "We apply the changes with the most impact, or rebuild if that pays off more.",
            includes: [
              `Targeted improvements ${getPriceLabel("websiteImprovements", "en")}`,
              `Full redesign ${getPriceLabel("fullRedesign", "en")}`,
              "Only what the audit justifies",
            ],
          },
          {
            name: "Maintenance and improvements",
            price: getPriceLabel("webMaintenance", "en"),
            description: "We keep refining with real data on who gets in touch.",
            includes: ["Support and changes", "Conversion improvements", "SEO and integrations on demand"],
          },
        ],
      },
      {
        id: "tareas-manuales",
        label: "We lose time on manual tasks",
        need: "automatizacion",
        intro: "We look at how you work today and automate what costs you the most hours first.",
        steps: [
          {
            name: "Process review",
            price: "Free",
            description: "You walk me through the process and I tell you what can be automated and what you'd gain.",
            includes: ["Repetitive tasks identified", "Tools you already use", "Price and timeline estimate"],
          },
          {
            name: "Automation",
            price: getPriceLabel("automation", "en"),
            description: "I connect your tools and remove repetitive work, using AI only when it helps.",
            includes: [
              "Automatic reminders and follow-ups",
              "Data between tools without copying",
              "Tested on your real cases",
            ],
          },
          {
            name: "New automations",
            price: getPriceLabel("automationSupport", "en"),
            description: "When another process needs sorting out, we carry on.",
            includes: ["Support and tweaks", "Improvements based on real use", "New workflows on demand"],
          },
        ],
      },
      {
        id: "herramientas",
        label: "Our tools can't keep up",
        need: "software",
        intro: "When spreadsheets and chats can't cope: a tool built around your team.",
        steps: [
          {
            name: "Operations review",
            price: "Free",
            description: "I learn how you work, who needs to see what and where time gets lost.",
            includes: ["Roles and permissions", "Key processes", "Scope proposal"],
          },
          {
            name: "Custom software",
            price: getPriceLabel("customSoftware", "en"),
            description: "An application for your day-to-day, in phases if needed.",
            includes: ["Role-based dashboards", "Reports without manual spreadsheets", "Delivered in phases"],
          },
          {
            name: "Support and evolution",
            price: getPriceLabel("softwareSupport", "en"),
            description: "The tool grows with the business: new modules, sites or users.",
            includes: ["Support and fixes", "New features", "Help for your team"],
          },
        ],
      },
    ],
    plans: [
      {
        name: "Your website",
        price: getPriceLabel("landing", "en"),
        priceNote: `Multi-section website ${getPriceLabel("multiSectionWebsite", "en")}`,
        description: "So people find you on Google and contact you in one click.",
        features: [
          "Custom design for mobile and desktop",
          "WhatsApp and contact form always at hand",
          "Local SEO to show up in your area",
          "Publishing and launch included",
        ],
        need: "web",
        badge: "Start here",
      },
      {
        name: "AI automation",
        price: getPriceLabel("automation", "en"),
        priceNote: "Per automation",
        description: "I remove repetitive work by connecting the tools you already use.",
        features: [
          "Reminders and follow-ups that send themselves",
          "WhatsApp, email and sheets connected",
          "AI only where it really saves time",
          "Tested with your real cases",
        ],
        need: "automatizacion",
      },
      {
        name: "Custom software",
        price: getPriceLabel("customSoftware", "en"),
        priceNote: "In phases if needed",
        description: "An application built around how your team works.",
        features: [
          "Dashboards and permissions by role",
          "Reports without building sheets by hand",
          "Delivered in phases",
          "Support and new features",
        ],
        need: "software",
      },
    ],
    planCta: "Ask for a quote",
    vatNote: "VAT not included",
    planPrefill: "Hi Andrei. I'm interested in: {plan}.",
    extrasTitle: "You can also hire",
    catalogTitle: "All services",
    catalogSubtitle: "You can hire any of them on its own.",
    catalog: [
      { name: "Website or process audit", price: "Free", description: "What to improve first, in writing and with no commitment." },
      { name: "Landing page", price: getPriceLabel("landing", "en"), description: "One page to win enquiries or launch a service." },
      { name: "Multi-section website", price: getPriceLabel("multiSectionWebsite", "en"), description: "Up to 5 pages: services, projects, who you are." },
      { name: "Improvements to your site", price: getPriceLabel("websiteImprovements", "en"), description: "Message, mobile, speed and contact on your current site." },
      { name: "Full redesign", price: getPriceLabel("fullRedesign", "en"), description: "Your site rebuilt to bring in clients." },
      { name: "Local SEO", price: getPriceLabel("localSeo", "en"), description: "So people searching in your area find you." },
      { name: "AI and WhatsApp automation", price: getPriceLabel("automation", "en"), description: "Per workflow: reminders, follow-ups, data between tools." },
      { name: "Custom software", price: getPriceLabel("customSoftware", "en"), description: "Internal tools built for your team." },
      { name: "Website maintenance", price: getPriceLabel("webMaintenance", "en"), description: "Updates, backups, small changes and support." },
      { name: "Automation and software support", price: getPriceLabel("automationSupport", "en"), description: "Keeping everything running and improving with use." },
      { name: "One-off changes", price: getPriceLabel("hourlyChanges", "en"), description: "No subscription: you only pay for the time it takes." },
    ],
    alwaysTitle: "Always included",
    always: [
      "Written proposal with price, timeline and what's included",
      "No extras invented halfway through",
      "You always talk to the person who builds it",
      "You can start with just one thing",
    ],
    noteTitle: "Why “from”?",
    note: "Because a 3-page site doesn't cost the same as a 10-page one, and automating one reminder isn't the same as a whole process. After we talk I send you a fixed price: before we start, not halfway through.",
    cta: "Request a proposal",
  },
  process: {
    eyebrow: "How we work",
    title: "From the first conversation to a working result",
    subtitle: "You know what you'll get and what it costs before we start.",
    steps: [
      {
        title: "Tell me what's holding you back",
        description: "Via WhatsApp or the form. You don't need it all figured out.",
      },
      {
        title: "I send you a proposal",
        description: "With price, timeline and what's included. You decide whether we continue.",
      },
      {
        title: "I build and show progress",
        description: "You see how it's going and we adjust along the way.",
      },
      {
        title: "We launch and I stay with you",
        description: "We leave it working. If you want, we continue with improvements and support.",
      },
    ],
  },
  testimonials: {
    title: "What people I've worked with say",
    subtitle: "Feedback tied to real projects on this site.",
    items: [
      {
        quote:
          "We went from shifts and clock-ins scattered across spreadsheets and chats to a system the team uses every day.",
        name: "Laura M.",
        role: "Operations lead",
        projectSlug: "gestion-personal",
        projectLabel: "Project: Staff management",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    subtitle: "What people usually ask before getting in touch.",
    items: [
      {
        question: "What does the free audit include?",
        answer:
          "I review your website or the process you want to improve and send you, in writing, the changes with the most impact, plus an estimate of price and timeline. No commitment.",
      },
      {
        question: "How much does a website cost?",
        answer:
          `A landing page ${getPriceLabel("landing", "en")} and a multi-section website ${getPriceLabel("multiSectionWebsite", "en")}, excluding VAT. These are launch prices: I send you a fixed price before we start.`,
      },
      {
        question: "How long does a project take?",
        answer:
          "A landing page usually takes days or a few weeks. I confirm it in writing in the proposal.",
      },
      {
        question: "What if I don't have a website yet?",
        answer:
          "Even better: we start properly from day one. I propose the structure and tell you the price before we begin.",
      },
      {
        question: "Do you work outside La Rioja?",
        answer: "Yes. I'm based in La Rioja and work with businesses across Spain, remotely.",
      },
      {
        question: "AI automation for any process?",
        answer:
          "No. First we check whether the process can be organised and whether automating it truly saves time. If it doesn't help, I'll tell you.",
      },
      {
        question: "Do you offer maintenance after launch?",
        answer: "Yes. Support, improvements, content changes and integrations whenever you need them.",
      },
    ],
  },
  caseStudy: caseStudyUiEn,
  about: {
    eyebrow: "About me",
    title: "I'm Andrei. I build tools people actually use.",
    story:
      "I'm not an anonymous agency: I'm a developer based in La Rioja with an official qualification in Multiplatform Application Development. I designed and built the staff management system a multi-site company uses today.",
    story2:
      "I care about how your business works inside, not just how your website looks. That's why I start by listening and only propose what fits.",
    credentials: [
      "Official DAM qualification",
      "Software in production, used daily",
      "La Rioja · remote across Spain",
    ],
    linkedinCta: "LinkedIn",
    cta: "Let's talk",
  },
  contact: {
    eyebrow: "Contact",
    title: "Get your free audit or tell me about your project",
    subtitle: "Two lines are enough. I reply personally, not a sales team.",
    auditTitle: "What you get",
    auditItems: [
      "A review of your website or the process you want to improve",
      "The changes with the most impact, explained in writing",
      "An estimate of price and timeline, no commitment",
    ],
    needLabel: "What do you need?",
    needs: {
      web: "Website or landing",
      automatizacion: "Automation",
      software: "Custom software",
      unsure: "Not sure yet",
    },
    site: "Your current website",
    sitePlaceholder: "yourcompany.com",
    name: "Name",
    email: "Email",
    message: "Message",
    submit: "Send message",
    sending: "Sending...",
    success: "Message sent. I'll get back to you soon.",
    error: "It couldn't be sent. Try again or message me on WhatsApp.",
    whatsapp: "Message on WhatsApp",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@email.com",
    messagePlaceholder: "What you'd like to improve in your business.",
    preferChat: "Prefer chat?",
    privacy: "I'll only use your details to reply. More in the",
    privacyLink: "privacy policy",
    optional: "optional",
  },
  footer: {
    tagline: "Websites that win clients. Systems that give you hours back.",
    rights: "All rights reserved.",
    basedIn: "Based in La Rioja. Working with businesses across Spain.",
    servicesTitle: "Services",
    localLinksTitle: "In La Rioja",
    navTitle: "On this page",
    legalTitle: "Legal",
    legalNotice: "Legal notice",
    privacy: "Privacy",
    cookies: "Cookies",
    cookieSettings: "Cookie settings",
  },
  cookies: {
    text: "I use optional analytics cookies to understand how the site is used. They only run if you accept.",
    accept: "Accept",
    reject: "Reject",
    more: "More info",
  },
  whatsappFloat: "WhatsApp",
  whatsappMessage: "Hi Andrei, I'd like to tell you what I want to improve in my business.",
};

const ro: Dictionary = {
  positioning: "Dezvoltare web și automatizare cu AI pentru firme",
  nav: {
    tagline: "Site-uri și automatizare cu IA",
    home: "Acasă",
    services: "Servicii",
    work: "Lucrări",
    pricing: "Prețuri",
    about: "Despre mine",
    faq: "Întrebări",
    contact: "Contact",
    cta: "Audit gratuit",
    openMenu: "Deschide meniul",
    closeMenu: "Închide meniul",
    language: "Limbă",
  },
  hero: {
    eyebrow: "Programator în La Rioja · Lucrez cu toată Spania",
    titleA: "Site-uri care aduc clienți.",
    titleB: "Sisteme care îți dau ore înapoi.",
    support:
      "Proiectez și programez site-ul, automatizările și software-ul intern pentru firme care vor să vândă mai mult și să lucreze cu mai puțin haos. Vorbești direct cu mine și știi prețul înainte să începem.",
    primaryCta: "Cere auditul gratuit",
    secondaryCta: "Scrie-mi pe WhatsApp",
    trust: [`Landing page ${getPriceLabel("landing", "ro")}`, "Preț și termene în scris", "Fără agenție, fără agenți de vânzări"],
    cardValue: "Proiect real",
    cardLabel: "Un sistem de personal folosit zilnic, cu aproape 200 de persoane în circa 18 centre.",
    cardCta: "Vezi cazul",
    scrollHint: "Descoperă mai mult",
    ticker: [
      "Prezență online",
      "Site-uri pentru firme",
      "Landing pages care convertesc",
      "Timp economisit",
      "Automatizare cu AI",
      "WhatsApp automatizat",
      "Software la comandă",
      "Mentenanță și îmbunătățiri",
    ],
  },
  services: {
    eyebrow: "Ce rezolv",
    title: "Începe cu ce te frânează cel mai mult azi",
    subtitle: "Nu trebuie să contractezi totul deodată. Alegem o problemă și o rezolvăm bine.",
    see: "Vezi cum lucrez",
    items: {
      web: {
        pain: "„Site-ul meu nu-mi aduce clienți”",
        offer: `Site sau landing · ${getPriceLabel("landing", "ro")}`,
        description:
          "Un site care explică în câteva secunde ce faci, de ce să te aleagă și cum să-ți ceară o ofertă. Gândit pentru mobil și pentru Google.",
        bullets: [
          "Mesaj și structură gândite pentru contact",
          "Formular și WhatsApp mereu la îndemână",
          "SEO local ca să te găsească în zona ta",
        ],
      },
      automatizacion: {
        pain: "„Pierdem ore copiind date”",
        offer: `Automatizare cu AI · ${getPriceLabel("automation", "ro")}`,
        description:
          "Conectez instrumentele pe care le folosiți deja — formulare, email, tabele, WhatsApp — și elimin munca repetitivă. AI-ul intră doar dacă economisește timp cu adevărat.",
        bullets: [
          "Notificări și follow-up-uri care pleacă singure",
          "Date care trec între aplicații fără copiere",
          "Mai puține greșeli și uitări",
        ],
      },
      software: {
        pain: "„Excelul și chaturile nu mai fac față”",
        offer: `Software la comandă · ${getPriceLabel("customSoftware", "ro")}`,
        description:
          "O aplicație făcută după cum lucrează echipa ta: roluri, permisiuni, rapoarte și un singur loc de încredere pentru informații.",
        bullets: [
          "Fiecare vede ce are nevoie",
          "Rapoarte fără tabele făcute de mână",
          "Crește odată cu firma",
        ],
      },
    },
  },
  work: {
    eyebrow: "Caz real · Software intern",
    title: "De la tabele și chaturi la un sistem folosit zilnic",
    subtitle:
      "Am proiectat și dezvoltat sistemul de personal pe care o firmă îl folosește zilnic, cu aproape 200 de persoane în circa 18 centre. Centralizează turele, pontajele și concediile.",
    beforeLabel: "Înainte",
    before: "Ture, pontaje și cereri împrăștiate între tabele, memorie și mesaje.",
    afterLabel: "După",
    after: "Un singur sistem cu permisiuni pe roluri, vizibilitate pe centru și rapoarte imediate.",
    cta: "Citește cazul complet",
    note: "Și acest site l-am proiectat și programat tot eu.",
    reviewsTitle: "Folosită zilnic în firmă",
    zoomHint: "Vezi mărit",
    zoomClose: "Închide",
    reviews: ["Ture, pontaje și concedii pentru toate centrele într-un singur loc.", "Fiecare vede doar ce îi permite rolul.", "Rapoarte pe loc, fără tabele făcute de mână."],
  },
  why: {
    eyebrow: "De ce eu",
    title: "Fără agenție, fără vorbe goale, fără surprize",
    items: [
      {
        title: "Vorbești cu cine construiește",
        text: "Fără agenți de vânzări sau intermediari. Cine îți ascultă problema e cel care o rezolvă.",
      },
      {
        title: "Preț fix, în scris",
        text: "Scop, termene și preț înainte să începem. Fără costuri inventate pe parcurs.",
      },
      {
        title: "Întâi afacerea ta",
        text: "Am construit software pe care o echipă reală îl folosește zilnic. Pornesc de la cum lucrați, nu de la tehnologie.",
      },
      {
        title: "Dacă nu merită, îți spun",
        text: "Prefer să pierd un proiect decât să-ți vând ceva de care nu ai nevoie.",
      },
      {
        title: "Rămân alături și după",
        text: "Mentenanță, îmbunătățiri și automatizări noi când ai nevoie.",
      },
      {
        title: "Aproape și la distanță",
        text: "În La Rioja ne putem vedea față în față. La distanță pentru restul Spaniei.",
      },
    ],
  },
  pricing: {
    eyebrow: "Prețuri",
    title: "Prețuri clare, fără surprize",
    subtitle:
      "Preț fix în scris înainte să începem. Poți începe cu un singur lucru.",
    launchTitle: "Prețuri de lansare",
    launchText:
      "Îmi adun primele proiecte ca freelancer, așa că acum prețurile mele sunt mai mici decât de obicei. Vor crește în timp, dar prețul pe care îl stabilim se respectă. Prețuri fără TVA.",
    situationLabel: "În ce situație ești?",
    stepLabels: ["Punct de plecare", "Pasul următor", "În timp"],
    startCta: "Încep de aici",
    prefill: "Bună Andrei. Situația mea: „{situation}”. Aș vrea să încep cu: {start}.",
    situations: [
      {
        id: "sin-web",
        label: "Nu am site",
        need: "web",
        intro: "Începem cu baza: să te găsească lumea și să știe cum să te contacteze.",
        steps: [
          {
            name: "Landing page",
            price: getPriceLabel("landing", "ro"),
            description: "O pagină clară cu oferta ta și contactul mereu la îndemână.",
            includes: ["Design personalizat pe mobil și desktop", "Formular sau WhatsApp", "Publicare și punere în funcțiune"],
          },
          {
            name: "Site cu mai multe secțiuni",
            price: getPriceLabel("multiSectionWebsite", "ro"),
            description: "Când ai mai multe de spus: servicii, proiecte, cine ești.",
            includes: [
              "Mai multe pagini și secțiuni",
              "SEO local ca să apari în zona ta",
              "Preț fix înainte de start",
            ],
          },
          {
            name: "Mentenanță și îmbunătățiri",
            price: getPriceLabel("webMaintenance", "ro"),
            description: "Modificări, îmbunătățiri și suport când ai nevoie.",
            includes: ["Suport și modificări", "Îmbunătățiri după utilizarea reală", "SEO și integrări la cerere"],
          },
        ],
      },
      {
        id: "web-sin-clientes",
        label: "Am site, dar nu-mi aduce clienți",
        need: "web",
        intro: "Nu trebuie să o luăm de la zero. Întâi vedem ce nu merge și reparăm ce contează cel mai mult.",
        steps: [
          {
            name: "Auditul site-ului",
            price: "Gratuit",
            description: "Analizez site-ul și îți spun în scris ce blochează contactele.",
            includes: ["Mesaj și structură", "Mobil și viteză", "Contact și prezență pe Google"],
          },
          {
            name: "Îmbunătățiri sau redesign",
            price: getPriceLabel("websiteImprovements", "ro"),
            description: "Aplicăm schimbările cu cel mai mare impact sau refacem site-ul dacă merită mai mult.",
            includes: [
              `Îmbunătățiri punctuale ${getPriceLabel("websiteImprovements", "ro")}`,
              `Redesign complet ${getPriceLabel("fullRedesign", "ro")}`,
              "Doar ce justifică auditul",
            ],
          },
          {
            name: "Mentenanță și îmbunătățiri",
            price: getPriceLabel("webMaintenance", "ro"),
            description: "Continuăm să ajustăm pe baza datelor reale despre cine te contactează.",
            includes: ["Suport și modificări", "Îmbunătățiri de conversie", "SEO și integrări la cerere"],
          },
        ],
      },
      {
        id: "tareas-manuales",
        label: "Pierdem timp cu sarcini manuale",
        need: "automatizacion",
        intro: "Ne uităm cum lucrați azi și automatizăm întâi ce vă fură cele mai multe ore.",
        steps: [
          {
            name: "Analiza procesului",
            price: "Gratuit",
            description: "Îmi explici procesul și îți spun ce se poate automatiza și ce ați câștiga.",
            includes: ["Sarcini repetitive identificate", "Instrumentele pe care le folosiți", "Estimare de preț și termene"],
          },
          {
            name: "Automatizare",
            price: getPriceLabel("automation", "ro"),
            description: "Conectez instrumentele voastre și elimin munca repetitivă, cu AI doar dacă ajută.",
            includes: [
              "Notificări și follow-up-uri automate",
              "Date între aplicații fără copiere",
              "Teste pe cazurile voastre reale",
            ],
          },
          {
            name: "Automatizări noi",
            price: getPriceLabel("automationSupport", "ro"),
            description: "Când apare alt proces de ordonat, continuăm cu el.",
            includes: ["Suport și ajustări", "Îmbunătățiri după utilizarea reală", "Fluxuri noi la cerere"],
          },
        ],
      },
      {
        id: "herramientas",
        label: "Instrumentele noastre nu mai fac față",
        need: "software",
        intro: "Când Excelul și chaturile nu mai ajung: un instrument făcut pe măsura voastră.",
        steps: [
          {
            name: "Analiza operațiunilor",
            price: "Gratuit",
            description: "Înțeleg cum lucrați, cine ce trebuie să vadă și unde se pierde timpul.",
            includes: ["Roluri și permisiuni", "Procese-cheie", "Propunere de scop"],
          },
          {
            name: "Software la comandă",
            price: getPriceLabel("customSoftware", "ro"),
            description: "O aplicație pentru activitatea de zi cu zi, pe etape dacă e nevoie.",
            includes: ["Panouri pe roluri", "Rapoarte fără tabele de mână", "Livrare pe etape"],
          },
          {
            name: "Suport și evoluție",
            price: getPriceLabel("softwareSupport", "ro"),
            description: "Instrumentul crește odată cu firma: module, centre sau utilizatori noi.",
            includes: ["Suport și corecturi", "Funcții noi", "Sprijin pentru echipă"],
          },
        ],
      },
    ],
    plans: [
      {
        name: "Site-ul tău",
        price: getPriceLabel("landing", "ro"),
        priceNote: `Site cu mai multe secțiuni ${getPriceLabel("multiSectionWebsite", "ro")}`,
        description: "Ca să te găsească pe Google și să te contacteze dintr-un clic.",
        features: [
          "Design la comandă pentru mobil și calculator",
          "WhatsApp și formular mereu la îndemână",
          "SEO local ca să apari în zona ta",
          "Publicare și lansare incluse",
        ],
        need: "web",
        badge: "Pentru început",
      },
      {
        name: "Automatizare cu AI",
        price: getPriceLabel("automation", "ro"),
        priceNote: "Pentru fiecare automatizare",
        description: "Elimin munca repetitivă conectând instrumentele pe care le folosiți deja.",
        features: [
          "Notificări și follow-up-uri automate",
          "WhatsApp, email și tabele conectate",
          "AI doar unde economisește timp cu adevărat",
          "Testat pe cazurile voastre reale",
        ],
        need: "automatizacion",
      },
      {
        name: "Software la comandă",
        price: getPriceLabel("customSoftware", "ro"),
        priceNote: "Pe etape, dacă e nevoie",
        description: "O aplicație făcută după felul în care lucrează echipa ta.",
        features: [
          "Panouri și permisiuni pe roluri",
          "Rapoarte fără tabele făcute de mână",
          "Livrare pe etape",
          "Suport și funcții noi",
        ],
        need: "software",
      },
    ],
    planCta: "Cere o ofertă",
    vatNote: "TVA neinclus",
    planPrefill: "Bună, Andrei. Mă interesează: {plan}.",
    extrasTitle: "Mai poți contracta",
    catalogTitle: "Toate serviciile",
    catalogSubtitle: "Le poți contracta pe oricare separat.",
    catalog: [
      { name: "Audit de site sau de procese", price: "Gratuit", description: "Ce să îmbunătățești întâi, în scris și fără obligații." },
      { name: "Landing page", price: getPriceLabel("landing", "ro"), description: "O pagină pentru contacte noi sau lansarea unui serviciu." },
      { name: "Site cu mai multe secțiuni", price: getPriceLabel("multiSectionWebsite", "ro"), description: "Până la 5 pagini: servicii, proiecte, cine ești." },
      { name: "Îmbunătățiri ale site-ului", price: getPriceLabel("websiteImprovements", "ro"), description: "Mesaj, mobil, viteză și contact pe site-ul actual." },
      { name: "Redesign complet", price: getPriceLabel("fullRedesign", "ro"), description: "Site-ul refăcut ca să aducă clienți." },
      { name: "SEO local", price: getPriceLabel("localSeo", "ro"), description: "Ca să te găsească cei care caută în zona ta." },
      { name: "Automatizare cu AI și WhatsApp", price: getPriceLabel("automation", "ro"), description: "Pe flux: notificări, follow-up-uri, date între aplicații." },
      { name: "Software la comandă", price: getPriceLabel("customSoftware", "ro"), description: "Instrumente interne făcute pentru echipa ta." },
      { name: "Mentenanță site", price: getPriceLabel("webMaintenance", "ro"), description: "Actualizări, copii de siguranță, modificări mici și suport." },
      { name: "Suport pentru automatizări și software", price: getPriceLabel("automationSupport", "ro"), description: "Ca totul să funcționeze și să se îmbunătățească." },
      { name: "Modificări punctuale", price: getPriceLabel("hourlyChanges", "ro"), description: "Fără abonament: plătești doar timpul lucrat." },
    ],
    alwaysTitle: "Mereu inclus",
    always: [
      "Ofertă în scris cu preț, termene și ce include",
      "Fără costuri inventate pe parcurs",
      "Vorbești mereu cu cine construiește",
      "Poți începe cu un singur lucru",
    ],
    noteTitle: "De ce „de la”?",
    note: "Pentru că un site de 3 pagini nu costă cât unul de 10, iar automatizarea unei notificări nu e cât a unui proces întreg. După ce vorbim îți trimit un preț fix: înainte să începem, nu la jumătate.",
    cta: "Cere o ofertă",
  },
  process: {
    eyebrow: "Cum lucrăm",
    title: "De la prima discuție la ceva care funcționează",
    subtitle: "Știi ce primești și cât costă înainte să începem.",
    steps: [
      {
        title: "Îmi spui ce te frânează",
        description: "Pe WhatsApp sau prin formular. Nu trebuie să ai totul clar.",
      },
      {
        title: "Îți trimit o ofertă",
        description: "Cu preț, termene și ce include. Tu decizi dacă continuăm.",
      },
      {
        title: "Construiesc și îți arăt progresul",
        description: "Vezi cum merge proiectul și ajustăm pe parcurs.",
      },
      {
        title: "Lansăm și rămân alături",
        description: "Îl lăsăm funcționând. Dacă vrei, continuăm cu îmbunătățiri și suport.",
      },
    ],
  },
  testimonials: {
    title: "Ce spun cei cu care am lucrat",
    subtitle: "Păreri legate de proiecte reale de pe site.",
    items: [
      {
        quote:
          "Am trecut de la ture și pontaje împrăștiate în tabele și chaturi la un sistem pe care echipa îl folosește zilnic.",
        name: "Laura M.",
        role: "Responsabil operațiuni",
        projectSlug: "gestion-personal",
        projectLabel: "Proiect: Gestionare personal",
      },
    ],
  },
  faq: {
    eyebrow: "Întrebări",
    title: "Întrebări frecvente",
    subtitle: "Ce mă întreabă oamenii de obicei înainte să-mi scrie.",
    items: [
      {
        question: "Ce include auditul gratuit?",
        answer:
          "Analizez site-ul tău sau procesul pe care vrei să-l îmbunătățești și îți trimit în scris schimbările cu cel mai mare impact, plus o estimare de preț și termene. Fără obligații.",
      },
      {
        question: "Cât costă un site?",
        answer:
          `Un landing page ${getPriceLabel("landing", "ro")} și un site cu mai multe secțiuni ${getPriceLabel("multiSectionWebsite", "ro")}, fără TVA. Sunt prețuri de lansare: îți trimit prețul fix înainte să începem.`,
      },
      {
        question: "Cât durează un proiect?",
        answer:
          "Un landing page durează de obicei câteva zile sau câteva săptămâni. Îți confirm în scris în ofertă.",
      },
      {
        question: "Și dacă încă nu am site?",
        answer:
          "Cu atât mai bine: pornim corect de la început. Îți propun structura și îți spun prețul înainte să începem.",
      },
      {
        question: "Lucrezi și în afara La Rioja?",
        answer: "Da. Sunt în La Rioja și lucrez cu firme din toată Spania, la distanță.",
      },
      {
        question: "Automatizare cu AI pentru orice proces?",
        answer:
          "Nu. Întâi verificăm dacă procesul poate fi ordonat și dacă automatizarea economisește timp cu adevărat. Dacă nu ajută, îți spun.",
      },
      {
        question: "Faci mentenanță după lansare?",
        answer: "Da. Suport, îmbunătățiri, modificări de conținut și integrări când ai nevoie.",
      },
    ],
  },
  caseStudy: caseStudyUiRo,
  about: {
    eyebrow: "Despre mine",
    title: "Sunt Andrei. Construiesc instrumente care chiar se folosesc.",
    story:
      "Nu sunt o agenție anonimă: sunt programator în La Rioja, cu diplomă oficială în Dezvoltarea Aplicațiilor Multiplatformă. Am proiectat și programat sistemul de gestionare a personalului pe care îl folosește azi o firmă cu mai multe centre.",
    story2:
      "Mă interesează cum funcționează firma ta pe dinăuntru, nu doar cum arată site-ul. De aceea încep prin a asculta și propun doar ce se potrivește.",
    credentials: [
      "Diplomă oficială DAM",
      "Software în producție, folosit zilnic",
      "La Rioja · toată Spania la distanță",
    ],
    linkedinCta: "LinkedIn",
    cta: "Hai să vorbim",
  },
  contact: {
    eyebrow: "Contact",
    title: "Cere auditul gratuit sau povestește-mi proiectul",
    subtitle: "Două rânduri îmi ajung. Îți răspund eu personal, nu o echipă de vânzări.",
    auditTitle: "Ce primești",
    auditItems: [
      "O analiză a site-ului tău sau a procesului pe care vrei să-l îmbunătățești",
      "Schimbările cu cel mai mare impact, explicate în scris",
      "O estimare de preț și termene, fără obligații",
    ],
    needLabel: "De ce ai nevoie?",
    needs: {
      web: "Site sau landing",
      automatizacion: "Automatizare",
      software: "Software la comandă",
      unsure: "Încă nu știu",
    },
    site: "Site-ul tău actual",
    sitePlaceholder: "firmata.ro",
    name: "Nume",
    email: "Email",
    message: "Mesaj",
    submit: "Trimite mesajul",
    sending: "Se trimite...",
    success: "Mesaj trimis. Îți răspund curând.",
    error: "Nu s-a putut trimite. Încearcă din nou sau scrie-mi pe WhatsApp.",
    whatsapp: "Scrie pe WhatsApp",
    namePlaceholder: "Numele tău",
    emailPlaceholder: "tu@email.com",
    messagePlaceholder: "Ce vrei să îmbunătățești în firma ta.",
    preferChat: "Preferi chatul?",
    privacy: "Îți folosesc datele doar ca să-ți răspund. Mai multe în",
    privacyLink: "politica de confidențialitate",
    optional: "opțional",
  },
  footer: {
    tagline: "Site-uri care aduc clienți. Sisteme care îți dau ore înapoi.",
    rights: "Toate drepturile rezervate.",
    basedIn: "Cu sediul în La Rioja. Lucrez cu firme din toată Spania.",
    servicesTitle: "Servicii",
    localLinksTitle: "În La Rioja",
    navTitle: "Pe această pagină",
    legalTitle: "Legal",
    legalNotice: "Mențiuni legale",
    privacy: "Confidențialitate",
    cookies: "Cookie-uri",
    cookieSettings: "Setări cookie-uri",
  },
  cookies: {
    text: "Folosesc cookie-uri opționale de măsurare ca să înțeleg cum e folosit site-ul. Se activează doar dacă accepți.",
    accept: "Accept",
    reject: "Refuz",
    more: "Mai multe",
  },
  whatsappFloat: "WhatsApp",
  whatsappMessage: "Bună Andrei, aș vrea să-ți spun ce vreau să îmbunătățesc în firma mea.",
};

export const dictionaries: Record<Locale, Dictionary> = { es, en, ro };
