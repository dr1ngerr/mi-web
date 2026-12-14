"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, Star } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { Button } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-24 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:px-8 lg:pt-24 lg:pb-24">
        <div>
          <h1
            className="animate-rise font-display text-[2.6rem] leading-[1.03] font-medium tracking-tight text-ink sm:text-6xl lg:text-[3.6rem]"
            style={{ animationDelay: "80ms" }}
          >
            {t.hero.titleA} <em className="font-normal text-wine italic">{t.hero.titleB}</em>
          </h1>

          <p
            className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-ink-soft"
            style={{ animationDelay: "160ms" }}
          >
            {t.hero.support}
          </p>

          <div
            className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Button href="/#contacto" variant="primary" className="min-h-13 px-7 text-base">
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              href={getWhatsAppUrl(t.whatsappMessage)}
              variant="secondary"
              external
              onClick={() => trackEvent("whatsapp_click")}
              className="min-h-13 px-6 text-base"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              {t.hero.secondaryCta}
            </Button>
          </div>

          <ul
            className="animate-rise mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6"
            style={{ animationDelay: "320ms" }}
          >
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-ink">
                <Check className="h-4 w-4 shrink-0 text-wine" strokeWidth={3} aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/#caso"
            className="animate-rise group mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft transition-colors hover:text-ink"
            style={{ animationDelay: "400ms" }}
          >
            <span className="rounded-full bg-wine-soft px-2 py-0.5 text-xs font-semibold text-wine">
              {t.hero.cardValue}
            </span>
            {t.hero.cardLabel}
            <ArrowUpRight className="h-4 w-4 text-wine transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="animate-rise relative pb-10 lg:pb-0" style={{ animationDelay: "200ms" }}>
          <SampleSite />
          <p className="mt-14 text-center text-xs font-medium text-ink-mute">
            {t.hero.sampleLabel}
          </p>
        </div>
      </div>

      <Ticker items={t.hero.ticker} />
    </section>
  );
}

/** Maqueta de una web de ejemplo (restaurante inventado) en ordenador y móvil. */
function SampleSite() {
  return (
    <div aria-hidden className="relative select-none">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_top_right,var(--color-wine-soft),transparent_70%)] sm:-inset-8" />

      {/* Ordenador */}
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_40px_80px_-40px_rgb(23_20_15/0.5)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-paper-deep px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="ml-3 flex-1 truncate rounded-md bg-card px-2.5 py-0.5 text-[0.6rem] text-ink-mute">
            casa-aurora.es
          </span>
        </div>

        <div className="flex items-center justify-between px-5 py-3">
          <span className="font-display text-sm font-semibold text-ink">Casa Aurora</span>
          <span className="hidden gap-4 text-[0.6rem] text-ink-mute sm:flex">
            <span>Carta</span>
            <span>Menú del día</span>
            <span>Dónde estamos</span>
          </span>
          <span className="rounded-full bg-ink px-2.5 py-1 text-[0.6rem] font-semibold text-paper">
            Reservar
          </span>
        </div>

        <div className="grid grid-cols-[1.1fr_1fr] gap-4 px-5 pb-5">
          <div className="flex flex-col justify-center">
            <p className="text-[0.55rem] font-bold tracking-[0.16em] text-wine uppercase">
              Cocina riojana
            </p>
            <p className="mt-1.5 font-display text-xl leading-tight font-medium text-ink sm:text-2xl">
              Producto de la huerta, cocinado sin prisas
            </p>
            <div className="mt-3 flex gap-1.5">
              <span className="rounded-full bg-wine px-2.5 py-1 text-[0.6rem] font-semibold text-white">
                Reservar mesa
              </span>
              <span className="rounded-full border border-line px-2.5 py-1 text-[0.6rem] font-semibold text-ink">
                Ver carta
              </span>
            </div>
            <div className="mt-3 flex items-center gap-1 text-[0.6rem] text-ink-mute">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-ink">4,8</span> · 126 reseñas en Google
            </div>
          </div>
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-xl bg-[linear-gradient(150deg,#efc9a0,#c0644a_50%,#7a1f2b)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.35),transparent_45%)]" />
            <span className="absolute top-3 left-3 rounded-full bg-card/90 px-2 py-0.5 text-[0.55rem] font-semibold text-ink">
              Menú del día · 14 €
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-line text-[0.6rem]">
          <span className="flex items-center gap-1.5 px-4 py-2.5 text-ink-soft">
            <Clock className="h-3 w-3 text-wine" /> Abierto hoy
          </span>
          <span className="flex items-center gap-1.5 border-x border-line px-4 py-2.5 text-ink-soft">
            <MapPin className="h-3 w-3 text-wine" /> Cómo llegar
          </span>
          <span className="flex items-center gap-1.5 px-4 py-2.5 text-ink-soft">
            <WhatsAppIcon className="h-3 w-3 text-[#25D366]" /> WhatsApp
          </span>
        </div>
      </div>

      {/* Móvil */}
      <div className="absolute -right-2 -bottom-10 w-[23%] min-w-24 rounded-[1.4rem] border-[5px] border-ink bg-card shadow-[0_30px_50px_-20px_rgb(23_20_15/0.6)] sm:-right-6">
        <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-ink/80" />
        <div className="px-2 pt-2 pb-2.5">
          <p className="font-display text-[0.55rem] font-semibold text-ink">Casa Aurora</p>
          <div className="mt-1.5 aspect-[4/3] rounded-md bg-[linear-gradient(150deg,#efc9a0,#c0644a_50%,#7a1f2b)]" />
          <p className="mt-1.5 font-display text-[0.55rem] leading-tight text-ink">
            Producto de la huerta, cocinado sin prisas
          </p>
          <span className="mt-1.5 block rounded-full bg-wine py-1 text-center text-[0.45rem] font-semibold text-white">
            Reservar mesa
          </span>
          <span className="mt-1 flex items-center justify-center gap-1 rounded-full bg-[#25D366] py-1 text-[0.45rem] font-semibold text-white">
            <WhatsAppIcon className="h-2 w-2" /> WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
}
function Ticker({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  const trackRef = useRef<HTMLUListElement>(null);

  // Se mueve sola despacio; al hacer scroll acelera y sigue el sentido del scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const baseSpeed = 0.45; // px por fotograma
    let x = 0;
    let direction = 1;
    let boost = 0;
    let velocity = baseSpeed;
    let lastY = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      const delta = window.scrollY - lastY;
      lastY = window.scrollY;
      if (delta !== 0) direction = delta > 0 ? 1 : -1;
      boost = Math.min(boost + Math.abs(delta) * 0.01, 0.6);
    };

    const tick = () => {
      const half = track.scrollWidth / 2;
      // La velocidad se acerca poco a poco al objetivo: sin tirones ni giros bruscos
      const target = (baseSpeed + boost) * direction;
      velocity += (target - velocity) * 0.04;
      x -= velocity;
      boost *= 0.97; // el acelerón se va frenando suavemente
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = `translate3d(${x}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative border-y border-line bg-paper-deep/70">
      <p className="sr-only">{items.join(", ")}</p>
      {/* Bordes difuminados para que las frases entren y salgan suavemente */}
      <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:py-5">
        <ul ref={trackRef} aria-hidden className="flex w-max items-center will-change-transform">
          {loop.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-center gap-8 pr-8 text-sm font-medium tracking-wide whitespace-nowrap text-ink-soft sm:gap-10 sm:pr-10 sm:text-[0.95rem]"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-wine/70" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}