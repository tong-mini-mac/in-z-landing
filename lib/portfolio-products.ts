import type { AuthLang } from "@/lib/auth-i18n";

export type Localized = Record<AuthLang, string>;

export type PortfolioProduct = {
  id: "erp" | "prism" | "score-board";
  number: string;
  name: string;
  category: Localized;
  badge: Localized;
  tagline: Localized;
  problem: Localized;
  architecture: Localized;
  href: string;
  supportsLangQuery?: boolean;
  embeddable?: boolean;
  secondaryLink?: {
    label: Localized;
    href: string;
  };
  stack: string[];
  trySteps: Record<AuthLang, string[]>;
};

export const PROFILE_LINKS = {
  name: "Vittaya Lertbuasin",
  email: "info@inz.lol",
  linkedin: "https://www.linkedin.com/in/vittaya-lertbuiasin-13b258149/",
  github: "https://github.com/tong-mini-mac",
  website: "https://www.inz.lol",
} as const;

export const PORTFOLIO_PRODUCTS: PortfolioProduct[] = [
  {
    id: "erp",
    number: "01",
    name: "Universal ERP",
    category: {
      th: "Enterprise · Operations & AI CFO",
      en: "Enterprise · Operations & AI CFO",
    },
    badge: {
      th: "เปิดใช้งานได้เลย · ไม่ต้องล็อกอิน",
      en: "Open Sandbox · No Login",
    },
    tagline: {
      th: "ระบบ ERP แบบโมดูลสำหรับองค์กร — จัดซื้อ 3 ช่วงงบ, บัญชี GL, สต็อก, HR เงินเดือนไทย และ AI CFO",
      en: "Modular enterprise ERP — 3-band procurement, Thai GAAP GL, inventory, Thai payroll & AI CFO",
    },
    problem: {
      th: "ออกแบบจากประสบการณ์ตรง 22 ปีในงาน Operations & Procurement เพื่อลดงานเอกสารซ้ำซ้อนและเชื่อมต่อจัดซื้อ-คลัง-บัญชี-HR ในระบบเดียว ด้วยข้อมูลบริษัทจำลอง ThaiTrade Solutions (≥50 รายการต่อชุด)",
      en: "Architected from 22 years in Operations & Procurement to unify purchasing, inventory, accounting, and HR in one platform — seeded with realistic ThaiTrade Solutions business scenarios (50+ records per module).",
    },
    architecture: {
      th: "FastAPI + React/Vite Monolith · 3-Band Procurement (≤10k / 10k–100k / >100k Tender + AI Award) · Auto-post GL/Trial Balance · Thai SSO/WHT Payroll · Athena AI CFO (DeepSeek V4 Pro ผูกข้อมูลสด + Live Fallback)",
      en: "FastAPI + React/Vite monolith · 3-band procurement (≤10k / 10k–100k / >100k tender + AI evaluation) · Auto-posted GL/Trial Balance · Thai SSO/WHT payroll · Athena AI CFO (DeepSeek V4 Pro grounded on live ERP metrics)",
    },
    href: "https://erp-demo-production-9ab8.up.railway.app",
    supportsLangQuery: true,
    embeddable: true,
    secondaryLink: {
      label: {
        th: "ดูซอร์สโค้ด GitHub",
        en: "GitHub Repo",
      },
      href: "https://github.com/tong-mini-mac/ERP",
    },
    stack: [
      "FastAPI",
      "Python",
      "React",
      "DeepSeek V4 Pro",
      "Thai GAAP GL",
      "3-Band Procurement",
    ],
    trySteps: {
      th: [
        "เข้าเมนู Procurement (/procurement) — ทดลองโฟลว์จัดซื้อ 3 ช่วงงบและ AI พิจารณาซองประมูล",
        "เข้าเมนู Finance (/finance) — ดูการลงสมุดรายวันอัตโนมัติ (Journal, GL, Trial Balance)",
        "เข้าเมนู CFO (/cfo) — กดปุ่มคำถามตัวอย่างเพื่อดู AI CFO วิเคราะห์ตัวเลขสดจากระบบ",
      ],
      en: [
        "Open Procurement (/procurement) — test 3 budget bands & AI tender evaluation",
        "Open Finance (/finance) — inspect auto-posted Journal Entries, GL, and Trial Balance",
        "Open CFO (/cfo) — click a 1-click executive prompt to query live ERP numbers",
      ],
    },
  },
  {
    id: "prism",
    number: "02",
    name: "PRISM by SRAG",
    category: {
      th: "AI Lead Engine · Real Estate CRM",
      en: "AI Lead Engine · Real Estate CRM",
    },
    badge: {
      th: "เปิดใช้งานได้เลย · ไม่ต้องล็อกอิน",
      en: "Open Sandbox · No Login",
    },
    tagline: {
      th: "ระบบคัดกรองและจับคู่ลีดอสังหาด้วย 4-Bot SRAG Pipeline + AI Sales Agent",
      en: "Property Retrieval & Intent Subset Matching — 4-Bot SRAG pipeline & AI Sales Agent",
    },
    problem: {
      th: "แก้ปัญหาลูกค้าอสังหาหลุดเพราะค้นหาโครงการไม่ตรงเจตนาหรือ AI ตอบมั่ว โดยใช้ 4 Code Bots คำนวณจุดตัดความต้องการร่วมกับ Vector Search และ SubsetGuard RBAC บนข้อมูลจริง 301 ลีด / 123 โครงการ",
      en: "Solves real-estate lead drop-off and LLM hallucinations using a 4-Bot deterministic subset pipeline (Zone, Transit, Price, Options) combined with pgvector similarity and SubsetGuard RBAC across 301 leads & 123 projects.",
    },
    architecture: {
      th: "Next.js Admin Web + FastAPI + PostgreSQL/pgvector + Redis · 4-Bot SRAG Orchestrator (ZoneBot, TransitBot, PriceBot, OptionsBot) · DeepSeek V4 Pro + Smart Fallback",
      en: "Next.js Admin Web + FastAPI + PostgreSQL/pgvector + Redis · 4-Bot SRAG orchestrator (Zone, Transit, Price, Options) · DeepSeek V4 Pro with deterministic fallback",
    },
    href: "https://prism-web-production-e0c6.up.railway.app",
    supportsLangQuery: true,
    embeddable: true,
    secondaryLink: {
      label: {
        th: "เปิด OpenAPI Docs",
        en: "API Docs",
      },
      href: "https://prism-api-production-b232.up.railway.app/docs",
    },
    stack: [
      "Next.js",
      "FastAPI",
      "PostgreSQL + pgvector",
      "Redis",
      "4-Bot SRAG",
      "DeepSeek V4 Pro",
    ],
    trySteps: {
      th: [
        "เข้าเมนู จับคู่ PRISM (/srag) — กดคำถามตัวอย่างเพื่อดู 4-Bot SRAG แกะคีย์เวิร์ดและจัดอันดับโครงการ",
        "เข้าเมนู จำลองแชท (/demo-chat) — กดปุ่มตัวอย่างคุยกับ AI Sales Agent (รองรับไทย/อังกฤษ)",
        "เข้าเมนู แดชบอร์ด & รายงาน — ดูภาพรวม 301 ลีด, อัตราปิดการขาย และ Market Gap Mockups",
      ],
      en: [
        "Open PRISM Matching (/srag) — click a sample query to see the 4-Bot SRAG pipeline rank projects",
        "Open Chat Simulation (/demo-chat) — click a sample prompt to chat live with the AI Sales Agent",
        "Open Dashboard & Reports — explore 301 leads, conversion rate & market-gap mockups",
      ],
    },
  },
  {
    id: "score-board",
    number: "03",
    name: "Score Board Live",
    category: {
      th: "Real-Time WebSocket · Broadcast HUD",
      en: "Real-Time WebSocket · Broadcast HUD",
    },
    badge: {
      th: "ระบบไลฟ์สกอร์บอร์ด · ใช้งานจริง",
      en: "Live Real-Time App",
    },
    tagline: {
      th: "สกอร์บอร์ด Overlay แบบเรียลไทม์สำหรับไลฟ์กีฬาคลับ — OBS / Streamlabs / Larix",
      en: "Real-time club sports broadcast overlay & mobile scorer for OBS, Streamlabs & Larix",
    },
    problem: {
      th: "สโมสรกีฬาต้องการขึ้นสกอร์บอร์ดสวยๆ ตอนไลฟ์สดโดยไม่เสียค่าเซิร์ฟเวอร์สตรีมมิ่ง ระบบแยกตัว Overlay HUD (Browser Source) ออกจากหน้ากดคะแนนบนมือถือ ซิงก์ผ่าน WebSocket แบบเรียลไทม์",
      en: "Gives sports clubs broadcast-grade live scoreboards with zero video server bandwidth — decoupling a thin Browser Source HUD from a mobile scorer controller synced over WebSocket.",
    },
    architecture: {
      th: "Node.js + WebSocket Sync · รองรับ 8+ ชนิดกีฬา (สนุกเกอร์, ฟุตบอล, วอลเลย์บอล, แบดมินตัน, เทนนิส, หมากรุก, TCG) · โหมด Day/Night HUD · แต้มต่อ & โลโก้สปอนเซอร์",
      en: "Node.js + WebSocket live state sync · 8+ club sports (Snooker, Football, Volleyball, Badminton, Tennis, Chess, TCG) · Day/Night HUD themes · Handicaps & sponsor banners",
    },
    href: "https://score-board-production-c6d18846.up.railway.app",
    supportsLangQuery: false,
    embeddable: false,
    stack: [
      "Node.js",
      "WebSocket",
      "Broadcast HUD",
      "OBS / Streamlabs",
      "Real-Time Sync",
    ],
    trySteps: {
      th: [
        "เปิดแอปและเลือกชนิดกีฬาที่ต้องการทดสอบ (สนุกเกอร์, ฟุตบอล, แบดมินตัน ฯลฯ)",
        "สลับโหมดฉาก Day (สว่าง) / Night (มืด) และตั้งชื่อผู้เล่นหรือแต้มต่อ",
        "คัดลอก Overlay URL สำหรับแปะเป็น Browser Source และอัปเดตสกอร์แบบเรียลไทม์",
      ],
      en: [
        "Open the app and select a sport layout (Snooker, Football, Badminton, etc.)",
        "Toggle Day / Night HUD themes and configure players or handicaps",
        "Copy the Browser Source Overlay URL and test live WebSocket score updates",
      ],
    },
  },
];

