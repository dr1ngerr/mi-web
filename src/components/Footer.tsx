"use client";

import Link from "next/link";
import { navServicePages, siteConfig } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { useLanguage } from "./LanguageProvider";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const linkClasses = "text-sm text-paper/60 transition-colors hover:text-blush";
const legalLinkClasses = "text-xs text-paper/45 transition-colors hover:text-blush";

export function Footer() {
  const { t, locale } = useLanguage();

  // Todo se explica en la portada: el pie solo lleva a sus apartados
  const pageSections = [
    { label: t.nav.services, href: `/${locale}#servicios` },
    { label: t.nav.work, href: `/${locale}#trabajos` },
    { label: t.nav.pricing, href: `/${locale}#precios` },
    { label: t.nav.about, href: `/${locale}#sobre-mi` },
    { label: t.faq.title, href: `/${locale}#faq` },
    { label: t.contact.eyebrow, href: `/${locale}#contacto` },
  ];

  return (
    <footer className="bg-[#0e0c09] pt-10 pb-6 text-paper">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[0.9fr_1.8fr_0.9fr] lg:gap-12">
          <div>
            <Link href={`/${locale}`} className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-display text-sm font-semibold text-ink"
              >
                AB
              </span>
              <span className="text-base font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-paper/55">{t.footer.basedIn}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => trackEvent("email_click", { placement: "footer" })}
              className="mt-1 inline-block text-sm text-paper/80 transition-colors hover:text-blush"
            >
              {siteConfig.email}
            </a>
            <div className="mt-3 -ml-2 flex items-center gap-1">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-paper/70 transition-colors hover:bg-paper/10 hover:text-blush"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-paper/70 transition-colors hover:bg-paper/10 hover:text-blush"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-paper/45 uppercase">
              {t.footer.servicesTitle}
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {navServicePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/${locale}/${page.slug}`}
                    className="text-sm text-paper/60 transition-colors hover:text-paper"
                  >
                    {locale === "es" ? page.title : page.localized[locale].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-paper/45 uppercase">
              {t.footer.navTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {pageSections.map((section) => (
                <li key={section.href}>
                  <Link href={section.href} className={linkClasses}>
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-paper/45" suppressHydrationWarning>
            © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
          </p>
          <nav aria-label={t.footer.legalTitle}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link href={`/${locale}/aviso-legal`} className={legalLinkClasses}>
                  {t.footer.legalNotice}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/privacidad`} className={legalLinkClasses}>
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/cookies`} className={legalLinkClasses}>
                  {t.footer.cookies}
                </Link>
              </li>
              <li>
                <CookieSettingsButton className={legalLinkClasses} />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
