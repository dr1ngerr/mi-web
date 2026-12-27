import type { Locale } from "@/lib/i18n/config";
import type { ServiceKey } from "@/lib/i18n/dictionaries";
import { getPriceLabel, type PriceKey } from "@/lib/pricing";

type Faq = { question: string; answer: string };
type FaqGroup = ServiceKey | "mantenimiento";

type ServicePageCopy = {
  included: string;
  vat: string;
  faqTitle: string;
  related: string;
  others: string;
  maintenancePoints: string[];
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    people: string;
    hours: string;
    cost: string;
    today: string;
    hoursYear: string;
    half: string;
    note: string;
    cta: string;
    prefill: string;
  };
  faqs: Record<FaqGroup, Faq[]>;
};

/** Precio que encabeza cada página; el resto usa el de su servicio. */
export const pagePrice: Record<string, PriceKey> = { mantenimiento: "webMaintenance" };
export const servicePrice: Record<ServiceKey, PriceKey> = {
  web: "landing",
  automatizacion: "automation",
  software: "customSoftware",
};

/** Semanas de trabajo al año que usa la calculadora (52 menos vacaciones y festivos). */
export const WORK_WEEKS = 46;

const p = getPriceLabel;

export const servicePageCopy: Record<Locale, ServicePageCopy> = {
  es: {
    included: "Qué incluye",
    vat: "IVA no incluido. Precio cerrado por escrito antes de empezar.",
    faqTitle: "Antes de decidirte",
    related: "Relacionado",
    others: "Otros servicios",
    maintenancePoints: [],
    calculator: {
      eyebrow: "Haz la cuenta",
      title: "Cuánto cuesta seguir haciéndolo a mano",
      subtitle: "Piensa en una tarea repetitiva: copiar pedidos, confirmar citas, pasar datos de un sitio a otro.",
      people: "Personas que la hacen",
      hours: "Horas a la semana, por persona",
      cost: "Coste por hora para la empresa",
      today: "Hoy os cuesta al año",
      hoursYear: "horas de trabajo",
      half: "Automatizar solo la mitad liberaría {hours} horas al año, unos {money}.",
      note: `Estimación con ${WORK_WEEKS} semanas de trabajo al año. Qué parte se puede automatizar lo vemos en la auditoría gratis.`,
      cta: "Quiero revisar esta tarea",
      prefill: "Hola Andrei. Tenemos una tarea repetitiva que hacen {people} persona(s), unas {hours} h/semana cada una. Quiero saber si se puede automatizar. La tarea es: ",
    },
    faqs: {
      web: [
        { question: "¿Cuánto cuesta y qué puede hacer que suba?", answer: `Una landing ${p("landing", "es")} y una web de varias secciones ${p("multiSectionWebsite", "es")}, sin IVA. Sube con el número de páginas y con funciones como reservas o calculadoras. El precio final lo tienes por escrito antes de empezar.` },
        { question: "¿Cuánto tarda?", answer: "Una landing suele ir en días o pocas semanas. El plazo de la tuya va por escrito en la propuesta." },
        { question: "¿Qué necesitas de mí para empezar?", answer: "Saber qué ofreces, a quién y cómo prefieres que te contacten. Si tienes logo, fotos o textos, los uso; si no, vemos en la propuesta cómo resolverlo." },
        { question: "¿Y después de publicarla?", answer: `Puedes contratar mantenimiento ${p("webMaintenance", "es")} o pedir cambios sueltos a ${p("hourlyChanges", "es")}. Tú eliges.` },
      ],
      automatizacion: [
        { question: "¿Cuánto cuesta una automatización?", answer: `Cada automatización ${p("automation", "es")}, sin IVA. Depende de cuántas herramientas haya que conectar y de los pasos del proceso. Te doy el precio cerrado antes de empezar.` },
        { question: "¿Tenemos que cambiar de herramientas?", answer: "Lo normal es que no. Conecto las que ya usáis: formularios, email, hojas de cálculo o WhatsApp." },
        { question: "¿Hace falta usar IA?", answer: "Solo si ahorra tiempo de verdad. Muchas tareas se resuelven conectando bien las herramientas, sin IA." },
        { question: "¿Quién la mantiene si algo cambia?", answer: `Puedes contratar soporte ${p("automationSupport", "es")} para ajustes y mejoras con el uso real.` },
      ],
      software: [
        { question: "¿Cuánto cuesta una herramienta a medida?", answer: `El software a medida ${p("customSoftware", "es")}, sin IVA. Depende de los perfiles de usuario, las pantallas y los informes. Si el proyecto es grande, lo dividimos en fases con precio cerrado.` },
        { question: "¿Por dónde se empieza?", answer: "Por entender cómo trabajáis: quién necesita ver qué y dónde se pierde el tiempo. De ahí sale una propuesta con alcance, precio y plazos." },
        { question: "¿Has hecho algo parecido?", answer: "Sí. Desarrollé el sistema de turnos, fichajes y vacaciones que una empresa usa a diario, con cerca de 200 personas en unos 18 centros." },
        { question: "¿Qué pasa cuando ya está en marcha?", answer: `Puedes contratar soporte ${p("softwareSupport", "es")}: correcciones, nuevas funciones y ayuda al equipo.` },
      ],
      mantenimiento: [
        { question: "¿Qué incluye el mantenimiento?", answer: "Actualizaciones, copias de seguridad, cambios pequeños y soporte." },
        { question: "¿Hay opción sin cuota mensual?", answer: `Sí. Los cambios sueltos cuestan ${p("hourlyChanges", "es")} y pagas solo el tiempo que llevan.` },
        { question: "¿También para automatizaciones y software?", answer: `Sí. Soporte de automatizaciones ${p("automationSupport", "es")} y de software ${p("softwareSupport", "es")}.` },
      ],
    },
  },
  en: {
    included: "What's included",
    vat: "VAT not included. Fixed price in writing before we start.",
    faqTitle: "Before you decide",
    related: "Related",
    others: "Other services",
    maintenancePoints: ["Updates and backups", "Small content changes", "Support when something doesn't work"],
    calculator: {
      eyebrow: "Do the maths",
      title: "What doing it by hand really costs",
      subtitle: "Think of one repetitive task: copying orders, confirming appointments, moving data from one place to another.",
      people: "People doing it",
      hours: "Hours a week, per person",
      cost: "Cost per hour to the business",
      today: "What it costs you per year today",
      hoursYear: "hours of work",
      half: "Automating just half would free up {hours} hours a year, around {money}.",
      note: `Estimate based on ${WORK_WEEKS} working weeks a year. We'll see how much can be automated in the free audit.`,
      cta: "I want to review this task",
      prefill: "Hi Andrei. We have a repetitive task done by {people} person(s), about {hours} h/week each. I'd like to know if it can be automated. The task is: ",
    },
    faqs: {
      web: [
        { question: "How much does it cost, and what makes it go up?", answer: `A landing page is ${p("landing", "en")} and a multi-section website ${p("multiSectionWebsite", "en")}, excluding VAT. More pages and features such as bookings or calculators add to it. You get the final price in writing before we start.` },
        { question: "How long does it take?", answer: "A landing page usually takes days or a few weeks. Your timeline goes in writing in the proposal." },
        { question: "What do you need from me to start?", answer: "What you offer, who it's for and how you'd like to be contacted. If you have a logo, photos or texts, I'll use them; if not, we'll cover that in the proposal." },
        { question: "What about after launch?", answer: `You can have maintenance ${p("webMaintenance", "en")} or ask for one-off changes at ${p("hourlyChanges", "en")}. Your choice.` },
      ],
      automatizacion: [
        { question: "How much does an automation cost?", answer: `Each automation is ${p("automation", "en")}, excluding VAT. It depends on how many tools need connecting and the steps in the process. You get a fixed price before we start.` },
        { question: "Do we have to change our tools?", answer: "Usually not. I connect the ones you already use: forms, email, spreadsheets or WhatsApp." },
        { question: "Does it have to use AI?", answer: "Only if it truly saves time. Many tasks are solved by connecting your tools properly, without AI." },
        { question: "Who looks after it if something changes?", answer: `You can have support ${p("automationSupport", "en")} for adjustments and improvements based on real use.` },
      ],
      software: [
        { question: "How much does a custom tool cost?", answer: `Custom software is ${p("customSoftware", "en")}, excluding VAT. It depends on user roles, screens and reports. Larger projects are split into phases with a fixed price.` },
        { question: "Where do we start?", answer: "By understanding how you work: who needs to see what, and where time gets lost. That leads to a proposal with scope, price and timeline." },
        { question: "Have you built something similar?", answer: "Yes. I developed the shifts, clock-in and holidays system a company uses every day, with nearly 200 people across around 18 sites." },
        { question: "What happens once it's running?", answer: `You can have support ${p("softwareSupport", "en")}: fixes, new features and help for your team.` },
      ],
      mantenimiento: [
        { question: "What does maintenance include?", answer: "Updates, backups, small changes and support." },
        { question: "Is there an option without a monthly fee?", answer: `Yes. One-off changes cost ${p("hourlyChanges", "en")} and you only pay for the time they take.` },
        { question: "Does it cover automations and software too?", answer: `Yes. Automation support is ${p("automationSupport", "en")} and software support ${p("softwareSupport", "en")}.` },
      ],
    },
  },
  ro: {
    included: "Ce include",
    vat: "TVA neinclus. Preț fix, în scris, înainte de a începe.",
    faqTitle: "Înainte să te decizi",
    related: "Legat de acest serviciu",
    others: "Alte servicii",
    maintenancePoints: ["Actualizări și copii de siguranță", "Modificări mici de conținut", "Suport când ceva nu merge"],
    calculator: {
      eyebrow: "Fă calculul",
      title: "Cât costă să faci totul manual",
      subtitle: "Gândește-te la o sarcină repetitivă: copiat comenzi, confirmat programări, mutat date dintr-un loc în altul.",
      people: "Persoane care o fac",
      hours: "Ore pe săptămână, de persoană",
      cost: "Cost pe oră pentru firmă",
      today: "Cât vă costă azi pe an",
      hoursYear: "ore de muncă",
      half: "Dacă automatizați doar jumătate, eliberați {hours} ore pe an, circa {money}.",
      note: `Estimare cu ${WORK_WEEKS} de săptămâni de lucru pe an. Cât se poate automatiza vedem la auditul gratuit.`,
      cta: "Vreau să analizăm această sarcină",
      prefill: "Bună, Andrei. Avem o sarcină repetitivă făcută de {people} persoană/persoane, circa {hours} h/săptămână fiecare. Aș vrea să știu dacă se poate automatiza. Sarcina este: ",
    },
    faqs: {
      web: [
        { question: "Cât costă și ce poate crește prețul?", answer: `O pagină de prezentare costă ${p("landing", "ro")}, iar un site cu mai multe secțiuni ${p("multiSectionWebsite", "ro")}, fără TVA. Prețul crește cu numărul de pagini și cu funcții precum rezervări sau calculatoare. Primești prețul final în scris înainte de a începe.` },
        { question: "Cât durează?", answer: "O pagină de prezentare durează de obicei câteva zile sau săptămâni. Termenul tău apare în scris în ofertă." },
        { question: "Ce ai nevoie de la mine ca să începem?", answer: "Să știu ce oferi, cui și cum preferi să fii contactat. Dacă ai logo, fotografii sau texte, le folosesc; dacă nu, găsim soluția în ofertă." },
        { question: "Și după publicare?", answer: `Poți alege mentenanță ${p("webMaintenance", "ro")} sau modificări punctuale la ${p("hourlyChanges", "ro")}. Tu decizi.` },
      ],
      automatizacion: [
        { question: "Cât costă o automatizare?", answer: `Fiecare automatizare costă ${p("automation", "ro")}, fără TVA. Depinde de câte instrumente trebuie conectate și de pașii procesului. Primești un preț fix înainte de a începe.` },
        { question: "Trebuie să schimbăm instrumentele?", answer: "De obicei nu. Le conectez pe cele pe care le folosiți deja: formulare, email, foi de calcul sau WhatsApp." },
        { question: "Este obligatoriu AI?", answer: "Doar dacă economisește timp cu adevărat. Multe sarcini se rezolvă conectând bine instrumentele, fără AI." },
        { question: "Cine o întreține dacă se schimbă ceva?", answer: `Poți alege suport ${p("automationSupport", "ro")} pentru ajustări și îmbunătățiri.` },
      ],
      software: [
        { question: "Cât costă un instrument la comandă?", answer: `Software-ul la comandă costă ${p("customSoftware", "ro")}, fără TVA. Depinde de rolurile utilizatorilor, ecrane și rapoarte. Proiectele mari se împart în etape cu preț fix.` },
        { question: "De unde începem?", answer: "De la felul în care lucrați: cine trebuie să vadă ce și unde se pierde timpul. De aici rezultă o ofertă cu scop, preț și termene." },
        { question: "Ai mai făcut ceva asemănător?", answer: "Da. Am dezvoltat sistemul de ture, pontaje și concedii pe care o firmă îl folosește zilnic, cu aproape 200 de persoane în circa 18 centre." },
        { question: "Ce se întâmplă după lansare?", answer: `Poți alege suport ${p("softwareSupport", "ro")}: corecții, funcții noi și ajutor pentru echipă.` },
      ],
      mantenimiento: [
        { question: "Ce include mentenanța?", answer: "Actualizări, copii de siguranță, modificări mici și suport." },
        { question: "Există o variantă fără abonament?", answer: `Da. Modificările punctuale costă ${p("hourlyChanges", "ro")} și plătești doar timpul necesar.` },
        { question: "Acoperă și automatizările și software-ul?", answer: `Da. Suportul pentru automatizări costă ${p("automationSupport", "ro")}, iar pentru software ${p("softwareSupport", "ro")}.` },
      ],
    },
  },
};
