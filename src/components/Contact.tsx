"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleCheck, CircleQuestionMark, Globe, LayoutDashboard, Lock, Mail, Workflow } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { CONTACT_PREFILL_EVENT, type ContactPrefill } from "@/lib/contactPrefill";
import type { NeedKey } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { AmbientVideo } from "./AmbientVideo";
import { useLanguage } from "./LanguageProvider";

type Status = "idle" | "loading" | "success" | "error";

const needOptions: { key: NeedKey; Icon: typeof Globe }[] = [
  { key: "web", Icon: Globe },
  { key: "automatizacion", Icon: Workflow },
  { key: "software", Icon: LayoutDashboard },
  { key: "unsure", Icon: CircleQuestionMark },
];

const emptyForm = { need: "" as NeedKey | "", name: "", email: "", site: "", message: "", website: "" };

const inputClasses =
  "mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper/60 px-3.5 py-2.5 text-[0.95rem] text-ink transition-colors duration-200 placeholder:text-ink-mute/80 hover:border-ink/25 focus:border-wine focus:bg-card focus:outline-none focus:ring-4 focus:ring-wine/10";

const labelClasses = "block text-[0.8rem] font-semibold text-ink";

export function Contact({ as = "h2", defaultNeed = "" }: { as?: "h1" | "h2"; defaultNeed?: NeedKey | "" } = {}) {
  const Heading = as;
  const { locale, t } = useLanguage();
  const [form, setForm] = useState({ ...emptyForm, need: defaultNeed });
  const [status, setStatus] = useState<Status>("idle");
  const lastPrefill = useRef("");
  const submitting = useRef(false);
  const formStarted = useRef(false);
  const contactSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = contactSection.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    let tracked = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !tracked) {
          tracked = trackEvent("contact_view", { form_location: "contact_section" });
          if (tracked) observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function trackFormStart() {
    if (formStarted.current) return;
    formStarted.current = trackEvent("contact_form_start", { form_location: "contact_section" });
  }

  // Precios u otras secciones pueden dejar elegida la necesidad y un mensaje inicial.
  useEffect(() => {
    function onPrefill(event: Event) {
      const { need, message } = (event as CustomEvent<ContactPrefill>).detail;
      setForm((current) => ({
        ...current,
        need,
        // Solo pisamos el mensaje si está vacío o si lo escribimos nosotros antes
        message:
          !current.message.trim() || current.message === lastPrefill.current
            ? message
            : current.message,
      }));
      lastPrefill.current = message;
      setStatus("idle");
    }

    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          need: form.need ? t.contact.needs[form.need] : "",
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(emptyForm);
      try {
        trackEvent("generate_lead", {
          method: "form",
          service_type: form.need || "unspecified",
          form_location: "contact_section",
        });
      } catch {
        // La medición no debe alterar el resultado del envío.
      }
    } catch {
      window.dispatchEvent(new Event("contact-network-error"));
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section ref={contactSection} id="contacto" className="relative isolate overflow-hidden bg-ink py-14 pb-24 text-paper sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
        <div className="lg:pt-2">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-blush uppercase">
            <span aria-hidden className="h-px w-6 bg-blush" />
            {t.contact.eyebrow}
          </p>
          <Heading className="mt-3 font-display text-3xl leading-[1.08] font-medium tracking-tight sm:text-4xl">
            {t.contact.title}
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-paper/75">{t.contact.subtitle}</p>

          <h3 className="mt-8 text-xs font-bold tracking-[0.18em] text-paper/50 uppercase">
            {t.contact.auditTitle}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {t.contact.auditItems.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-paper/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blush" strokeWidth={2.5} aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 border-t border-paper/15 pt-6">
            <p className="text-sm text-paper/60">{t.contact.preferChat}</p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={getWhatsAppUrl(t.whatsappMessage)}
                onClick={() => trackEvent("whatsapp_click", { placement: "contact_section" })}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm font-semibold text-paper transition-colors duration-200 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem] text-[#25D366] transition-colors group-hover:text-white" />
                {t.contact.whatsapp}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                onClick={() => trackEvent("email_click", { placement: "contact_section" })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm font-semibold text-paper transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-card p-6 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] ring-1 ring-black/5 sm:p-8">
          {status === "success" ? (
            <div role="status" className="flex min-h-[26rem] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CircleCheck className="h-7 w-7" aria-hidden />
              </span>
              <p className="mt-5 max-w-xs font-display text-2xl font-medium text-ink">{t.contact.success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocusCapture={trackFormStart} className="space-y-3">
              <fieldset>
                <legend className={labelClasses}>{t.contact.needLabel}</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {needOptions.map(({ key, Icon }) => {
                    const active = form.need === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setForm({ ...form, need: active ? "" : key })}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition-all duration-200",
                          active
                            ? "border-wine bg-wine-soft text-wine shadow-[inset_0_0_0_1px_var(--color-wine)]"
                            : "border-line bg-paper/60 text-ink hover:border-ink/30 hover:bg-paper",
                        )}
                      >
                        <Icon
                          className={cn("h-4 w-4 shrink-0", active ? "text-wine" : "text-ink-mute")}
                          aria-hidden
                        />
                        {t.contact.needs[key]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClasses}>
                    {t.contact.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClasses}
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClasses}>
                    {t.contact.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClasses}
                    placeholder={t.contact.emailPlaceholder}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="site" className={labelClasses}>
                  {t.contact.site} <span className="font-normal text-ink-mute">({t.contact.optional})</span>
                </label>
                <input
                  id="site"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={200}
                  value={form.site}
                  onChange={(e) => setForm({ ...form, site: e.target.value })}
                  className={inputClasses}
                  placeholder={t.contact.sitePlaceholder}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClasses}>
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  required
                  rows={3}
                  maxLength={5000}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClasses} resize-none`}
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              {/* Trampa para bots: oculta a personas y lectores de pantalla */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
                >
                  {t.contact.error}
                </p>
              )}

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-wine px-6 text-base font-semibold text-white shadow-[0_12px_24px_-14px_rgb(140_29_47/0.9)] transition-all duration-200 hover:-translate-y-px hover:bg-wine-dark disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "loading" ? t.contact.sending : t.contact.submit}
                  {status !== "loading" && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                  )}
                </button>

                <p className="flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-ink-mute">
                  <Lock className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
                  <span>
                    {t.contact.privacy}{" "}
                    <Link href={`/${locale}/privacidad`} className="font-medium text-wine underline underline-offset-2">
                      {t.contact.privacyLink}
                    </Link>
                    .
                  </span>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
      <AmbientVideo />
    </section>
  );
}
