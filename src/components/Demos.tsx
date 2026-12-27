"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SLUGS, demos, demosCopy } from "@/content/demos";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

/** Webs de ejemplo navegables. Son negocios ficticios y se dice siempre. */
export function Demos() {
  const { locale } = useLanguage();
  const copy = demosCopy[locale];

  return (
    <section id="trabajos" className="bg-paper-deep py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {DEMO_SLUGS.map((slug, index) => {
            const demo = demos[slug];
            const wide = index === 0;
            return (
              <li key={slug} className={wide ? "md:col-span-2" : undefined}>
                <Link href={`/${locale}/demos/${slug}`} className="group block">
                  <div className={`relative overflow-hidden rounded-2xl border border-line bg-card ${wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"}`}>
                    <Image
                      src={demo.image}
                      alt=""
                      fill
                      sizes={wide ? "(max-width: 1152px) 100vw, 1088px" : "(max-width: 768px) 100vw, 532px"}
                      className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute right-[5%] bottom-0 aspect-[390/760] h-[74%] translate-y-[8%] overflow-hidden rounded-t-[1.1rem] border-4 border-b-0 border-ink bg-ink shadow-[0_24px_50px_-18px_rgb(23_20_15/0.7)] transition-transform duration-500 ease-out group-hover:translate-y-[3%]">
                      <Image src={demo.imageMobile} alt="" fill sizes="200px" className="rounded-t-[0.85rem] object-cover object-top" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-medium text-ink">{copy.items[slug].sector}</h3>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-soft">{copy.items[slug].goal}</p>
                      <p className="mt-1.5 text-xs text-ink-mute">{demo.name}, {copy.tag.toLowerCase()}</p>
                    </div>
                    <span className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-wine underline-offset-4 group-hover:underline">
                      {copy.open}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
