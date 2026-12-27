"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getWhatsAppUrl, type CaseStudy } from "@/lib/content";
import { isProjectSlug, projectDictionaries } from "@/lib/i18n/projects";
import { Button } from "./Button";
import { CaseStudyGallery } from "./CaseStudyGallery";
import { useLanguage } from "./LanguageProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10 md:py-10">
      <h2 className="font-display text-2xl leading-tight font-medium tracking-tight text-ink">{title}</h2>
      <div className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1.5 h-4 w-4 shrink-0 text-wine" strokeWidth={2.5} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyContent({
  study,
  availableScreenshotSrcs,
}: {
  study: CaseStudy;
  availableScreenshotSrcs: string[];
}) {
  const { locale, t } = useLanguage();
  const copy = isProjectSlug(study.slug)
    ? projectDictionaries[locale][study.slug]
    : null;

  if (!copy) {
    return null;
  }

  const screenshots = availableScreenshotSrcs.flatMap((src) => {
    if (src === study.coverImage) return [];
    const index = study.screenshots.findIndex((shot) => shot.src === src);
    if (index < 0 || !copy.screenshots[index]) return [];
    return [{ src, ...copy.screenshots[index] }];
  });

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <p className="text-sm">
        <Link href={`/${locale}`} className="font-medium text-wine hover:underline">
          {t.caseStudy.backToHome}
        </Link>
        <span className="mx-2 text-ink-mute" aria-hidden>
          /
        </span>
        <Link href={`/${locale}/proyectos`} className="font-medium text-wine hover:underline">
          {t.caseStudy.backToProjects.replace(/^←\s*/, "")}
        </Link>
      </p>

      <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.03] font-medium tracking-tight text-ink">
        {copy.headline}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{copy.teaser}</p>
      <p className="mt-3 text-sm font-medium text-ink-mute">{copy.client}</p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-card shadow-[0_40px_80px_-50px_rgb(23_20_15/0.5)]">
        <Image
          src={study.coverImage}
          alt={copy.coverImageAlt}
          width={1024}
          height={721}
          sizes="(max-width: 1024px) 100vw, 960px"
          className="h-auto w-full"
          preload
        />
      </div>

      <dl className="my-10 grid grid-cols-3 sm:my-14">
        {copy.stats.map((stat, index) => (
          <div key={stat.label} className={index > 0 ? "border-l border-line pl-4 sm:pl-8" : "pr-4"}>
            <dd className="font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">{stat.value}</dd>
            <dt className="mt-1.5 text-xs leading-snug text-ink-mute sm:text-sm">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <Section title={t.caseStudy.context}>
        <p>{copy.context}</p>
      </Section>
      <Section title={t.caseStudy.problem}>
        <p>{copy.problem}</p>
      </Section>
      <Section title={t.caseStudy.solution}>
        <p>{copy.solution}</p>
      </Section>
      {copy.architecture.length > 0 && (
        <Section title={t.caseStudy.architecture}>
          <BulletList items={copy.architecture} />
        </Section>
      )}
      {screenshots.length > 0 && (
        <Section title={t.caseStudy.screenshots}>
          <CaseStudyGallery screenshots={screenshots} screenshotLabel={t.caseStudy.screenshotLabel} />
        </Section>
      )}
      <Section title={t.caseStudy.result}>
        <p>{copy.result}</p>
      </Section>
      <Section title={t.caseStudy.learnings}>
        <BulletList items={copy.learnings} />
      </Section>

      <div className="border-t border-line pt-10">
        <p className="max-w-2xl font-display text-2xl leading-snug font-medium text-ink sm:text-3xl">{copy.cta}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href="#contacto" className="min-h-12 px-7 text-base">
            {t.hero.primaryCta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
          <Button href={getWhatsAppUrl(t.whatsappMessage)} variant="secondary" external className="min-h-12 px-6 text-base">
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            {t.contact.whatsapp}
          </Button>
        </div>
      </div>
    </article>
  );
}
