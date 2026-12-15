"use client";

import { Check } from "lucide-react";
import type { ServiceKey } from "@/lib/i18n/dictionaries";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

// Cada tarjeta se explica sola: sin enlaces a páginas aparte
const serviceOrder: ServiceKey[] = ["web", "automatizacion", "software"];

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="servicios" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <ol className="mt-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0">
          {serviceOrder.map((key, index) => {
            const item = t.services.items[key];

            return (
              <li key={key} className="flex h-full flex-col rounded-3xl border border-line bg-card p-6 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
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
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
