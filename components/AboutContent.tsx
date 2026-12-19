"use client";

import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { STUDIO_COPY, STUDIO_STACKS } from "@/lib/studio-portfolio";
import { useSiteLang } from "@/lib/use-site-lang";

type Bilingual = { th: string; en: string };

type ImpactMetric = {
  value: string;
  label: Bilingual;
  detail: Bilingual;
};

type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Bilingual;
  note?: Bilingual;
  featured?: boolean;
};

type ExperienceItem = {
  period: string;
  role: Bilingual;
  org: Bilingual;
  summary: Bilingual;
};

type EducationItem = {
  degree: Bilingual;
  school: Bilingual;
  note?: Bilingual;
};

const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "USD 1.5M+",
    label: {
      en: "Annual Procurement Portfolio",
      th: "พอร์ตจัดซื้อจัดจ้างต่อปี",
    },
    detail: {
      en: "Managed under strict statutory & defense-grade compliance",
      th: "บริหารงบจัดซื้อภายใต้ระเบียบภาครัฐและมาตรฐานกลาโหม",
    },
  },
  {
    value: "12–15%",
    label: {
      en: "Annual Cost Savings",
      th: "ลดต้นทุนได้ต่อปี",
    },
    detail: {
      en: "Consistent YoY cost reduction via strategic negotiation",
      th: "ลดต้นทุนต่อเนื่องทุกปีจากการเจรจาและจัดหาเชิงกลยุทธ์",
    },
  },
  {
    value: "95% OTD",
    label: {
      en: "Supplier On-Time Delivery",
      th: "การส่งมอบตรงเวลา",
    },
    detail: {
      en: "With a 20% reduction in international sourcing lead times",
      th: "พร้อมลดระยะเวลาจัดหาจากต่างประเทศลง 20%",
    },
  },
  {
    value: "90%",
    label: {
      en: "Fewer Compliance Errors",
      th: "ลดความผิดพลาดเอกสาร",
    },
    detail: {
      en: "Eliminated TOR, BOM & procurement paperwork errors via automation",
      th: "ลดข้อผิดพลาดเอกสาร TOR/BOM ด้วยระบบ Workflow Automation",
    },
  },
];

const CERTIFICATES: CertificateItem[] = [
  {
    id: "aws-genai",
    title: "AWS Cloud & Generative AI Practitioner",
    issuer: "depa & ERT",
    date: "Oct 2026",
    category: { en: "Cloud & GenAI", th: "Cloud & GenAI" },
  },
  {
    id: "boi-drones-iot",
    title: "AI Programming Bootcamp on Drones, Robotics & Advanced IoT",
    issuer: "BOI-STEM++ / Burapha University",
    date: "Sep 2026",
    category: { en: "AI & AIoT", th: "AI & AIoT" },
  },
  {
    id: "boi-advanced-ai",
    title: "Advanced AI Engineering for IT & Developer Teams",
    issuer: "BOI-STEM++",
    date: "Aug 2026",
    category: { en: "AI Engineering", th: "AI Engineering" },
  },
  {
    id: "chula-data",
    title: "Data Analytics",
    issuer: "Chulalongkorn University MOOC",
    date: "Oct 2025",
    category: { en: "Data Analytics", th: "Data Analytics" },
  },
  {
    id: "wes-eca",
    title: "WES ECA — Canadian Master's Degree Equivalency",
    issuer: "World Education Services (WES)",
    date: "Ref# 5317909IMM",
    category: { en: "International Credential", th: "เทียบวุฒิสากล" },
    note: {
      en: "Verified Canadian Master's equivalency for M.Sc. in Renewable Energy (Naresuan University)",
      th: "รับรองเทียบวุฒิปริญญาโทแคนาดา สำหรับ วท.ม. พลังงานทดแทน (มหาวิทยาลัยนเรศวร)",
    },
    featured: true,
  },
];

