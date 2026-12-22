"use client";

import { useState } from "react";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import {
  PORTFOLIO_HOME_COPY,
  PORTFOLIO_PRODUCTS,
  productLaunchUrl,
  type PortfolioProduct,
} from "@/lib/portfolio-products";
import { useSiteLang } from "@/lib/use-site-lang";

export function ProductsHubView() {
  const lang = useSiteLang();
  const t = PORTFOLIO_HOME_COPY[lang];
  const [preview, setPreview] = useState<PortfolioProduct | null>(null);

  return (
    <main className="page page-products page-scroll" id="products">
      <div className="bg bg-soft" aria-hidden="true" />
      <SiteNav />

      <article className="pf-products-page">
        <header className="pf-products-header">
          <p className="pf-eyebrow">{t.productsPageEyebrow}</p>
          <h1>{t.productsPageTitle}</h1>
          <p className="pf-products-lead">{t.productsPageLead}</p>
        </header>

        {preview ? (
          <section className="pf-preview-stage" aria-label={`Live preview: ${preview.name}`}>
            <div className="pf-preview-bar">
              <div>
                <strong>{preview.name}</strong>
                <span> · {preview.badge[lang]}</span>
              </div>
              <div className="pf-preview-controls">
                <a
                  className="pf-btn pf-btn-secondary pf-btn-sm"
                  href={productLaunchUrl(preview, lang)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.openNewTab}
                </a>
                <button
                  type="button"
                  className="pf-btn pf-btn-primary pf-btn-sm"
                  onClick={() => setPreview(null)}
                >
                  {t.closePreview}
                </button>
              </div>
            </div>
            <iframe
              className="pf-preview-frame"
              src={productLaunchUrl(preview, lang)}
              title={`${preview.name} Live Demo`}
              allow="clipboard-write; geolocation"
            />
          </section>
        ) : null}

        <div className="pf-product-list">
          {PORTFOLIO_PRODUCTS.map((product) => {
            const launchHref = productLaunchUrl(product, lang);
            return (
              <section className="pf-product-detail" id={product.id} key={product.id}>
                <div className="pf-detail-head">
                  <div>
                    <div className="pf-card-top">
                      <span className="pf-card-num">{product.number}</span>
                      <span className="pf-card-cat">{product.category[lang]}</span>
                      <span className="pf-card-badge">{product.badge[lang]}</span>
                    </div>
                    <h2>{product.name}</h2>
                    <p className="pf-detail-tagline">{product.tagline[lang]}</p>
                  </div>

                  <div className="pf-detail-cta">
                    <a
                      className="pf-btn pf-btn-primary"
                      href={launchHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t.openLive}
                    </a>
                    {product.embeddable ? (
                      <button
                        type="button"
                        className="pf-btn pf-btn-secondary"
                        onClick={() => {
                          setPreview(product);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        {t.previewInline}
                      </button>
                    ) : null}
                    {product.secondaryLink ? (
                      <a
                        className="pf-btn pf-btn-ghost"
                        href={product.secondaryLink.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {product.secondaryLink.label[lang]} ↗
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="pf-detail-cols">
                  <div className="pf-detail-block">
                    <h3>{t.labelProblem}</h3>
                    <p>{product.problem[lang]}</p>

                    <h3>{t.labelArchitecture}</h3>
                    <p>{product.architecture[lang]}</p>

                    <div className="pf-tags">
                      {product.stack.map((tag) => (
                        <span className="pf-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pf-detail-guide">
                    <h3>{t.labelTrySteps}</h3>
                    <ol>
                      {product.trySteps[lang].map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
