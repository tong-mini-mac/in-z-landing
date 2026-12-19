"use client";

import Image from "next/image";
import {
  PORTFOLIO_HOME_COPY,
  PORTFOLIO_PRODUCTS,
  PROFILE_LINKS,
  productLaunchUrl,
} from "@/lib/portfolio-products";
import { useSiteLang } from "@/lib/use-site-lang";

export function HomeHero() {
  const lang = useSiteLang();
  const t = PORTFOLIO_HOME_COPY[lang];

  return (
    <div className="pf-home">
      <section className="pf-hero" aria-label="Profile overview">
        <div className="pf-brand-row">
          <Image
            className="pf-logo"
            src="/logo-transparent.png"
            alt="IN Z"
            width={120}
            height={120}
            priority
            unoptimized
          />
          <p className="pf-eyebrow">{t.eyebrow}</p>
        </div>

        <p className="pf-role">{t.role}</p>
        <h1 className="pf-headline">{t.headline}</h1>
        <p className="pf-sub">{t.sub}</p>

        <div className="pf-stats" aria-label="Highlights">
          <div className="pf-stat">
            <strong>{t.stat1Num}</strong>
            <span>{t.stat1Label}</span>
          </div>
          <div className="pf-stat">
            <strong>{t.stat2Num}</strong>
            <span>{t.stat2Label}</span>
          </div>
          <div className="pf-stat">
            <strong>{t.stat3Num}</strong>
            <span>{t.stat3Label}</span>
          </div>
        </div>

        <div className="pf-actions">
          <a className="pf-btn pf-btn-primary" href="/products">
            {t.ctaProducts}
          </a>
          <a className="pf-btn pf-btn-secondary" href="/about">
            {t.ctaAbout}
          </a>
          <a
            className="pf-btn pf-btn-ghost"
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            {t.ctaLinkedin} ↗
          </a>
          <a className="pf-btn pf-btn-ghost" href="/contact">
            {t.ctaContact}
          </a>
        </div>
      </section>

      <section className="pf-section" id="products" aria-labelledby="pf-products-heading">
        <header className="pf-section-head">
          <p className="pf-eyebrow">{t.sectionEyebrow}</p>
          <h2 id="pf-products-heading">{t.sectionTitle}</h2>
          <p>{t.sectionLead}</p>
        </header>

        <div className="pf-grid">
          {PORTFOLIO_PRODUCTS.map((product) => (
            <article className="pf-card" key={product.id}>
              <div className="pf-card-top">
                <span className="pf-card-num">{product.number}</span>
                <span className="pf-card-badge">{product.badge[lang]}</span>
              </div>

              <p className="pf-card-cat">{product.category[lang]}</p>
              <h3 className="pf-card-title">{product.name}</h3>
              <p className="pf-card-tagline">{product.tagline[lang]}</p>

              <div className="pf-tags">
                {product.stack.slice(0, 4).map((tag) => (
                  <span className="pf-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pf-card-actions">
                <a
                  className="pf-btn pf-btn-primary pf-btn-sm"
                  href={productLaunchUrl(product, lang)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.openLive}
                </a>
                <a
                  className="pf-btn pf-btn-secondary pf-btn-sm"
                  href={`/products#${product.id}`}
                >
                  {t.detailsGuide}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