const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2016 – Present",
    role: {
      en: "Chief of Supplies / Procurement & Logistics Lead",
      th: "หัวหน้าส่วนจัดหา / ผู้นำด้านจัดซื้อและโลจิสติกส์",
    },
    org: {
      en: "Bangkok Dock Company (1957) Ltd. · Naval Shipbuilding & Defense Maintenance",
      th: "บริษัท อู่กรุงเทพ จำกัด · อู่ต่อเรือและซ่อมบำรุงยุทโธปกรณ์ทางเรือ",
    },
    summary: {
      en: "Directing USD 1.5M+ annual enterprise procurement across 10+ countries, KPI-driven vendor governance (95% OTD), and automated TOR/BOM compliance workflows.",
      th: "บริหารการจัดซื้อจัดจ้างระดับองค์กรมูลค่ากว่า USD 1.5M/ปี จากคู่ค้ากว่า 10 ประเทศ ยกระดับ OTD สู่ 95% และวางระบบอัตโนมัติสำหรับเอกสาร TOR/BOM",
    },
  },
  {
    period: "2024 – Present",
    role: {
      en: "AI & Business Transformation Architect (Project-Based)",
      th: "สถาปนิกระบบ AI และ Business Transformation",
    },
    org: {
      en: "IN Z Digital Workflow Solutions",
      th: "IN Z Digital Workflow Solutions",
    },
    summary: {
      en: "Designing and deploying production AI automation systems — including Universal ERP with AI CFO, PRISM by SRAG, and real-time analytics dashboards.",
      th: "ออกแบบและพัฒนาโซลูชัน AI พร้อมใช้งานจริงบนคลาวด์ ทั้ง Universal ERP พร้อม AI CFO, PRISM by SRAG และระบบแดชบอร์ดแบบเรียลไทม์",
    },
  },
  {
    period: "2021 – 2024",
    role: {
      en: "Independent Commodity Broker (Cross-Border Supply Chain)",
      th: "นายหน้าซื้อขายสินค้าโภคภัณฑ์ระหว่างประเทศ",
    },
    org: {
      en: "Sucafina International · Switzerland / Vietnam / Thailand",
      th: "Sucafina International · สวิตเซอร์แลนด์ / เวียดนาม / ไทย",
    },
    summary: {
      en: "Structured B2B green coffee supply agreements across Swiss, Vietnamese, and Thai partners, advising on price hedging and cross-border logistics risk.",
      th: "โครงสร้างสัญญาซื้อขาย B2B ข้ามพรมแดนระหว่างคู่ค้าสวิตเซอร์แลนด์ เวียดนาม และไทย พร้อมให้คำปรึกษาการบริหารความเสี่ยงด้านราคาและโลจิสติกส์",
    },
  },
  {
    period: "2003 – 2015",
    role: {
      en: "Procurement Manager",
      th: "ผู้จัดการฝ่ายจัดซื้อต่างประเทศ",
    },
    org: {
      en: "Seri Intertrade Co., Ltd. · Marine Spare Parts & Defense Trading",
      th: "บริษัท เสรี อินเตอร์เทรด จำกัด · อะไหล่เรือและระบบยุทโธปกรณ์",
    },
    summary: {
      en: "Led international technical sourcing, customs clearance, and BOM/proposal preparation for high-value naval modernization contracts (USD 1M+) across 10+ countries.",
      th: "นำทีมจัดหาอะไหล่เทคนิคจากต่างประเทศ พิธีการศุลกากร และจัดทำ BOM/ข้อเสนอสำหรับโครงการปรับปรุงเรือรบมูลค่ากว่า USD 1M จากกว่า 10 ประเทศ",
    },
  },
];

const EDUCATION: EducationItem[] = [
  {
    degree: {
      en: "M.Sc. in Renewable Energy",
      th: "วิทยาศาสตรมหาบัณฑิต (วท.ม.) พลังงานทดแทน",
    },
    school: {
      en: "Naresuan University, Thailand",
      th: "มหาวิทยาลัยนเรศวร",
    },
    note: {
      en: "WES ECA Completed — Canadian Master's Degree Equivalency (Ref# 5317909IMM)",
      th: "ผ่านการรับรอง WES ECA เทียบวุฒิปริญญาโทแคนาดา (Ref# 5317909IMM)",
    },
  },
  {
    degree: {
      en: "B.Sc. in General Science",
      th: "วิทยาศาสตรบัณฑิต (วท.บ.) วิทยาศาสตร์ทั่วไป",
    },
    school: {
      en: "Chulalongkorn University, Thailand",
      th: "จุฬาลงกรณ์มหาวิทยาลัย",
    },
  },
];

