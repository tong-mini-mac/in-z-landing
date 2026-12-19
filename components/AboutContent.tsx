"use client";

import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { STUDIO_COPY, STUDIO_STACKS, STUDIO_TIMELINE } from "@/lib/studio-portfolio";
import { useSiteLang } from "@/lib/use-site-lang";

export function AboutContent() {
  const lang = useSiteLang();
  const s = STUDIO_COPY[lang];
  const isTh = lang === "th";

  return (
    <article className="about pf-about">
      <header className="about-hero">
        <p className="about-eyebrow">
          {isTh ? "เกี่ยวกับผู้สร้าง · PORTFOLIO" : "ABOUT · PORTFOLIO"}
        </p>
        <h1>
          {s.aboutName}
          <br />
          <span className="pf-about-role">{s.aboutRole}</span>
        </h1>
        <p className="about-lead">
          {isTh
            ? "22 ปีจากหน้างาน Operations, Supply Chain และจัดซื้อจัดจ้าง ผสานกับการเรียนรู้และสร้างระบบ AI / Full-Stack ที่ใช้งานได้จริง"
            : "22 years of real-world Operations, Supply Chain, and Procurement leadership — combined with hands-on full-stack & AI systems architecture."}
        </p>
      </header>

      <section className="about-block">
        <h2>{isTh ? "แนวคิดในการออกแบบระบบ" : "Architecture Philosophy"}</h2>
        <blockquote>
          &ldquo;{s.aboutQuoteBefore} {s.aboutQuoteMid} <strong>{s.aboutQuoteStrong}</strong>{" "}
          {s.aboutQuoteAfter}&rdquo;
        </blockquote>
        <p>
          {s.aboutBio1Before} <strong>{s.aboutBio1Strong}</strong> {s.aboutBio1After}
        </p>
        <p>
          {s.aboutBio2Before} <strong>{s.aboutBio2Strong}</strong>
        </p>
      </section>

      <section className="about-block">
        <h2>{isTh ? "การศึกษาและประสบการณ์" : "Education & Experience"}</h2>
        <div className="pf-timeline">
          {STUDIO_TIMELINE.map((item) => (
            <div className="pf-tl-item" key={item.title.en}>
              <strong>{item.title[lang]}</strong>
              <span>{item.sub[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block">
        <h2>{isTh ? "ทักษะและความเชี่ยวชาญ" : "Core Stack & Domain Expertise"}</h2>
        <div className="pf-stack-grid">
          {STUDIO_STACKS.filter((g) => g.id !== "now").map((group) => (
            <div className="pf-stack-card" key={group.id}>
              <h3>{group.label[lang]}</h3>
              <div className="pf-tags">
                {group.tags.map((tag) => (
                  <span
                    key={tag.label.en}
                    className={tag.highlight ? "pf-tag pf-tag-strong" : "pf-tag"}
                  >
                    {tag.label[lang]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block about-close">
        <h2>{isTh ? "ทดลองระบบจริงหรือพูดคุยเพิ่มเติม" : "Explore Live Systems or Connect"}</h2>
        <p>
          {isTh
            ? "สามารถเข้าไปลองเล่นระบบจริงทั้ง 3 ตัว (Universal ERP, PRISM by SRAG, Score Board Live) ได้ทันที หรือติดต่อโดยตรงผ่าน LinkedIn และอีเมลครับ"
            : "Test all 3 live production systems (Universal ERP, PRISM by SRAG, Score Board Live) with zero signup, or reach out directly via LinkedIn or email."}
        </p>
        <div className="pf-actions pf-actions-left">
          <a className="pf-btn pf-btn-primary" href="/products">
            {isTh ? "ดูและลองเล่นทั้ง 3 ระบบ" : "Explore 3 Live Products"}
          </a>
          <a
            className="pf-btn pf-btn-secondary"
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            className="pf-btn pf-btn-ghost"
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a className="pf-btn pf-btn-ghost" href="/contact">
            {isTh ? "ส่งข้อความติดต่อ" : "Contact"}
          </a>
        </div>
      </section>
    </article>
  );
}
