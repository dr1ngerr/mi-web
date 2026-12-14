"use client";

import Image from "next/image";
import { caseStudies } from "@/lib/caseStudies";
import { isProjectSlug, projectDictionaries } from "@/lib/i18n/projects";
import { useLanguage } from "./LanguageProvider";

export function Portfolio() {
  const { locale, t } = useLanguage();
  const projects = projectDictionaries[locale];

  return (
    <section id="caso" className="bg-ink py-16 text-paper sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
        {caseStudies.map((study) => {
          if (!isProjectSlug(study.slug)) return null;
          const copy = projects[study.slug];

          return (
            <article
              key={study.slug}
              className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14"
            >
              <div>
                <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-blush uppercase">
                  <span aria-hidden className="h-px w-6 bg-blush" />
                  {t.work.eyebrow}
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
                  {t.work.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-paper/75">{t.work.subtitle}</p>

                <dl className="mt-8 grid grid-cols-3 border-y border-paper/15">
                  {copy.stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={index > 0 ? "border-l border-paper/15 py-4 pl-4" : "py-4 pr-4"}
                    >
                      <dd className="font-display text-3xl font-medium tracking-tight text-paper">
                        {stat.value}
                      </dd>
                      <dt className="mt-1 text-xs leading-snug text-paper/65">{stat.label}</dt>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-paper/15 p-4">
                    <p className="text-xs font-bold tracking-[0.18em] text-paper/50 uppercase">
                      {t.work.beforeLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper/80">{t.work.before}</p>
                  </div>
                  <div className="rounded-xl bg-wine p-4">
                    <p className="text-xs font-bold tracking-[0.18em] text-blush uppercase">
                      {t.work.afterLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white">{t.work.after}</p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-paper/15 bg-card shadow-2xl">
                <Image
                  src={study.coverImage}
                  alt={copy.imageAlt}
                  width={1024}
                  height={721}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  loading="lazy"
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
