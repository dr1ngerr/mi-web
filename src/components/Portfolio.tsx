"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { caseStudies } from "@/lib/caseStudies";
import { isProjectSlug, projectDictionaries } from "@/lib/i18n/projects";
import { useLanguage } from "./LanguageProvider";

export function Portfolio({ as = "h2" }: { as?: "h1" | "h2" } = {}) {
  const Heading = as;
  const { locale, t } = useLanguage();
  const projects = projectDictionaries[locale];
  const [zoomed, setZoomed] = useState<{ src: string; alt: string } | null>(null);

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
                <Heading className="mt-4 font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
                  {t.work.title}
                </Heading>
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

                <Link
                  href={`/${locale}/proyectos/${study.slug}`}
                  className="group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-ink transition-colors hover:bg-white"
                >
                  {t.work.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setZoomed({ src: study.coverImage, alt: copy.imageAlt })}
                  aria-label={`${copy.imageAlt} — ${t.work.zoomHint}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-paper/15 bg-card text-left shadow-2xl focus-visible:ring-2 focus-visible:ring-blush focus-visible:outline-none"
                >
                  <Image
                    src={study.coverImage}
                    alt={copy.imageAlt}
                    width={1024}
                    height={721}
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    loading="lazy"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-paper opacity-90 backdrop-blur transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                    {t.work.zoomHint}
                  </span>
                </button>
                <ReviewLine reviews={t.work.reviews} label={t.work.reviewsTitle} />
              </div>
            </article>
          );
        })}
      </div>

      {zoomed && (
        <Lightbox
          src={zoomed.src}
          alt={zoomed.alt}
          closeLabel={t.work.zoomClose}
          onClose={() => setZoomed(null)}
        />
      )}
    </section>
  );
}

/** Imagen a pantalla completa. Se cierra con la X, la tecla Esc o pulsando fuera. */
function Lightbox({
  src,
  alt,
  closeLabel,
  onClose,
}: {
  src: string;
  alt: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-[200] flex items-center justify-center bg-ink/90 p-3 backdrop-blur-sm sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20 sm:top-5 sm:right-5"
      >
        <X className="h-5 w-5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element -- se muestra el archivo original, sin recortes */}
      <img
        src={src}
        alt={alt}
        onClick={(event) => event.stopPropagation()}
        className="max-h-full w-auto max-w-full cursor-default rounded-xl shadow-2xl"
      />
    </div>
  );
}

/** Una línea breve bajo la imagen con lo que hace el sistema; si hay varias, rotan con un fundido. */
function ReviewLine({ reviews, label }: { reviews: string[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (reviews.length < 2 || !line) return;
    let swap: number | undefined;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        window.clearInterval(timer);
        window.clearTimeout(swap);
        timer = undefined;
        swap = undefined;
        setVisible(true);
        return;
      }

      if (timer !== undefined) return;
      timer = window.setInterval(() => {
        setVisible(false);
        swap = window.setTimeout(() => {
          setIndex((i) => (i + 1) % reviews.length);
          setVisible(true);
        }, 400);
      }, 6000);
    });
    observer.observe(line);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, [reviews.length]);

  if (reviews.length === 0) return null;

  return (
    <div ref={lineRef} className="mt-4 flex items-start gap-2.5 px-1">
      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush/70" />
      <div className={cn("transition-opacity duration-400", visible ? "opacity-100" : "opacity-0")}>
        <p className="text-sm leading-snug text-paper/70">
          {reviews[index % reviews.length]}
        </p>
        <p className="mt-1 text-[0.7rem] text-paper/40">{label}</p>
      </div>
    </div>
  );
}
