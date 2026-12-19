"use client";

import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { useSiteLang } from "@/lib/use-site-lang";

type Bilingual = { th: string; en: string };

type BridgeStep = {
  step: string;
  title: Bilingual;
  body: Bilingual;
};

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

type CompetencyGroup = {
  id: string;
  label: Bilingual;
  tags: { label: Bilingual; strong?: boolean }[];
};

const TRANSFORMATION_BRIDGE: BridgeStep[] = [
  {
    step: "01",
    title: {
      en: "Supply Chain & Procurement Mastery",
      th: "เข้าใจหน้างาน Supply Chain ลึกซึ้ง (22 ปี)",
    },
    body: {
      en: "22 years executing P2P, RFP/RFQ/TOR, BOM compliance, global sourcing across 10+ countries, customs/Incoterms, and supplier KPI governance.",
      th: "ลงมือทำจริงตั้งแต่ P2P, RFP/RFQ/TOR, ตรวจสอบ BOM, จัดหาต่างประเทศกว่า 10 ประเทศ, พิธีการศุลกากร/Incoterms และการคุม KPI คู่ค้า",
    },
  },
  {
    step: "02",
    title: {
      en: "Operational Bottleneck Redesign",
      th: "แกะคอขวดและออกแบบ Workflow ใหม่",
    },
    body: {
      en: "Pinpointing where manual paperwork, approval delays, fragmented vendor data, and compliance risks slow operations down before touching technology.",
      th: "มองออกว่าจุดไหนคืองานซ้ำซ้อน คอขวดการอนุมัติ ข้อมูลกระจัดกระจาย หรือความเสี่ยงผิดระเบียบ ก่อนเลือกเทคโนโลยีที่เหมาะสมมาแก้",
    },
  },
  {
    step: "03",
    title: {
      en: "Transform into AI Applications",
      th: "Transform เป็น AI Application ที่ใช้ได้จริง",
    },
    body: {
      en: "Translating real operational rules directly into deployed ERP modules, OCR/RAG compliance automation, and live AI CFO dashboards — cutting documentation errors by 90%.",
      th: "แปลงกติกาหน้างานจริงสู่แอปพลิเคชัน ERP, ระบบเอกสารอัตโนมัติ OCR/RAG และ AI CFO บนคลาวด์ ลดความผิดพลาดเอกสารลงได้ถึง 90%",
    },
  },
];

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
      th: "ลดข้อผิดพลาดเอกสาร TOR/BOM ด้วยระบบ AI & Workflow Automation",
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
      en: "Directing USD 1.5M+ annual enterprise procurement across 10+ countries, KPI-driven vendor governance (95% OTD), and spearheading automated TOR/BOM compliance workflows that cut errors by 90%.",
      th: "บริหารการจัดซื้อจัดจ้างระดับองค์กรมูลค่ากว่า USD 1.5M/ปี จากคู่ค้ากว่า 10 ประเทศ ยกระดับ OTD สู่ 95% และริเริ่มระบบอัตโนมัติสำหรับเอกสาร TOR/BOM ลดความผิดพลาดลง 90%",
    },
  },
  {
    period: "2024 – Present",
    role: {
      en: "AI & Business Transformation Architect (Project-Based)",
      th: "สถาปนิกการเปลี่ยนผ่านสู่ระบบ AI (Project-Based)",
    },
    org: {
      en: "IN Z Digital Workflow Solutions",
      th: "IN Z Digital Workflow Solutions",
    },
    summary: {
      en: "Transforming manual procurement, compliance, and logistics workflows into live AI applications — including Universal ERP with AI CFO, OCR/RAG document pipelines, and PRISM by SRAG.",
      th: "แปลงงานจัดซื้อจัดจ้าง เอกสารกำกับ และโลจิสติกส์ที่เคยทำมือให้กลายเป็นแอปพลิเคชัน AI ที่ใช้งานจริงบนคลาวด์ ทั้ง Universal ERP พร้อม AI CFO, ระบบเอกสาร OCR/RAG และ PRISM by SRAG",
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

const COMPETENCIES: CompetencyGroup[] = [
  {
    id: "procurement",
    label: {
      en: "Procurement & Strategic Sourcing",
      th: "จัดซื้อจัดจ้างและกลยุทธ์การจัดหา",
    },
    tags: [
      { label: { en: "End-to-End Procure-to-Pay (P2P)", th: "Procure-to-Pay (P2P)" }, strong: true },
      { label: { en: "RFP / RFQ / TOR & BOM", th: "RFP / RFQ / TOR & BOM" }, strong: true },
      { label: { en: "Contract Negotiation", th: "การเจรจาและบริหารสัญญา" }, strong: true },
      { label: { en: "Vendor KPI Governance", th: "บริหาร KPI คู่ค้า" } },
      { label: { en: "Public & Defense Compliance", th: "จัดซื้อภาครัฐและกลาโหม" } },
      { label: { en: "Global Sourcing (10+ Countries)", th: "จัดหาต่างประเทศ (10+ ประเทศ)" } },
    ],
  },
  {
    id: "supply-chain",
    label: {
      en: "Supply Chain & Logistics",
      th: "ซัพพลายเชนและโลจิสติกส์",
    },
    tags: [
      { label: { en: "Cross-Border Freight (Air/Sea/Truck)", th: "ขนส่งข้ามแดน (อากาศ/เรือ/บก)" }, strong: true },
      { label: { en: "Customs & Incoterms", th: "ศุลกากร & Incoterms" }, strong: true },
      { label: { en: "Inventory & Lead-Time Optimization", th: "บริหารสต็อกและ Lead Time" } },
      { label: { en: "Commodity Risk Hedging", th: "บริหารความเสี่ยงราคาสินค้า" } },
      { label: { en: "ESG / Carbon Reporting", th: "รายงานคาร์บอน / ESG" } },
      { label: { en: "3PL & Logistics Risk", th: "3PL และความเสี่ยงเส้นทาง" } },
    ],
  },
  {
    id: "ai-transform",
    label: {
      en: "Transform to AI Applications",
      th: "การแปลงกระบวนการสู่ AI Application",
    },
    tags: [
      { label: { en: "AI Workflow Automation (OCR / RAG)", th: "AI Workflow Automation (OCR / RAG)" }, strong: true },
      { label: { en: "ERP & Process Digitization", th: "ERP & Process Digitization" }, strong: true },
      { label: { en: "LLM & Agent Orchestration", th: "LLM & Agent Orchestration" }, strong: true },
      { label: { en: "HITL Governance", th: "การกำกับดูแล AI (HITL)" } },
      { label: { en: "Executive Reporting & AI CFO", th: "แดชบอร์ดผู้บริหาร & AI CFO" } },
      { label: { en: "FastAPI / Next.js / Cloud Deploy", th: "FastAPI / Next.js / Cloud Deploy" } },
    ],
  },
];

export function AboutContent() {
  const lang = useSiteLang();
  const isTh = lang === "th";

  return (
    <article className="about pf-about">
      <header className="about-hero">
        <p className="about-eyebrow">
          {isTh
            ? "เกี่ยวกับผม · SUPPLY CHAIN & AI TRANSFORMATION"
            : "ABOUT ME · SUPPLY CHAIN & AI TRANSFORMATION"}
        </p>
        <h1>
          Vittaya Lertbuasin
          <br />
          <span className="pf-about-role">
            {isTh
              ? "ผู้เชี่ยวชาญ Supply Chain & จัดซื้อจัดจ้าง · Transform to AI Applications"
              : "Supply Chain & Procurement Leader · Transforming Operations into AI Applications"}
          </span>
        </h1>
        <p className="about-lead">
          {isTh
            ? "22 ปีจากหน้างาน Supply Chain, จัดซื้อจัดจ้าง และโลจิสติกส์ระหว่างประเทศ (พอร์ตกว่า USD 1.5M+/ปี) พร้อมความสามารถในการแปลงปัญหาและกระบวนการทำงานจริงให้เป็น AI Application ที่ใช้งานได้ทันที"
            : "22 years leading regulated maritime, defense, and cross-border supply chains (USD 1.5M+ annual spend) — bridging real operational discipline with applied AI to transform manual workflows into deployed business applications."}
        </p>
      </header>

      <section className="about-block" aria-labelledby="about-bridge-heading">
        <h2 id="about-bridge-heading">
          {isTh
            ? "จาก Supply Chain สู่ AI Application ได้อย่างไร"
            : "How I Transform Supply Chain Operations into AI Applications"}
        </h2>
        <div className="pf-bridge-grid">
          {TRANSFORMATION_BRIDGE.map((item) => (
            <div className="pf-bridge-card" key={item.step}>
              <span className="pf-bridge-step">{item.step}</span>
              <h3>{item.title[lang]}</h3>
              <p>{item.body[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-impact-heading">
        <h2 id="about-impact-heading">
          {isTh
            ? "ผลงานด้าน Supply Chain ที่วัดผลได้"
            : "Key Quantified Supply Chain Impact"}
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
        <h2 id="about-edu-heading">{isTh ? "การศึกษา" : "Education"}</h2>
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
        <h2>
          {isTh
            ? "แนวคิดการ Transform หน้างานสู่ AI"
            : "Transformation Philosophy"}
        </h2>
        <blockquote>
          {isTh ? (
            <>
              &ldquo;Digital Transformation ที่ใช้งานได้จริงไม่ได้เริ่มจากกระแส AI — แต่เริ่มจากความเข้าใจทุกคอขวดในหน้างาน{" "}
              <strong>Supply Chain</strong> แล้วแปลงความรู้หน้างานนั้นให้เป็น{" "}
              <strong>AI Application</strong> ที่แก้ปัญหาได้ตรงจุด&rdquo;
            </>
          ) : (
            <>
              &ldquo;Effective AI transformation never starts with technology hype — it starts from knowing every bottleneck on the{" "}
              <strong>Supply Chain floor</strong>, then turning that operational mastery into{" "}
              <strong>practical AI applications</strong>.&rdquo;
            </>
          )}
        </blockquote>
        <p>
          {isTh
            ? "ตลอด 22 ปีในงานจัดซื้อจัดจ้าง โลจิสติกส์ และบริหารคู่ค้าต่างประเทศ ผมเห็นจุดอ่อนของงานเอกสาร การติดตามสถานะ และการตัดสินใจที่พึ่งพาไฟล์แยกส่วนมาโดยตลอด เมื่อ AI ก้าวเข้ามาเป็นเครื่องมือที่จับต้องได้ ผมจึงไม่รอให้ทีมไอทีตีความแทน — แต่ลงมือออกแบบ Workflow และสร้างแอปพลิเคชันจริงที่เชื่อมทั้งกฎระเบียบและหน้างานเข้าด้วยกัน"
            : "Across 22 years in procurement, logistics, and international supplier management, I saw firsthand how fragmented spreadsheets and manual compliance reviews drain operational speed. Rather than waiting for off-the-shelf tools to fit, I redesign the workflow from operational principles and ship working AI applications that teams can use immediately."}
        </p>
      </section>

      <section className="about-block">
        <h2>
          {isTh
            ? "ความเชี่ยวชาญหลัก (Supply Chain → AI)"
            : "Core Competencies (Supply Chain → AI)"}
        </h2>
        <div className="pf-stack-grid">
          {COMPETENCIES.map((group) => (
            <div className="pf-stack-card" key={group.id}>
              <h3>{group.label[lang]}</h3>
              <div className="pf-tags">
                {group.tags.map((tag) => (
                  <span
                    key={tag.label.en}
                    className={tag.strong ? "pf-tag pf-tag-strong" : "pf-tag"}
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
            ? "ทดลองแอปพลิเคชันจริงหรือพูดคุยเพิ่มเติม"
            : "Test Live Applications or Connect"}
        </h2>
        <p>
          {isTh
            ? "สามารถเข้าไปลองเล่นแอปพลิเคชันจริงทั้ง 3 ตัว (Universal ERP, PRISM by SRAG, Score Board Live) ได้ทันทีโดยไม่ต้องล็อกอิน หรือติดต่อโดยตรงผ่าน LinkedIn และอีเมลครับ"
            : "Explore all 3 live applications (Universal ERP, PRISM by SRAG, Score Board Live) with zero signup, or reach out directly via LinkedIn or email."}
        </p>
        <div className="pf-actions pf-actions-left">
          <a className="pf-btn pf-btn-primary" href="/products">
            {isTh ? "ทดลองเล่นทั้ง 3 แอปพลิเคชัน" : "Test 3 Live Applications"}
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
