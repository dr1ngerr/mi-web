"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceKey } from "@/lib/i18n/dictionaries";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const serviceOrder: ServiceKey[] = ["web", "automatizacion", "software"];
const serviceSlugs: Record<ServiceKey, string> = {
  web: "desarrollo-web",
  automatizacion: "automatizacion",
  software: "desarrollo-software",
};

export function Services() {
  const { locale, t } = useLanguage();

  return (
    <section id="servicios" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <ol className="mt-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-[repeat(6,auto)] lg:gap-y-0">
          {serviceOrder.map((key, index) => {
            const item = t.services.items[key];

            return (
              <li key={key} className="group relative flex h-full flex-col rounded-3xl transition-shadow duration-300 hover:shadow-[0_24px_48px_-32px_rgb(23_20_15/0.35)] border border-line bg-card p-6 lg:row-span-6 lg:grid lg:grid-rows-subgrid">
                <span className="font-display text-4xl leading-none font-light text-wine/40">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 font-display text-xl leading-snug font-medium text-ink">
                  {item.pain}
                </h3>
                <p className="mt-2 text-xs font-bold tracking-wide text-wine uppercase">
                  {item.offer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.description}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-wine" strokeWidth={2.5} aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* El enlace ocupa toda la tarjeta */}
                <Link
                  href={`/${locale}/${serviceSlugs[key]}`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-wine underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-3xl"
                >
                  {t.services.see}
                  <span className="sr-only">: {item.offer}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
