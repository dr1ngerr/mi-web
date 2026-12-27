"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

type FAQProps = {
  title?: string;
  /** null = sin subtítulo */
  subtitle?: string | null;
  items?: { question: string; answer: string }[];
  tinted?: boolean;
};

export function FAQ({ title, subtitle, items, tinted = false }: FAQProps = {}) {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className={cn("py-14 sm:py-20", tinted && "bg-paper-deep")}>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <SectionHeading eyebrow={t.faq.eyebrow} title={title ?? t.faq.title} subtitle={subtitle === null ? undefined : (subtitle ?? t.faq.subtitle)} />

        <div className="divide-y divide-line border-y border-line">
          {(items ?? t.faq.items).map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="font-display text-base font-medium text-ink sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all",
                      isOpen ? "rotate-45 border-wine bg-wine text-white" : "border-line text-ink",
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                {/* La respuesta está siempre en el HTML (Google y asistentes de IA la leen); solo se oculta a la vista */}
                <p
                  id={panelId}
                  hidden={!isOpen}
                  className="pr-12 pb-5 text-sm leading-relaxed text-ink-soft"
                >
                  {item.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
