"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";

export function WhatsAppFloat() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  // No aparece en la primera pantalla (ya hay un botón de WhatsApp) ni sobre el formulario
  useEffect(() => {
    let overForm = false;
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.75 && !overForm);
    const observer = new IntersectionObserver(([entry]) => {
      overForm = entry.isIntersecting;
      update();
    });
    const watchForm = () => {
      const section = document.getElementById("contacto");
      if (section) observer.observe(section);
      return Boolean(section);
    };
    // El formulario de la portada se carga en diferido
    const mutations = new MutationObserver(() => {
      if (watchForm()) mutations.disconnect();
    });
    if (!watchForm()) mutations.observe(document.body, { childList: true, subtree: true });

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <a
      href={whatsappUrl}
      onClick={() => trackEvent("whatsapp_click", { placement: "floating_button" })}
      className={`whatsapp-float fixed right-3 bottom-[calc(3.5rem_+_max(0.75rem,env(safe-area-inset-bottom)))] z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/25 transition-[opacity,translate,visibility] duration-300 md:hidden ${visible ? "" : "invisible translate-y-4 opacity-0"}`}
      aria-label={t.whatsappFloat}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {t.whatsappFloat}
    </a>
  );
}
