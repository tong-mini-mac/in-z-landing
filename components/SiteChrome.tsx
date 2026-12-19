"use client";

import Image from "next/image";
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
          <Image
            src="/logo-transparent.png"
            alt="IN Z"
            width={34}
            height={34}
            priority
            unoptimized
          />
          <span>IN Z</span>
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

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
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
          <a
            href={PROFILE_LINKS.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon />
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
