"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { HeroFlow } from "./HeroFlow";
import { Button } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-6xl lg:min-h-dvh lg:grid-rows-[1fr_auto] items-center gap-6 px-4 pt-[clamp(5rem,11svh,7rem)] pb-10 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-x-10 lg:gap-y-5 lg:px-8 lg:pb-5">
        <div className="flex min-h-[calc(100svh-12rem)] flex-col items-start justify-center lg:min-h-0">
          <h1
            className="animate-rise font-display text-[clamp(2rem,10vw,3.75rem)] leading-[1.03] font-medium tracking-tight text-ink sm:text-6xl lg:text-[clamp(2.875rem,min(5vw,7.5svh),4rem)]"
            style={{ animationDelay: "80ms" }}
          >
            {t.hero.titleA} <em className="font-normal text-wine italic">{t.hero.titleB}</em>
          </h1>

          <p
            className="animate-rise mt-5 max-w-lg text-[0.9375rem] leading-[1.7] text-ink-soft"
            style={{ animationDelay: "160ms" }}
          >
            {t.hero.support}
          </p>

          <div
            className="animate-rise mt-[clamp(1rem,3.5svh,2rem)] flex w-full flex-col gap-3 sm:flex-row sm:items-center"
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
              onClick={() => trackEvent("whatsapp_click", { placement: "hero" })}
              className="min-h-13 px-6 text-base"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              {t.hero.secondaryCta}
            </Button>
          </div>

          <ul
            className="animate-rise mt-[clamp(1rem,3.5svh,2rem)] flex flex-col gap-1.5 sm:gap-y-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6"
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
            href="/proyectos/gestion-personal"
            className="animate-rise group mt-4 sm:mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft transition-colors hover:text-ink"
            style={{ animationDelay: "400ms" }}
          >
            <span className="font-semibold">
              {t.hero.cardValue}
            </span>
            {t.hero.cardLabel}
            <ArrowUpRight className="h-4 w-4 text-wine transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="min-w-0 lg:order-last lg:col-span-2">
          <div className="relative left-1/2 w-screen -translate-x-1/2">
            <Ticker items={t.hero.ticker} />
          </div>
        </div>

        <div className="animate-rise min-w-0" style={{ animationDelay: "200ms" }}>
          <HeroFlow />
        </div>
      </div>
    </section>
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

    const start = () => {
      if (frame) return;
      lastY = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    visibility.observe(track);
    return () => {
      stop();
      visibility.disconnect();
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
