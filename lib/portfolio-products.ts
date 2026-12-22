import type { AuthLang } from "@/lib/auth-i18n";

export type Localized = Record<AuthLang, string>;

export type PortfolioProduct = {
  id: "erp" | "prism" | "score-board" | "meal-recommend" | "home-design";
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
  email: "l.vittaya@live.com",
  linkedin: "https://www.linkedin.com/in/vittaya-lertbuiasin-13b258149/",
  website: "https://www.inz.lol",
} as const;

export const PORTFOLIO_PRODUCTS: PortfolioProduct[] = [
  {
    id: "erp",
    number: "01",
    name: "Universal ERP",
    category: {
      th: "Supply Chain & Procurement · AI ERP",
      en: "Supply Chain & Procurement · AI ERP",
    },
    badge: {
      th: "เปิดใช้งานได้เลย · ไม่ต้องล็อกอิน",
      en: "Open Sandbox · No Login",
    },
    tagline: {
      th: "แปลงกระบวนการจัดซื้อ 3 ช่วงงบ, คลังสินค้า, บัญชี GL และ HR สู่ระบบ ERP พร้อม AI CFO วิเคราะห์งบสด",
      en: "Transforms 3-band procurement, inventory, Thai GAAP GL & payroll into a unified ERP with a live AI CFO",
    },
    problem: {
      th: "ต่อยอดจากประสบการณ์ตรง 22 ปีในงาน Supply Chain & Procurement เพื่อแก้ปัญหาเอกสารซ้ำซ้อนและข้อมูลแยกส่วนระหว่างจัดซื้อ-คลัง-บัญชี-HR ให้ทำงานต่อเนื่องในแอปเดียว พร้อมข้อมูลจำลอง ThaiTrade Solutions (≥50 รายการต่อชุด)",
      en: "Built directly from 22 years in Supply Chain & Procurement to eliminate fragmented spreadsheets and manual approvals — unifying purchasing, inventory, finance, and HR with realistic ThaiTrade Solutions scenarios (50+ records per module).",
    },
    architecture: {
      th: "FastAPI + React/Vite · โฟลว์จัดซื้อ 3 ช่วงงบ (≤10k / 10k–100k / >100k ประมูล + AI พิจารณาซอง) · Auto-post GL/Trial Balance · เงินเดือนไทย SSO/WHT · Athena AI CFO (DeepSeek V4 Pro ผูกตัวเลขสดจากฐานข้อมูล)",
      en: "FastAPI + React/Vite · 3-band P2P procurement (≤10k / 10k–100k / >100k tender + AI bid evaluation) · Auto-posted GL/Trial Balance · Thai SSO/WHT payroll · Athena AI CFO (DeepSeek V4 Pro grounded on live ERP metrics)",
    },
    href: "https://erp-demo-production-9ab8.up.railway.app",
    supportsLangQuery: true,
    embeddable: true,
    stack: [
      "Procure-to-Pay (P2P)",
      "3-Band Procurement",
      "AI CFO (DeepSeek V4)",
      "FastAPI & Python",
      "React",
      "Thai GAAP GL",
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
      th: "Applied AI Workflow · Rule-Based SRAG",
      en: "Applied AI Workflow · Rule-Based SRAG",
    },
    badge: {
      th: "เปิดใช้งานได้เลย · ไม่ต้องล็อกอิน",
      en: "Open Sandbox · No Login",
    },
    tagline: {
      th: "แอปพลิเคชัน AI คัดกรองและจับคู่ความต้องการแบบมีกรอบกติกา (4-Bot SRAG) — ต้นแบบการคุม AI ไม่ให้ตอบมั่วในงานองค์กร",
      en: "Deterministic 4-Bot SRAG matching & AI Agent — demonstrating structured, hallucination-safe AI for enterprise workflows",
    },
    problem: {
      th: "ประยุกต์หลักการคัดกรองสเปกและกติกาแบบจัดซื้อ (Deterministic Criteria) มาแก้ปัญหา AI ตอบมั่วในงานขายอสังหา โดยแยก 4 Code Bots คำนวณเงื่อนไขร่วมกับ Vector Search และ SubsetGuard RBAC บนข้อมูลจริง 301 ลีด / 123 โครงการ",
      en: "Applies structured procurement-style evaluation logic to solve LLM hallucinations — combining 4 deterministic Code Bots (Zone, Transit, Price, Options) with pgvector search and SubsetGuard RBAC across 301 leads & 123 projects.",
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
  {
    id: "meal-recommend",
    number: "04",
    name: "MealRecommend AI",
    category: {
      th: "HealthTech · GPS Clinical Nutrition AI",
      en: "HealthTech · GPS Clinical Nutrition AI",
    },
    badge: {
      th: "ใช้งานจริง · OCR ผลเลือด & GPS",
      en: "Live App · Lab OCR & GPS",
    },
    tagline: {
      th: "AI แนะนำร้านอาหารจริงใกล้พิกัด GPS และเมนูปลอดภัยตามผลตรวจเลือด/โรคประจำตัว พร้อมโหมดทำทานเอง ส่งต่อ GrabFood / LINE MAN / Maps",
      en: "GPS nearby restaurant & health-safe menu advisor tailored to BP, HbA1c, labs & chronic conditions — with Cook at Home, GrabFood & Maps",
    },
    problem: {
      th: "ผู้ที่มีโรคประจำตัว (เบาหวาน ความดันสูง ไขมัน โรคไต เก๊าท์ กรดไหลย้อน) มักไม่รู้ว่ามื้อนี้ควรทานร้านไหนและสั่งปรับสูตรอย่างไร ระบบนำค่าผลตรวจสุขภาพ (รองรับ OCR อ่านใบตรวจเลือดไทย/อังกฤษ) มาจับคู่กับร้านอาหารจริงรอบพิกัด GPS พร้อมสัญลักษณ์ช่องทาง GrabFood / LINE MAN / Dine-in และโหมดทำอาหารทานเองจากของในตู้เย็น",
      en: "People managing diabetes, hypertension, dyslipidemia, CKD, gout, or GERD struggle to pick safe everyday meals. MealRecommend AI combines lab values (with Thai/English OCR) with live GPS restaurant discovery, honest GrabFood/LINE MAN/Dine-in badges, copyable order-adjustment notes, and a Cook at Home fridge-recipe fallback.",
    },
    architecture: {
      th: "FastAPI + React/Vite + PostgreSQL · Tesseract OCR (TH+EN) อ่านใบผลตรวจสุขภาพ · Google Places / OpenStreetMap GPS + แผนที่ Leaflet แยกสีตามความปลอดภัย · Crowd-Verified Platform Status + Mobile QR Code + บันทึกมื้อและงบโซเดียม/น้ำตาลรายวัน",
      en: "FastAPI + React/Vite + PostgreSQL · Tesseract OCR (TH+EN) lab slip extraction · Google Places / OpenStreetMap GPS + color-coded Leaflet map · Crowd-verified Grab/LINE MAN/Dine-in status + Mobile QR + daily sodium/sugar budget tracker",
    },
    href: "https://meal-recommend-production.up.railway.app",
    supportsLangQuery: false,
    embeddable: true,
    stack: [
      "FastAPI & PostgreSQL",
      "React + Leaflet Map",
      "Tesseract OCR (TH/EN)",
      "Clinical Nutrition Engine",
      "GPS + Grab/Maps",
      "PDPA Compliant",
    ],
    trySteps: {
      th: [
        "กรอกอีเมล (พร้อมยินยอม PDPA) และใส่ข้อมูลโรคประจำตัว/ผลเลือด (หรืออัปโหลดใบตรวจเลือด OCR)",
        "เปิดแท็บ '2. ร้านใกล้ตัว' กดใช้ GPS หรือเลือกย่าน (เช่น สีลม/อารีย์) เพื่อดูแผนที่ร้านและเมนูปลอดภัย + ปุ่มคัดลอก Note สั่ง Grab",
        "ลองกด 'ทำอาหารทานเองที่บ้าน' พิมพ์ของในตู้เย็น หรือกด 'QR มือถือ' เพื่อสแกนเปิด Grab / Google Maps บนมือถือ",
      ],
      en: [
        "Sign in with email (PDPA & medical disclaimer) and enter conditions/labs or upload a lab report via OCR",
        "Open '2. Nearby Radar', use live GPS or pick an area to inspect color-coded map pins, safe dishes & copyable Grab order notes",
        "Try '3. Cook at Home' with fridge ingredients or click 'Phone QR' to scan GrabFood / Google Maps onto mobile",
      ],
    },
  },
  {
    id: "home-design",
    number: "05",
    name: "BaanEng CAD AI",
    category: {
      th: "Arch & Structural CAD · AutoCAD DXF",
      en: "Arch & Structural CAD · AutoCAD DXF",
    },
    badge: {
      th: "ใช้งานจริง · คำนวณโครงสร้าง & Export .dxf",
      en: "Live CAD · Structural, MEP & .dxf",
    },
    tagline: {
      th: "ออกแบบบ้านตามหลักวิศวกรรมและสถาปัตยกรรม (โฉนด OCR, ทิศแดด-ลม-น้ำท่วม, เสาเข็ม, โครงสร้าง, ไฟฟ้า) แก้ไขแบบสดและ Export ไฟล์ AutoCAD (.dxf)",
      en: "Engineering & architectural home designer (Chanote OCR, sun/monsoon/flood, piles, structure, electrical) with live CAD editor & AutoCAD (.dxf) export",
    },
    problem: {
      th: "เจ้าของบ้านและผู้รับเหมามักเริ่มวางแผนบ้านโดยไม่มีแบบโครงสร้างเบื้องต้นที่สอดคล้องกับขนาดที่ดิน กฎหมายระยะร่น สภาพดิน น้ำท่วม และงบประมาณ ระบบนี้ช่วยวิเคราะห์ครบตั้งแต่โฉนด ทิศลมมรสุม เสาเข็ม-เสา-คาน-หลังคา ระบบไฟฟ้าที่ไม่ตัดโครงสร้าง และส่งออกไฟล์ AutoCAD (.dxf) แยกเลเยอร์มาตรฐานพร้อม BOQ",
      en: "Homeowners and builders often plan homes without preliminary engineering aligned to lot setbacks, soil, flood levels, and budget. BaanEng CAD AI unifies Chanote OCR, monsoon/flood elevation, EIT column/beam/pile sizing, structural-aligned electrical layout, live blueprint editing, and multi-layer AutoCAD (.dxf) + BOQ export.",
    },
    architecture: {
      th: "FastAPI + React/Vite + PostgreSQL · Tesseract OCR (TH+EN) อ่านโฉนด · กฎกระทรวงฯ 55 (ระยะร่น/OSR) · คำนวณโหลดเสา-คาน-เสาเข็ม-หลังคา (EIT) + ตารางโหลดตู้ไฟ MDB · Interactive Blueprint Editor · ezdxf ส่งออก AutoCAD R2010+ (.dxf) สเกล 1:1",
      en: "FastAPI + React/Vite + PostgreSQL · Bilingual Chanote OCR · Thai Building Code Reg. 55 setbacks/OSR · EIT tributary column/pile/beam/roof sizing + MDB Panel Load Schedule · Interactive SVG CAD Editor · ezdxf R2010+ 1:1 metric AutoCAD (.dxf) exporter",
    },
    href: "https://home-design-ai-production.up.railway.app",
    supportsLangQuery: false,
    embeddable: true,
    stack: [
      "FastAPI & PostgreSQL",
      "AutoCAD DXF (ezdxf)",
      "EIT Structural Engine",
      "MEP Electrical Plan",
      "Chanote OCR (TH/EN)",
      "Interactive CAD UI",
    ],
    trySteps: {
      th: [
        "อัปโหลดโฉนด (OCR) หรือกรอกขนาดที่ดิน หมุนเข็มทิศทิศเหนือ และเลือกสภาพอากาศ (เช่น น้ำท่วมทุกปี / ลมมรสุมตะวันออก)",
        "เลือกสไตล์บ้าน จำนวนชั้น พื้นที่ใช้สอย งบประมาณ และจำนวนห้อง จากนั้นกด 'คำนวณวิศวกรรม & สร้างแบบ CAD'",
        "สลับดูและแก้ไขแบบทั้ง 4 มุมมอง (สถาปัตย์ / เสาเข็ม-โครงสร้าง / รูปตัดน้ำท่วม / ไฟฟ้า) แล้วกด 'ดาวน์โหลด AutoCAD (.dxf)' และ BOQ",
      ],
      en: [
        "Upload a land survey (OCR) or enter lot dimensions, rotate True North, and set flood/monsoon/soil conditions",
        "Select architectural style, stories, usable area, budget & room counts, then click 'Run Engineering & Generate CAD'",
        "Inspect & edit all 4 CAD layers (Arch / Piles & Structure / Roof & Flood Section / Electrical), then export AutoCAD (.dxf) & BOQ",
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
    eyebrow: "SUPPLY CHAIN & PROCUREMENT · AI TRANSFORMATION",
    role: "Vittaya Lertbuasin · ผู้เชี่ยวชาญ Supply Chain ที่แปลงกระบวนการทำงานสู่ AI Application",
    headline: "22 ปีในงาน Supply Chain และจัดซื้อจัดจ้าง — แปลงปัญหาหน้างานจริงสู่ AI Application",
    sub: "ประสบการณ์บริหารพอร์ตจัดซื้อกว่า USD 1.5M+/ปี โลจิสติกส์ข้ามแดน และยกระดับ OTD สู่ 95% พร้อมทักษะการแปลงคอขวดหน้างานให้เป็นแอปพลิเคชัน AI & ERP ที่ใช้งานได้จริง — กดลองใช้งานทั้ง 5 ระบบได้ทันที",
    stat1Num: "22 ปี",
    stat1Label: "Supply Chain & จัดซื้อจัดจ้าง",
    stat2Num: "USD 1.5M+",
    stat2Label: "พอร์ตจัดซื้อ/ปี · ลดต้นทุน 12–15%",
    stat3Num: "Ops → AI",
    stat3Label: "5 แอปพลิเคชันจริงพร้อมทดสอบ",
    ctaProducts: "ทดลองเล่นทั้ง 5 แอปพลิเคชัน",
    ctaAbout: "เกี่ยวกับผม & ใบรับรอง",
    ctaLinkedin: "LinkedIn",
    ctaContact: "ติดต่อโดยตรง",
    sectionEyebrow: "SUPPLY CHAIN TO AI APPLICATIONS",
    sectionTitle: "5 แอปพลิเคชันจริงที่แปลงจากโจทย์หน้างาน",
    sectionLead:
      "พิสูจน์การทำงานจริงจากการนำความเข้าใจ Supply Chain และกระบวนการองค์กร มาออกแบบและ Transform เป็นระบบ ERP, AI Search และ Real-Time Web App ที่เปิดคลิกทดสอบได้ทันที",
    openLive: "เปิดใช้งานระบบจริง ↗",
    detailsGuide: "รายละเอียด & คู่มือทดสอบ",
    productsPageEyebrow: "SUPPLY CHAIN TO AI APPLICATIONS · PORTFOLIO",
    productsPageTitle: "จากปัญหาหน้างานจริง สู่แอปพลิเคชัน AI พร้อมใช้งาน",
    productsPageLead:
      "พัฒนาจากประสบการณ์ตรง 22 ปีในสาย Supply Chain, จัดซื้อจัดจ้าง และปฏิบัติการองค์กร เพื่อแสดงให้เห็นการแปลง Workflow จริงเป็นระบบ ERP, AI Matching และ Real-Time App — กดเปิดเล่นได้ทันทีไม่ต้องล็อกอิน",
    labelProblem: "โจทย์หน้างาน & การ Transform",
    labelArchitecture: "สถาปัตยกรรมระบบ",
    labelTrySteps: "ลองทดสอบใน 30 วินาที",
    previewInline: "เปิดพรีวิวในหน้านี้",
    closePreview: "ปิดพรีวิว",
    openNewTab: "เปิดแท็บเต็มจอ ↗",
  },
  en: {
    eyebrow: "SUPPLY CHAIN LEADER · AI APPLICATION TRANSFORMATION",
    role: "Vittaya Lertbuasin · Supply Chain & Procurement Specialist → AI Applications",
    headline: "22 years leading Supply Chain & Procurement — transforming operations into AI applications.",
    sub: "From managing USD 1.5M+ annual procurement portfolios, 95% supplier OTD, and cross-border logistics to turning real operational bottlenecks into working AI & ERP applications. Test all 5 live apps below.",
    stat1Num: "22 yrs",
    stat1Label: "Supply Chain & Procurement",
    stat2Num: "USD 1.5M+",
    stat2Label: "Annual Spend · 12–15% Saved",
    stat3Num: "Ops → AI",
    stat3Label: "5 Live AI & Workflow Apps",
    ctaProducts: "Test 5 Live Applications",
    ctaAbout: "About Me & Credentials",
    ctaLinkedin: "LinkedIn",
    ctaContact: "Direct Contact",
    sectionEyebrow: "OPERATIONS TRANSFORMED INTO LIVE APPS",
    sectionTitle: "5 Live Applications Built from Real Workflows",
    sectionLead:
      "Demonstrating how 22 years of hands-on Supply Chain & Procurement discipline translates directly into deployed ERP, deterministic AI, and real-time web applications.",
    openLive: "Open Live App ↗",
    detailsGuide: "Workflow & Test Guide",
    productsPageEyebrow: "SUPPLY CHAIN TO AI APPLICATIONS · PORTFOLIO",
    productsPageTitle: "From Operational Bottlenecks to Working AI Applications",
    productsPageLead:
      "Grounded in 22 years of Supply Chain, Procurement, and cross-border logistics — showcasing how domain expertise drives practical ERP automation, structured AI retrieval, and real-time tools open for instant testing.",
    labelProblem: "Operational Problem & Transformation",
    labelArchitecture: "Application Architecture",
    labelTrySteps: "30-Second Reviewer Guide",
    previewInline: "Preview Here",
    closePreview: "Close Preview",
    openNewTab: "Open Full Screen ↗",
  },
};
