"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/caseStudies";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

/** Prueba real junto a la llamada a la acción: miniatura del sistema y enlace al caso. */
export function CaseLink({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const { locale, t } = useLanguage();
  const study = caseStudies[0];

  return (
    <Link
      href={`/${locale}/proyectos/${study.slug}`}
      style={style}
      className={cn("group flex max-w-lg items-center gap-4 border-t border-line pt-5", className)}
    >
      <Image
        src={study.coverImage}
        alt=""
        width={192}
        height={135}
        sizes="96px"
        className="h-14 w-20 shrink-0 rounded-lg border border-line object-cover object-top"
      />
      <span className="text-sm leading-snug text-ink-soft">
        {t.hero.cardLabel}{" "}
        <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap text-wine underline-offset-4 group-hover:underline">
          {t.hero.cardCta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
