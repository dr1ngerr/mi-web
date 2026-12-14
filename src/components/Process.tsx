"use client";

import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

export function Process() {
  const { t } = useLanguage();

  return (
    <section id="proceso" className="bg-paper-deep py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="relative border-t-2 border-ink pt-5">
              <span className="font-display text-4xl leading-none font-light text-wine">
                {index + 1}
              </span>
              <h3 className="mt-3 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
