import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { demosCopy } from "@/content/demos";
import { localizedPath, type Locale } from "@/lib/i18n/config";

/** Franja fija que deja claro que la web es un ejemplo y lleva de vuelta o al contacto. */
export function DemoBar({ locale }: { locale: Locale }) {
  const copy = demosCopy[locale];
  return (
    <div className="sticky top-0 z-[100] bg-ink text-paper">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 text-xs font-medium sm:px-6 sm:text-sm">
        <Link
          href={`${localizedPath("/", locale)}#trabajos`}
          className="inline-flex min-h-11 items-center gap-1.5 text-paper/80 transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {copy.barBack}
        </Link>
        <p className="hidden text-paper/65 sm:block">{copy.barText}</p>
        <p className="text-paper/65 sm:hidden">{copy.tag}</p>
        <Link
          href={localizedPath("/contacto", locale)}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-paper px-3 font-semibold text-ink transition-colors hover:bg-white"
        >
          {copy.want}
          <ArrowRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
