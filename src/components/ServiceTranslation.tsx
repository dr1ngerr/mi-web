import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Contact } from "./Contact";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { dictionaries, type ServiceKey } from "@/lib/i18n/dictionaries";

export function ServiceTranslation({ locale, title, intro, service }: {
  locale: "en" | "ro"; title: string; intro: string; service: ServiceKey;
}) {
  const t = dictionaries[locale];
  const copy = t.services.items[service];
  return <><Navbar /><main><section className="mx-auto max-w-3xl px-6 pb-16 pt-32">
    <Link href={"/" + locale} className="text-wine">← {t.nav.home}</Link>
    <h1 className="mt-6 font-display text-5xl">{title}</h1>
    <p className="mt-6 text-lg">{intro}</p>
    <p className="mt-4">{copy.description}</p>
    <ul className="my-8 list-disc space-y-3 pl-5">{copy.bullets.map(point => <li key={point}>{point}</li>)}</ul>
    <a className="font-semibold text-wine underline" href="#contacto">{t.hero.primaryCta}</a>
  </section><Contact /></main><Footer /><WhatsAppFloat /></>;
}