export function productLaunchUrl(product: PortfolioProduct, lang: AuthLang): string {
  if (!product.supportsLangQuery) return product.href;
  const sep = product.href.includes("?") ? "&" : "?";
  return `${product.href}${sep}lang=${lang}`;
}

export const PORTFOLIO_HOME_COPY: Record<
  AuthLang,
  {
    eyebrow: string;
    role: string;
    headline: string;
    sub: string;
    stat1Num: string;
    stat1Label: string;
    stat2Num: string;
    stat2Label: string;
    stat3Num: string;
    stat3Label: string;
    ctaProducts: string;
    ctaAbout: string;
    ctaLinkedin: string;
    ctaContact: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionLead: string;
    openLive: string;
    detailsGuide: string;
    productsPageEyebrow: string;
    productsPageTitle: string;
    productsPageLead: string;
    labelProblem: string;
    labelArchitecture: string;
    labelTrySteps: string;
    previewInline: string;
    closePreview: string;
    openNewTab: string;
  }
> = {
  th: {
    eyebrow: "PORTFOLIO & LIVE SYSTEMS · IN Z",
    role: "Vittaya Lertbuasin · Domain & AI Systems Architect",
    headline: "22 ปีจากหน้างานจริง สู่การออกแบบและสร้างระบบ AI ที่ใช้งานได้จริง",
    sub: "ประสบการณ์ปฏิบัติการ Supply Chain, Procurement และ Logistics 22 ปี ผสานกับการออกแบบสถาปัตยกรรม Full-Stack & AI Systems — กดทดลองเล่นระบบจริงทั้ง 3 ตัวได้ทันทีด้านล่างโดยไม่ต้องสมัครสมาชิก",
    stat1Num: "22 ปี",
    stat1Label: "Operations & Supply Chain",
    stat2Num: "3 ระบบ",
    stat2Label: "Live Interactive Products",
    stat3Num: "Full-Stack",
    stat3Label: "AI Architecture → Cloud",
    ctaProducts: "ดูและลองเล่นทั้ง 3 ระบบ",
    ctaAbout: "ประวัติและทักษะ",
    ctaLinkedin: "LinkedIn",
    ctaContact: "ติดต่อโดยตรง",
    sectionEyebrow: "LIVE PRODUCTS",
    sectionTitle: "3 ระบบจริงที่เปิดให้ทดลองใช้งานได้ทันที",
    sectionLead:
      "ทุกระบบออนไลน์อยู่บนคลาวด์จริง สามารถกดเข้าไปทดลองคลิก ตรวจสอบสถาปัตยกรรม และทดสอบการทำงานได้ทันที",
    openLive: "เปิดใช้งานระบบจริง ↗",
    detailsGuide: "รายละเอียด & คู่มือทดสอบ",
    productsPageEyebrow: "LIVE PRODUCTS · PORTFOLIO",
    productsPageTitle: "ระบบจริงที่สร้างและเปิดให้ทดสอบได้ทันที",
    productsPageLead:
      "คัดเลือก 3 ระบบหลักที่ครอบคลุมทั้ง Enterprise Operations, AI Retrieval (SRAG) และ Real-Time WebSocket — กดเปิดเล่นได้ทันทีไม่ต้องสมัครสมาชิก",
    labelProblem: "โจทย์ธุรกิจ & แนวคิด",
    labelArchitecture: "สถาปัตยกรรมระบบ",
    labelTrySteps: "ลองทดสอบใน 30 วินาที",
    previewInline: "เปิดพรีวิวในหน้านี้",
    closePreview: "ปิดพรีวิว",
    openNewTab: "เปิดแท็บเต็มจอ ↗",
  },
  en: {
    eyebrow: "PORTFOLIO & LIVE SYSTEMS · IN Z",
    role: "Vittaya Lertbuasin · Domain & AI Systems Architect",
    headline: "22 years of real-world operations — now shipping production AI systems.",
    sub: "Combining 22 years in Supply Chain, Procurement, and Logistics with full-stack AI systems architecture. Explore and test all 3 live cloud systems below with zero signup required.",
    stat1Num: "22 yrs",
    stat1Label: "Operations & Supply Chain",
    stat2Num: "3 Live",
    stat2Label: "Interactive Products",
    stat3Num: "End-to-End",
    stat3Label: "Architecture → Cloud Deploy",
    ctaProducts: "Explore 3 Live Products",
    ctaAbout: "About & Experience",
    ctaLinkedin: "LinkedIn",
    ctaContact: "Direct Contact",
    sectionEyebrow: "LIVE PRODUCTS",
    sectionTitle: "3 Live Systems Ready to Test",
    sectionLead:
      "Every system is live on Railway cloud — click in to test real workflows, inspect the architecture, or review the codebase.",
    openLive: "Open Live System ↗",
    detailsGuide: "Architecture & Test Guide",
    productsPageEyebrow: "LIVE PRODUCTS · PORTFOLIO",
    productsPageTitle: "Live Production Systems",
    productsPageLead:
      "Three interactive systems spanning Enterprise ERP, AI Lead Retrieval (SRAG), and Real-Time Broadcast WebSockets — open for instant hands-on evaluation.",
    labelProblem: "Business Problem",
    labelArchitecture: "System Architecture",
    labelTrySteps: "30-Second Reviewer Guide",
    previewInline: "Preview Here",
    closePreview: "Close Preview",
    openNewTab: "Open Full Screen ↗",
  },
};
