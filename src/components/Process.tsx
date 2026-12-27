"use client";

import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

export function Process({ plain = false }: { plain?: boolean }) {
  const { t } = useLanguage();

  return (
    <section id="proceso" className={cn("py-14 sm:py-20", !plain && "bg-paper-deep")}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.75rem_1fr] border-t-2 border-ink pt-5 sm:block">
              <span className="font-display text-4xl leading-none font-light text-wine">
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink sm:mt-3">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
