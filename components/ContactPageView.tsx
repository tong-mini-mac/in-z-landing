"use client";

import { ContactForm } from "@/components/ContactForm";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import type { ContactChannel } from "@/lib/contact";
import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { useSiteLang } from "@/lib/use-site-lang";

export function ContactPageView({ channel }: { channel: ContactChannel }) {
  const lang = useSiteLang();
  const isTh = lang === "th";

  return (
    <main className="page page-scroll">
      <div className="bg bg-soft" aria-hidden="true" />
      <SiteNav />

      <article className="about contact-page">
        <header className="about-hero">
          <p className="about-eyebrow">
            {isTh ? "ติดต่อโดยตรง · DIRECT CONTACT" : "DIRECT CONTACT"}
          </p>
          <h1>{isTh ? "ติดต่อ Vittaya Lertbuasin" : "Contact Vittaya Lertbuasin"}</h1>
          <p className="about-lead">
            {isTh
              ? "สำหรับ HR, Hiring Manager หรือทีมที่สนใจพูดคุยเรื่องโอกาสการทำงาน / ระบบ AI & Architecture — ติดต่อได้โดยตรงผ่านช่องทางด้านล่างครับ"
              : "For HR, Hiring Managers, or teams exploring AI & Systems Architecture roles — reach out directly via any channel below."}
          </p>
        </header>

        <div className="pf-contact-links">
          <a className="pf-contact-card" href={`mailto:${PROFILE_LINKS.email}`}>
            <span className="pf-contact-label">Email</span>
            <strong>{PROFILE_LINKS.email}</strong>
          </a>
          <a
            className="pf-contact-card"
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span className="pf-contact-label">LinkedIn</span>
            <strong>Vittaya Lertbuasin ↗</strong>
          </a>
          <a
            className="pf-contact-card"
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="pf-contact-label">GitHub</span>
            <strong>github.com/tong-mini-mac ↗</strong>
          </a>
        </div>

        <ContactForm channel={channel} />
      </article>

      <SiteFooter />
    </main>
  );
}