export function AboutContent() {
  const lang = useSiteLang();
  const s = STUDIO_COPY[lang];
  const isTh = lang === "th";

  return (
    <article className="about pf-about">
      <header className="about-hero">
        <p className="about-eyebrow">
          {isTh ? "เกี่ยวกับผม · ABOUT ME" : "ABOUT ME · PORTFOLIO"}
        </p>
        <h1>
          {s.aboutName}
          <br />
          <span className="pf-about-role">
            {isTh
              ? "ผู้เชี่ยวชาญจัดซื้อจัดจ้าง ซัพพลายเชน และสถาปนิกระบบ AI"
              : "Procurement, Supply Chain & AI Systems Architect"}
          </span>
        </h1>
        <p className="about-lead">
          {isTh
            ? "22 ปีจากหน้างาน Operations, Supply Chain และจัดซื้อจัดจ้างระดับองค์กร ผสานกับการออกแบบและสร้างระบบ AI / Full-Stack ที่ใช้งานได้จริงบนคลาวด์"
            : "22 years of leadership across regulated maritime, defense, and industrial procurement & supply chain — paired with hands-on AI and full-stack systems engineering."}
        </p>
      </header>

      <section className="about-block" aria-labelledby="about-impact-heading">
        <h2 id="about-impact-heading">
          {isTh ? "ผลงานที่วัดผลได้" : "Key Quantified Impact"}
        </h2>
        <div className="pf-impact-grid">
          {IMPACT_METRICS.map((item) => (
            <div className="pf-impact-card" key={item.value}>
              <strong className="pf-impact-val">{item.value}</strong>
              <span className="pf-impact-label">{item.label[lang]}</span>
              <p className="pf-impact-detail">{item.detail[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-cert-heading">
        <h2 id="about-cert-heading">
          {isTh
            ? "ใบรับรองและคุณวุฒิ (Certifications & Credentials)"
            : "Certifications & Credentials"}
        </h2>
        <div className="pf-cert-grid">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className={
                cert.featured
                  ? "pf-cert-card pf-cert-card-featured"
                  : "pf-cert-card"
              }
            >
              <div className="pf-cert-top">
                <span className="pf-cert-cat">{cert.category[lang]}</span>
                <span className="pf-cert-date">{cert.date}</span>
              </div>
              <h3>{cert.title}</h3>
              <p className="pf-cert-issuer">{cert.issuer}</p>
              {cert.note ? (
                <p className="pf-cert-note">{cert.note[lang]}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-exp-heading">
        <h2 id="about-exp-heading">
          {isTh ? "ประสบการณ์การทำงาน" : "Professional Experience"}
        </h2>
        <div className="pf-timeline">
          {EXPERIENCE.map((item) => (
            <div className="pf-tl-item" key={item.period + item.role.en}>
              <div className="pf-tl-head">
                <strong>{item.role[lang]}</strong>
                <span className="pf-tl-period">{item.period}</span>
              </div>
              <span className="pf-tl-org">{item.org[lang]}</span>
              <p className="pf-tl-summary">{item.summary[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-edu-heading">
        <h2 id="about-edu-heading">
          {isTh ? "การศึกษา" : "Education"}
        </h2>
        <div className="pf-edu-grid">
          {EDUCATION.map((edu) => (
            <div className="pf-edu-card" key={edu.degree.en}>
              <strong>{edu.degree[lang]}</strong>
              <span className="pf-edu-school">{edu.school[lang]}</span>
              {edu.note ? <p className="pf-edu-note">{edu.note[lang]}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="about-block">
        <h2>{isTh ? "แนวคิดในการออกแบบระบบ" : "Architecture Philosophy"}</h2>
        <blockquote>
          &ldquo;{s.aboutQuoteBefore} {s.aboutQuoteMid}{" "}
          <strong>{s.aboutQuoteStrong}</strong> {s.aboutQuoteAfter}&rdquo;
        </blockquote>
        <p>
          {s.aboutBio1Before} <strong>{s.aboutBio1Strong}</strong>{" "}
          {s.aboutBio1After}
        </p>
        <p>
          {s.aboutBio2Before} <strong>{s.aboutBio2Strong}</strong>
        </p>
      </section>

      <section className="about-block">
        <h2>
          {isTh ? "ทักษะและความเชี่ยวชาญ" : "Core Stack & Domain Expertise"}
        </h2>
        <div className="pf-stack-grid">
          {STUDIO_STACKS.filter((g) => g.id !== "now").map((group) => (
            <div className="pf-stack-card" key={group.id}>
              <h3>{group.label[lang]}</h3>
              <div className="pf-tags">
                {group.tags.map((tag) => (
                  <span
                    key={tag.label.en}
                    className={
                      tag.highlight ? "pf-tag pf-tag-strong" : "pf-tag"
                    }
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
        <h2>
          {isTh
            ? "ทดลองระบบจริงหรือพูดคุยเพิ่มเติม"
            : "Explore Live Systems or Connect"}
        </h2>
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
          <a className="pf-btn pf-btn-ghost" href="/contact">
            {isTh ? "ส่งข้อความติดต่อ" : "Contact"}
          </a>
        </div>
      </section>
    </article>
  );
}
