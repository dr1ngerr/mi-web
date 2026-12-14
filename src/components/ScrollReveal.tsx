"use client";

import { useEffect } from "react";

/**
 * Aparición suave de los bloques al bajar por la página.
 * Solo actúa con JavaScript y si el usuario no pidió reducir el movimiento,
 * así que sin él todo el contenido se ve igual.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-revealed");
          observer.unobserve(el);
          // Al terminar, se limpia para no interferir con los efectos de hover
          const wait = 500 + (parseInt(el.style.transitionDelay) || 0);
          window.setTimeout(() => {
            el.classList.remove("reveal", "is-revealed");
            el.style.transitionDelay = "";
            el.dataset.revealed = "";
          }, wait);
        });
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0 },
    );

    // Elementos vigilados por esta instancia (en desarrollo React monta el efecto dos veces)
    const prepared = new Set<Element>();

    const prepare = (el: Element, delay = 0) => {
      if (el.hasAttribute("data-revealed") || prepared.has(el)) return;
      prepared.add(el);
      el.classList.add("reveal");
      if (delay) (el as HTMLElement).style.transitionDelay = `${delay}ms`;
      observer.observe(el);
    };

    const scan = () => {
      // Todas las secciones menos la portada, que ya tiene su propia animación
      document.querySelectorAll("main > section:not(:first-child)").forEach((section) => {
        const container = section.firstElementChild;
        if (!container) return;
        Array.from(container.children).forEach((block) => {
          // Las listas de tarjetas aparecen una detrás de otra
          if (block.matches("ul.grid, ol.grid")) {
            Array.from(block.children).forEach((card, i) => prepare(card, Math.min(i, 3) * 50));
          } else {
            prepare(block);
          }
        });
      });
    };

    scan();
    // Las secciones se cargan en diferido: volvemos a mirar cuando aparecen
    const mutations = new MutationObserver(scan);
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      // Si se desmonta, nada se queda oculto
      prepared.forEach((el) => {
        if (!el.classList.contains("is-revealed")) el.classList.remove("reveal");
      });
    };
  }, []);

  return null;
}
