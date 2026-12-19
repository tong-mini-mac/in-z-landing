"use client";

import { usePathname } from "next/navigation";
import { AuthLangToggle } from "@/components/AuthLangToggle";
import { openCookieSettings } from "@/lib/cookie-consent";
import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { SITE_COPY } from "@/lib/site-i18n";
import { useSiteLang } from "@/lib/use-site-lang";

export function SiteNav() {
  const lang = useSiteLang();
  const pathname = usePathname();
  const t = SITE_COPY[lang].nav;

  const links = [
    { href: "/", label: t.home },
    { href: "/products", label: t.products },
    { href: "/about", label: t.about },
    { href: "/contact", label: t.contact },
  ];

  return (
    <header className="pf-header">
      <div className="pf-header-inner">
        <a className="pf-header-brand" href="/" aria-label="IN Z Home">
          IN Z
        </a>

        <nav className="pf-header-nav" aria-label="Primary">
          {links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active ? "is-active" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="pf-header-right">
          <a
            className="pf-header-ext"
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <AuthLangToggle lang={lang} onChange={() => {}} />
        </div>
      </div>
    </header>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2V9Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 0 1.5 8v8A2.5 2.5 0 0 0 4 18.5h16a2.5 2.5 0 0 0 2.5-2.5V8A2.5 2.5 0 0 0 20 5.5H4Zm0 1.5h16c.14 0 .27.03.39.08L12 12.7 3.61 7.08A1 1 0 0 1 4 7Zm-.97 1.5 8.55 5.73a.75.75 0 0 0 .84 0l8.55-5.73c.02.16.03.33.03.5v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9c0-.17.01-.34.03-.5Z" />
    </svg>
  );
}

export function SiteFooter() {
  const lang = useSiteLang();
  const t = SITE_COPY[lang].footer;

  return (
    <footer className="pf-footer">
      <div className="pf-footer-inner">
        <div className="pf-footer-social" aria-label="Profile links">
          <a
            href={PROFILE_LINKS.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
          </a>
          <a href={`mailto:${PROFILE_LINKS.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </div>

        <div className="pf-footer-legal">
          <span>© 2026 {PROFILE_LINKS.name}</span>
          <a href="/terms">{t.terms}</a>
          <a href="/privacy">{t.privacy}</a>
          <button
            type="button"
            className="legal-button"
            onClick={() => openCookieSettings()}
          >
            {t.cookies}
          </button>
        </div>
      </div>
    </footer>
  );
}
