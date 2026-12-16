export const siteUrl = "https://www.andreibenedec.com";

export const siteConfig = {
  name: "Andrei Benedec",
  positioning: "Desarrollo web y automatización con IA para empresas",
  tagline: "Para empresas que quieren trabajar mejor",
  email: "contacto@andreibenedec.com",
  whatsapp: "34642407524",
  linkedin: "https://www.linkedin.com/in/andrei-benedec-634859162/",
  github: "https://github.com/dr1ngerr",
  location: "La Rioja",
  locationShort: "La Rioja",
  year: 2026,
  /** Actívalo solo con permiso escrito de cada cliente (ver testimonials en i18n/dictionaries.ts). */
  showTestimonials: false,
};

/**
 * Datos del titular para Aviso legal y Privacidad (LSSI art. 10 y RGPD art. 13).
 * Rellena nif y address: aparecen solos en las páginas legales.
 */
export const legalConfig = {
  holder: siteConfig.name,
  nif: "",
  address: "",
  email: siteConfig.email,
  phone: siteConfig.whatsapp.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, "+$1 $2 $3 $4"),
  updated: "31 de octubre de 2026",
};
