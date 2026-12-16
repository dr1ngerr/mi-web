import type { Locale } from "@/lib/i18n/config";

export const heroFlow = {
  es: [
    ["Página web", "Un cliente pide presupuesto"],
    ["Automatización", "Las tareas se hacen automáticamente"],
    ["Software de gestión", "Tu equipo ve la solicitud en su panel"],
  ],
  en: [
    ["Website", "A customer requests a quote"],
    ["Automation", "Routine tasks happen automatically"],
    ["Business software", "Your team sees the request in its dashboard"],
  ],
  ro: [
    ["Site web", "Un client cere o ofertă"],
    ["Automatizare", "Sarcinile se desfășoară automat"],
    ["Software de gestiune", "Echipa vede cererea în panoul de lucru"],
  ],
} satisfies Record<Locale, unknown>;
