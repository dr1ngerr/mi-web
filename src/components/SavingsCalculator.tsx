"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { servicePageCopy, WORK_WEEKS } from "@/content/servicePages";
import { prefillContact } from "@/lib/contactPrefill";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const numberTags = { es: "es-ES", en: "en-IE", ro: "ro-RO" };

/** Calcula lo que cuesta una tarea manual y lleva los datos al formulario. */
export function SavingsCalculator() {
  const { locale } = useLanguage();
  const copy = servicePageCopy[locale].calculator;
  const [people, setPeople] = useState(2);
  const [hours, setHours] = useState(4);
  const [cost, setCost] = useState(20);

  const format = (value: number) =>
    new Intl.NumberFormat(numberTags[locale], { maximumFractionDigits: 0, useGrouping: "always" }).format(value);
  const money = (value: number) => (locale === "en" ? `€${format(value)}` : `${format(value)}\u00a0€`);
  const yearly = people * hours * WORK_WEEKS;

  const sliders = [
    { id: "calc-people", label: copy.people, value: people, set: setPeople, min: 1, max: 20, text: format(people) },
    { id: "calc-hours", label: copy.hours, value: hours, set: setHours, min: 1, max: 20, text: `${format(hours)} h` },
    { id: "calc-cost", label: copy.cost, value: cost, set: setCost, min: 10, max: 50, text: money(cost) },
  ];

  return (
    <section className="bg-paper-deep py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />
          <div className="mt-8 space-y-6">
            {sliders.map((slider) => (
              <div key={slider.id}>
                <label htmlFor={slider.id} className="flex items-baseline justify-between gap-4 text-sm font-semibold text-ink">
                  {slider.label}
                  <span className="font-display text-xl font-medium whitespace-nowrap tabular-nums">{slider.text}</span>
                </label>
                <input
                  id={slider.id}
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  value={slider.value}
                  aria-valuetext={slider.text}
                  onChange={(event) => slider.set(Number(event.target.value))}
                  className="mt-1 h-9 w-full cursor-pointer accent-wine"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-3xl bg-ink p-7 text-paper sm:p-10">
          <p className="text-sm text-paper/75">{copy.today}</p>
          <p className="mt-2 font-display text-[clamp(3rem,8vw,4.75rem)] leading-none font-medium tracking-tight tabular-nums">
            {money(yearly * cost)}
          </p>
          <p className="mt-3 text-sm text-paper/75">
            {format(yearly)} {copy.hoursYear}
          </p>
          <p className="mt-6 border-t border-paper/15 pt-6 text-lg leading-snug">
            {copy.half.replace("{hours}", format(yearly / 2)).replace("{money}", money((yearly / 2) * cost))}
          </p>
          <button
            type="button"
            onClick={() =>
              prefillContact({
                need: "automatizacion",
                message: copy.prefill.replace("{people}", format(people)).replace("{hours}", format(hours)),
              })
            }
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-wine px-6 text-base font-semibold text-white transition-colors hover:bg-wine-dark"
          >
            {copy.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </button>
          <p className="mt-5 text-xs leading-relaxed text-paper/65">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}
