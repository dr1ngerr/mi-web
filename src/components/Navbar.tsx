"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const { locale, t } = useLanguage();

  const navLinks = [
    { label: t.nav.services, id: "servicios" },
    { label: t.nav.work, id: "trabajos" },
    { label: t.nav.pricing, id: "precios" },
    { label: t.nav.about, id: "sobre-mi" },
    { label: t.nav.faq, id: "faq" },
    { label: t.nav.contact, id: "contacto" },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const next = window.scrollY > 12;
        setScrolled((current) => (current === next ? current : next));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Marca en el menú el apartado que se está viendo
  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    if (path !== "/es" && path !== "/" && path !== "/en" && path !== "/ro") return;

    const ids = ["servicios", "trabajos", "caso", "precios", "sobre-mi", "faq", "contacto"];
    const visible = new Map<string, boolean>();
    let observer: IntersectionObserver | undefined;

    const start = () => {
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      if (sections.length < ids.length) return false;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
          const current = ids.find((id) => visible.get(id)) ?? "";
          // Las webs de ejemplo y el caso real comparten apartado en el menú
          const next = current === "caso" ? "trabajos" : current;
          setActiveId((previous) => (previous === next ? previous : next));
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      sections.forEach((section) => observer?.observe(section));
      return true;
    };

    if (start()) return () => observer?.disconnect();

    const main = document.querySelector("main");
    if (!main) return;
    const mutations = new MutationObserver(() => {
      if (start()) mutations.disconnect();
    });
    mutations.observe(main, { childList: true });
    return () => {
      mutations.disconnect();
      observer?.disconnect();
    };
  }, []);

  const whatsappUrl = getWhatsAppUrl(t.whatsappMessage);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-line/80 bg-paper/85 shadow-[0_10px_30px_-24px_rgb(23_20_15/0.45)] backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="group flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink font-display text-sm font-semibold tracking-tight text-paper transition-colors duration-200 group-hover:bg-wine"
          >
            AB
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[0.95rem] font-semibold tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="hidden truncate text-[0.7rem] font-medium tracking-wide text-ink-mute sm:block">
              {t.nav.tagline}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {navLinks.map((link) => {
            const active = activeId === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={`/${locale}#${link.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center rounded-full px-3 text-sm font-medium xl:px-4 transition-colors duration-200",
                    "after:absolute after:inset-x-3 after:bottom-1.5 xl:after:inset-x-4 after:h-0.5 after:origin-left after:rounded-full after:bg-wine after:transition-transform after:duration-300 after:ease-out",
                    active
                      ? "text-ink after:scale-x-100"
                      : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <span aria-hidden className="hidden h-6 w-px bg-line md:block" />
          <a
            href={whatsappUrl}
            onClick={() => trackEvent("whatsapp_click", { placement: "navigation" })}
            className="group hidden h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-paper shadow-sm transition-all duration-200 hover:-translate-y-px hover:bg-[#25D366] hover:text-white hover:shadow-[0_10px_20px_-10px_rgb(37_211_102/0.7)] md:inline-flex"
          >
            <WhatsAppIcon className="h-[1.1rem] w-[1.1rem] text-[#25D366] transition-colors duration-200 group-hover:text-white" />
            WhatsApp
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-4 pt-2 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-line">
                <Link
                  href={`/${locale}#${link.id}`}
                  className="flex min-h-14 items-center font-display text-2xl text-ink transition-colors hover:text-wine"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-3 sm:hidden">
            <span className="text-sm font-semibold text-ink-soft">{t.nav.language}</span>
            <LanguageSwitcher />
          </div>
          <a
            href={whatsappUrl}
            onClick={() => {
              trackEvent("whatsapp_click", { placement: "mobile_menu" });
              setOpen(false);
            }}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-semibold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
