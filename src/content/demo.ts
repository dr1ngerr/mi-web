import type { Locale } from "@/lib/i18n/config";

export const demo = {
  es: {
    open: "Ver demo completa", title: "De una consulta a un trabajo organizado",
    intro: "Un ejemplo de cómo pueden trabajar juntas tus herramientas.",
    stages: [
      ["Página web", "Una persona solicita información", "El cliente envía una consulta desde la página de tu negocio."],
      ["Automatización", "La solicitud se procesa", "Se registra la consulta y se prepara una confirmación para el cliente."],
      ["Software de gestión", "Tu equipo tiene la información", "La solicitud aparece en un panel para revisarla y hacer seguimiento."],
    ],
    request: "Nueva solicitud", confirmation: "Confirmación preparada", dashboard: "Pendiente de revisión",
    next: "Siguiente paso", previous: "Paso anterior", close: "Cerrar", example: "Demostración con datos de ejemplo",
  },
  en: {
    open: "View full demo", title: "From an enquiry to an organised workflow",
    intro: "An example of how your tools can work together.",
    stages: [
      ["Website", "A customer gets in touch", "The customer sends an enquiry from your business website."],
      ["Automation", "The request is processed", "The enquiry is recorded and a confirmation is prepared."],
      ["Business software", "Your team has the details", "The enquiry appears in a dashboard for review and follow-up."],
    ],
    request: "New enquiry", confirmation: "Confirmation prepared", dashboard: "Awaiting review",
    next: "Next step", previous: "Previous step", close: "Close", example: "Demonstration with example data",
  },
  ro: {
    open: "Vezi demonstrația", title: "De la o cerere la o activitate organizată",
    intro: "Un exemplu despre cum pot lucra împreună instrumentele tale.",
    stages: [
      ["Site web", "Un client cere informații", "Clientul trimite o cerere de pe site-ul afacerii tale."],
      ["Automatizare", "Cererea este procesată", "Cererea este înregistrată și se pregătește o confirmare."],
      ["Software de gestiune", "Echipa are informațiile", "Cererea apare într-un panou pentru verificare și urmărire."],
    ],
    request: "Cerere nouă", confirmation: "Confirmare pregătită", dashboard: "În așteptarea verificării",
    next: "Pasul următor", previous: "Pasul anterior", close: "Închide", example: "Demonstrație cu date fictive",
  },
} satisfies Record<Locale, unknown>;
