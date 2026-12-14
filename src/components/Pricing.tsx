"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { prefillContact } from "@/lib/contactPrefill";
import type { NeedKey } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

// Servicios sueltos del catálogo que se muestran como etiquetas bajo las tarjetas
// (auditoría, mejoras, rediseño, SEO local, mantenimiento, soporte y cambios sueltos)
const EXTRA_INDEXES = [0, 3, 4, 5, 8, 9, 10];

export function Pricing() {
  const { t } = useLanguage();
  const extras = EXTRA_INDEXES.map((i) => t.pricing.catalog[i]).filter(Boolean);

  function askFor(planName: string, need: NeedKey) {
    // Rellena el formulario y baja hasta él
    prefillContact({ need, message: t.pricing.planPrefill.replace("{plan}", planName) });
  }

  return (
    <section id="precios" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.pricing.eyebrow}
            title={t.pricing.title}
            subtitle={t.pricing.subtitle}
          />
          <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-wine/20 bg-wine-soft px-3.5 py-1.5 text-xs font-semibold text-wine lg:self-end">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {t.pricing.launchTitle} · {t.pricing.vatNote}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {t.pricing.plans.map((plan, index) => {
            const featured = index === 0;
            return (
              <li
                key={plan.name}
                className={cn(
                  "flex flex-col rounded-3xl p-6 transition-shadow duration-300 sm:p-7",
                  featured
                    ? "bg-ink text-paper shadow-[0_30px_60px_-35px_rgb(23_20_15/0.7)]"
                    : "border border-line bg-card text-ink hover:shadow-[0_24px_48px_-32px_rgb(23_20_15/0.35)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold">{plan.name}</h3>
                  {plan.badge && (
                    <span className="rounded-full bg-wine px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white uppercase">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="mt-5 font-display text-4xl font-medium tracking-tight">{plan.price}</p>
                <p className={cn("mt-1 text-xs", featured ? "text-paper/60" : "text-ink-mute")}>
                  {plan.priceNote}
                </p>

                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed",
                    featured ? "text-paper/80" : "text-ink-soft",
                  )}
                >
                  {plan.description}
                </p>

                <ul
                  className={cn(
                    "mt-5 mb-7 space-y-2.5 border-t pt-5",
                    featured ? "border-paper/15" : "border-line",
                  )}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm">
                      <Check
                        className={cn("mt-0.5 h-4 w-4 shrink-0", featured ? "text-blush" : "text-wine")}
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => askFor(plan.name, plan.need)}
                  className={cn(
                    "group mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-200",
                    featured
                      ? "bg-wine text-white hover:bg-wine-dark"
                      : "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper",
                  )}
                >
                  {t.pricing.planCta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 grid gap-6 rounded-3xl border border-line bg-paper-deep p-6 sm:p-7 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-ink-mute uppercase">
              {t.pricing.alwaysTitle}
            </h3>
            <ul className="mt-4 space-y-2">
              {t.pricing.always.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-wine" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-ink-mute uppercase">
              {t.pricing.extrasTitle}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {extras.map((item) => (
                <li
                  key={item.name}
                  title={item.description}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-ink"
                >
                  {item.name}
                  <span className="font-semibold text-wine">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
