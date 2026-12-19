import type { AuthLang } from "@/lib/auth-i18n";
import type { ContactChannel } from "@/lib/contact";
import type { ProductModel } from "@/lib/product-models";

export type SiteCopy = {
  nav: {
    home: string;
    about: string;
    products: string;
    demo: string;
    contact: string;
    signIn: string;
    account: string;
  };
  productsMenu: {
    whiteLabel: string;
    license: string;
    saas: string;
  };
  contactMenu: {
    chat: string;
    customerService: string;
    support: string;
  };
  footer: {
    terms: string;
    privacy: string;
    cookies: string;
  };
  cookies: {
    title: string;
    body: string;
    privacyLink: string;
    accept: string;
    reject: string;
    essential: string;
    customizeTitle: string;
    customizeBody: string;
    prefEssential: string;
    prefEssentialDesc: string;
    prefAnalytics: string;
    prefAnalyticsDesc: string;
    prefMarketing: string;
    prefMarketingDesc: string;
    alwaysOn: string;
    back: string;
    save: string;
    close: string;
  };
  home: {
    brand: string;
    tagline: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    motto: string;
    whoTitle: string;
    whoP1: string;
    whoQuote: string;
    whoP2: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyP3: string;
    storyP4: string;
    storyBullets: string[];
    rippleTitle: string;
    rippleLead: string;
    rippleItems: { title: string; body: string }[];
    missionTitle: string;
    missionLead: string;
    pillars: { title: string; lines: string[] }[];
    whyTitle: string;
    whyItems: { title: string; body: string }[];
    visionTitle: string;
    visionLead: string;
    visionItems: string[];
    closeTitle: string;
    closeLead: string;
    signoff: string;
    contactCta: string;
  };
  contact: {
    eyebrow: string;
    lead: string;
    channels: Record<ContactChannel, string>;
    sendingTo: string;
    email: string;
    name: string;
    namePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    sendAnother: string;
    errEmail: string;
    errMessage: string;
    errGeneric: string;
  };
  products: {
    label: string;
    lead: string;
    models: Record<ProductModel, { label: string; title: string; lead: string }>;
  };
  productCard: {
    description: string;
    subscribe: string;
    earlyBird: string;
    regular: string;
    openCatalog: string;
  };
  productDetail: {
    back: string;
    catalog: string;
    manual: string;
    manualTitle: string;
    manualLoading: string;
    manualMissing: string;
    closeManual: string;
    usage: string;
    yourPackage: string;
    signInSignUp: string;
    pay: string;
  };
  legal: {
    termsEyebrow: string;
    termsTitle: string;
    privacyEyebrow: string;
    privacyTitle: string;
    originalNote: string;
  };
  account: {
    trialBadge: string;
    trialNote: string;
    ssoNote: string;
    openFail: string;
    buyPackage: string;
    paidBadge: string;
  };
  pay: {
    eyebrow: string;
    title: string;
    lead: string;
    signInFirst: string;
    product: string;
    package: string;
    method: string;
    promptpay: string;
    card: string;
    payNow: string;
    paying: string;
    vatNote: string;
    subtotal: string;
    vat: string;
    total: string;
    scanQr: string;
    waiting: string;
    success: string;
    openAccount: string;
    notConfigured: string;
    mailNotConfigured: string;
    belowMin: string;
    cardName: string;
    cardNumber: string;
    cardExpiry: string;
    cardCvc: string;
    errGeneric: string;
    monthlyNote: string;
    yearNote: string;
    oneTimeNote: string;
    model: string;
    quoteOnly: string;
    quoteNote: string;
    contactSales: string;
    promptpayMax: string;
    omiseClosed: string;
    omiseClosedNote: string;
    goTransfer: string;
    transfer: string;
    transferNote: string;
    uploadSlip: string;
    sendSlip: string;
    sendingSlip: string;
    slipReceived: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    branch: string;
    copyAccount: string;
    copied: string;
    slipRequired: string;
    slipTooBig: string;
    slipType: string;
    bankMissing: string;
  };
  payNotify: {
    eyebrow: string;
    title: string;
    lead: string;
    name: string;
    email: string;
    product: string;
    package: string;
    model: string;
    uploadSlip: string;
    send: string;
    sending: string;
    waitingTitle: string;
    waitingLead: string;
    errName: string;
    errEmail: string;
    errSlip: string;
    errGeneric: string;
    total: string;
    mailNotConfigured: string;
    bankName: string;
    accountName: string;
    accountNumber: string;
    copyAccount: string;
    copied: string;
    bankMissing: string;
    scanQr: string;
  };
};

export const SITE_COPY: Record<AuthLang, SiteCopy> = {
  th: {
    nav: {
      home: "หน้าแรก",
      about: "เกี่ยวกับเรา",
      products: "ผลิตภัณฑ์",
      demo: "ทดลองใช้",
      contact: "ติดต่อ",
      signIn: "เข้าสู่ระบบ / สมัคร",
      account: "บัญชีของฉัน",
    },
    productsMenu: {
      whiteLabel: "White Label",
      license: "License",
      saas: "SaaS",
    },
    contactMenu: {
      chat: "แชท",
      customerService: "ลูกค้าสัมพันธ์",
      support: "ซัพพอร์ต",
    },
    footer: {
      terms: "ข้อกำหนดและการสนับสนุน",
      privacy: "ความเป็นส่วนตัวและนโยบาย",
      cookies: "ตั้งค่าคุกกี้",
    },
    cookies: {
      title: "การใช้งานคุกกี้",
      body:
        "เราใช้คุกกี้เพื่อให้เว็บไซต์ทำงานได้ และอาจใช้เพื่อวิเคราะห์การใช้งานหรือการตลาด กรุณาเลือกความยินยอมของคุณ",
      privacyLink: "นโยบายความเป็นส่วนตัว",
      accept: "Accept all",
      reject: "Reject all",
      essential: "Only necessary",
      customizeTitle: "เลือกประเภทคุกกี้",
      customizeBody:
        "คุกกี้ที่จำเป็นเปิดอยู่เสมอ คุณสามารถเลือกเปิดหรือปิดประเภทอื่นได้",
      prefEssential: "จำเป็น",
      prefEssentialDesc: "ต้องใช้เพื่อให้เว็บไซต์ทำงาน เช่น เข้าสู่ระบบและความปลอดภัย",
      prefAnalytics: "วิเคราะห์",
      prefAnalyticsDesc: "ช่วยให้เราเข้าใจการใช้งานเว็บเพื่อปรับปรุงประสบการณ์",
      prefMarketing: "การตลาด",
      prefMarketingDesc: "ใช้เพื่อแสดงเนื้อหาหรือโฆษณาที่เกี่ยวข้องมากขึ้น",
      alwaysOn: "เปิดเสมอ",
      back: "ย้อนกลับ",
      save: "บันทึกการตั้งค่า",
      close: "ปิด",
    },
    home: {
      brand: "IN Z",
      tagline: "AI Transform and SaaS",
    },
    about: {
      eyebrow: "เกี่ยวกับ IN Z",
      title: "จากหยดน้ำสู่คลื่นแห่งการเปลี่ยนแปลง",
      lead:
        "IN Z เป็นแพลตฟอร์มที่ขับเคลื่อนด้วย AI เพื่อช่วยให้คุณคืนสมดุลให้ชีวิต เราเชื่อว่าการเปลี่ยนแปลงเล็กๆ สามารถสร้างผลกระทบใหญ่ได้ — เหมือนหยดน้ำที่ทำให้เกิดระลอกบนผิวน้ำ",
      motto: "จัดการความคิด · ควบคุมเวลา · ปลดล็อกศักยภาพ",
      whoTitle: "เราคือใคร",
      whoP1:
        "ในโลกที่ข้อมูลล้น ความเร่งรีบ และความไม่สมดุล IN Z เกิดจากคำถามง่ายๆ:",
      whoQuote: "ถ้า AI ทำให้ชีวิตง่ายขึ้นได้ ทำไมมันถึงรู้สึกซับซ้อนขึ้น?",
      whoP2:
        "เราเชื่อว่าเทคโนโลยีที่ดีไม่ควรเพิ่มภาระ — แต่ควรช่วยคืนสมดุลให้ชีวิตคุณ",
      storyTitle: "เรื่องราวของเรา",
      storyP1:
        "เรามีเครื่องมือ AI มากมาย แต่ชีวิตไม่ได้ง่ายขึ้น แอปมากขึ้น แต่เวลาน้อยลง ข้อมูลมากขึ้น แต่ตัดสินใจยากขึ้น",
      storyP2: "เราถามตัวเอง: AI ควรทำให้ชีวิตดีขึ้น ไม่ใช่ซับซ้อนขึ้น — ใช่ไหม?",
      storyP3: "นั่นคือจุดเริ่มต้นของ IN Z",
      storyP4: "เราสร้างแพลตฟอร์มที่:",
      storyBullets: [
        "ไม่ได้บอกให้คุณทำทุกอย่าง แต่ช่วยให้เลือกสิ่งที่สำคัญ",
        "ไม่ได้เพิ่มงาน แต่ลดภาระ",
        "ไม่ได้ซับซ้อน แต่เรียบง่ายและทรงพลัง",
      ],
      rippleTitle: "เอฟเฟกต์ระลอกคลื่น",
      rippleLead:
        "เหมือนหยดน้ำตกลงบนผิวน้ำนิ่ง แล้วเกิดระลอกขยายออกไป — IN Z เชื่อว่าการเปลี่ยนแปลงเล็กๆ ในชีวิตประจำวันสามารถสร้างผลกระทบใหญ่ได้",
      rippleItems: [
        { title: "หยดน้ำ", body: "การตัดสินใจเล็กๆ ที่คุณทำวันนี้" },
        { title: "ระลอกคลื่น", body: "ผลลัพธ์ที่แผ่ขยายไปทุกมิติของชีวิต" },
        { title: "สมดุล", body: "เป้าหมายสูงสุดที่เราช่วยคุณไปถึง" },
      ],
      missionTitle: "พันธกิจ",
      missionLead: "เราพัฒนาเครื่องมือ AI ที่ช่วยให้คุณสร้างสมดุลในชีวิต",
      pillars: [
        {
          title: "จัดการความคิด",
          lines: [
            "ดึงข้อมูลสำคัญจากข้อมูลที่ซับซ้อน",
            "เปลี่ยนไอเดียเป็นแผนที่ลงมือได้",
            "ตัดสินใจได้เร็วและแม่นยำขึ้น",
          ],
        },
        {
          title: "ควบคุมเวลา",
          lines: [
            "ลดงานซ้ำที่ไม่จำเป็น",
            "โฟกัสสิ่งที่สำคัญจริงๆ",
            "สร้างพื้นที่ให้สิ่งที่คุณรัก",
          ],
        },
        {
          title: "ปลดล็อกศักยภาพ",
          lines: [
            "เรียนรู้และพัฒนาอย่างต่อเนื่อง",
            "ค้นมุมมองใหม่ผ่าน AI",
            "เติบโตไปพร้อมเทคโนโลยี",
          ],
        },
      ],
      whyTitle: "ทำไมต้อง IN Z",
      whyItems: [
        {
          title: "ไม่ใช่แค่เครื่องมือ AI",
          body: "เราเป็นพาร์ทเนอร์ด้านสมดุล ที่เข้าใจว่าชีวิตมีมากกว่างาน",
        },
        {
          title: "ไม่ซับซ้อน",
          body: "ทุกฟีเจอร์ออกแบบให้ง่าย และใช้ได้จริงในชีวิตประจำวัน",
        },
        {
          title: "เติบโตไปกับคุณ",
          body: "AI ของเราเรียนรู้จากคุณ เพื่อแนะนำที่ตรงตัวมากขึ้นเรื่อยๆ",
        },
      ],
      visionTitle: "วิสัยทัศน์",
      visionLead: "เราฝันถึงโลกที่:",
      visionItems: [
        "ทุกคนเข้าถึง AI ได้ง่าย ไม่ว่าจะอยู่ที่ไหน",
        "เทคโนโลยีสร้างสมดุล ไม่ทำลายสมดุล",
        "การเปลี่ยนแปลงเล็กๆ นำไปสู่ผลลัพธ์ใหญ่",
      ],
      closeTitle: "หนึ่งหยด ผลกระทบไร้ขอบเขต",
      closeLead:
        "IN Z ไม่ใช่แค่ผลิตภัณฑ์ — แต่เป็นขบวนการ เริ่มวันนี้ สร้างระลอกของคุณเอง",
      signoff: "IN Z — Balance Your Life with AI",
      contactCta: "ติดต่อเรา",
    },
    contact: {
      eyebrow: "ติดต่อ",
      lead: "ฝากอีเมลและข้อความไว้ เราจะติดต่อกลับที่อีเมลที่คุณให้ไว้",
      channels: {
        "customer-service": "Vittaya Lertbuasin",
        support: "Vittaya Lertbuasin",
      },
      sendingTo: "ส่งถึง",
      email: "อีเมลของคุณ",
      name: "ชื่อของคุณ",
      namePlaceholder: "ไม่บังคับ",
      message: "ข้อความ",
      messagePlaceholder: "ต้องการให้ช่วยเรื่องอะไร?",
      send: "ส่งอีเมล",
      sending: "กำลังส่ง…",
      success: "ส่งข้อความแล้ว เราจะตอบกลับทางอีเมลโดยเร็ว",
      sendAnother: "ส่งข้อความอีกครั้ง",
      errEmail: "กรุณากรอกอีเมลที่ถูกต้อง",
      errMessage: "กรุณากรอกข้อความ",
      errGeneric: "ส่งอีเมลไม่สำเร็จ กรุณาลองใหม่ภายหลัง",
    },
    products: {
      label: "ผลิตภัณฑ์",
      lead: "เลือกวิธีทำงานกับ IN Z — White Label, License หรือ SaaS",
      models: {
        "white-label": {
          label: "White Label",
          title: "White Label",
          lead:
            "รีแบรนด์บนเครื่องแยก Agency ไม่รวมซอร์สโรงงาน Enterprise IP คือโอนซอร์สและกรรมสิทธิ์",
        },
        license: {
          label: "License",
          title: "License",
          lead:
            "เครื่องแยกบนโดเมนคุณแบบ Shopify — โปรแกรมอยู่คลาวด์ IN Z บังคับโควตาที่ฝั่งเรา LLM เป็น BYOK ไม่ใช่โรงงานให้โหลด รีแบรนด์เต็มคือ White Label",
        },
        saas: {
          label: "SaaS",
          title: "SaaS",
          lead:
            "สมัครใช้ผลิตภัณฑ์คลาวด์ของ IN Z — เริ่มจาก tier ฟรีเมื่อมี แล้วขยายเป็นรายเดือนหรือรายปี พร้อมโฮสต์และการอัปเดตต่อเนื่อง",
        },
      },
    },
    productCard: {
      description: "รายละเอียด",
      subscribe: "สมัครใช้งาน",
      earlyBird: "Early Bird",
      regular: "ราคาปกติ",
      openCatalog: "แคตตาล็อก",
    },
    productDetail: {
      back: "กลับไปผลิตภัณฑ์",
      catalog: "แคตตาล็อก",
      manual: "ดูคู่มือ",
      manualTitle: "คู่มือ {name}",
      manualLoading: "กำลังโหลดคู่มือ…",
      manualMissing: "ยังไม่มีคู่มือสำหรับผลิตภัณฑ์นี้",
      closeManual: "ปิด",
      usage: "วิธีใช้งาน",
      yourPackage: "แพ็กเกจของคุณ",
      signInSignUp: "เข้าสู่ระบบ / สมัคร",
      pay: "ชำระเงิน",
    },
    legal: {
      termsEyebrow: "กฎหมาย",
      termsTitle: "ข้อกำหนดและการสนับสนุน",
      privacyEyebrow: "กฎหมาย",
      privacyTitle: "ความเป็นส่วนตัวและนโยบาย",
      originalNote:
        "เอกสารฉบับภาษาอังกฤษเป็นต้นฉบับทางกฎหมาย — เนื้อหาด้านล่างแสดงเป็นภาษาอังกฤษ",
    },
    account: {
      trialBadge: "ทดลอง · ไม่มีรายได้",
      trialNote:
        "บัญชีทดลองใช้ฟรี — เปิดได้เฉพาะ product ที่ได้รับสิทธิ์ และไม่ก่อให้เกิดรายได้",
      ssoNote:
        "Sign in ที่ IN Z ครั้งเดียว — เปิด product แล้วระบบพาเข้าพร้อมสิทธิ์อัตโนมัติ",
      openFail: "เปิด product ไม่สำเร็จ",
      buyPackage: "ซื้อแพ็กเกจ",
      paidBadge: "ชำระแล้ว",
    },
    pay: {
      eyebrow: "ชำระเงิน",
      title: "จ่ายที่ IN Z ครั้งเดียว",
      lead: "เลือกผลิตภัณฑ์และแพ็กเกจ ชำระผ่าน PromptPay บัตร หรือโอนเงินแล้วอัปโหลดสลิป แล้วสิทธิ์จะถูกบันทึกใน Atlas และส่งไปยังผลิตภัณฑ์นั้น โดยใช้อีเมลบัญชี IN Z เป็นรหัสอ้างอิง",
      signInFirst: "เข้าสู่ระบบก่อนชำระเงิน",
      product: "ผลิตภัณฑ์",
      package: "แพ็กเกจ",
      method: "วิธีจ่าย",
      promptpay: "PromptPay",
      card: "บัตร",
      payNow: "ชำระเงิน",
      paying: "กำลังสร้างรายการ…",
      vatNote: "ราคาไม่รวม VAT 7% — ยอดที่ชาร์จรวม VAT แล้ว",
      subtotal: "ราคาก่อน VAT",
      vat: "VAT 7%",
      total: "ยอดชำระ",
      scanQr: "สแกน QR PromptPay เพื่อจ่าย",
      waiting: "รอการชำระ…",
      success: "ชำระสำเร็จ — สิทธิ์ถูกส่งไป Atlas และผลิตภัณฑ์แล้ว",
      openAccount: "เปิดแพ็กเกจของคุณ",
      notConfigured: "ยังไม่ได้ตั้งค่า Omise บนเซิร์ฟเวอร์ — ใส่ OMISE_SECRET_KEY และ OMISE_PUBLIC_KEY หรือใช้โอนเงิน",
      mailNotConfigured: "ยังไม่ได้ตั้งค่าอีเมลบนเซิร์ฟเวอร์ — ไม่สามารถรับสลิปได้จนกว่าจะใส่ RESEND_API_KEY หรือ SMTP",
      belowMin: "แพ็กเกจนี้ต่ำกว่าขั้นต่ำของ Omise (฿20) — โอนเงินแล้วอัปโหลดสลิป หรือเลือกแผนอื่น",
      cardName: "ชื่อบนบัตร",
      cardNumber: "เลขบัตร",
      cardExpiry: "หมดอายุ MM/YY",
      cardCvc: "CVC",
      errGeneric: "ชำระเงินไม่สำเร็จ",
      monthlyNote: "ชำระงวดแรกที่นี่ — ต่ออายุรอบถัดไปที่หน้าเดียวกัน",
      yearNote: "ชำระปีแรกที่นี่ — ต่ออายุรอบปีถัดไปที่หน้าเดียวกัน License คือเครื่องแยกบนโดเมนคุณ ไม่ใช่ไฟล์โรงงานให้โหลด",
      oneTimeNote: "ซื้อขาดครั้งเดียว — Agency คือเครื่องแยกแบรนด์คุณ (เอนจินอยู่กับ IN Z) Enterprise IP ทีมส่งมอบซอร์ส",
      model: "โมเดล",
      quoteOnly: "ติดต่อขอใบเสนอราคา",
      quoteNote: "แพ็กเกจนี้ยังไม่มีราคาคงที่บนหน้าจ่าย — ติดต่อฝ่ายขายเพื่อออกใบเสนอราคา แล้วชำระผ่านหน้านี้หรือโอนตามใบแจ้งหนี้",
      contactSales: "ติดต่อฝ่ายขาย",
      promptpayMax: "ยอดนี้เกินเพดาน PromptPay ฿2,000,000 — ใช้บัตร หรือโอนเงินแล้วอัปโหลดสลิปที่หน้านี้",
      omiseClosed: "Under construction",
      omiseClosedNote: "PromptPay และบัตรยังไม่เปิดรับเงินจริง — ชำระด้วยการโอนเงินแล้วอัปโหลดสลิป",
      goTransfer: "ชำระด้วยการโอนเงิน",
      transfer: "โอนเงิน",
      transferNote: "โอนตามยอดรวมด้านบน แล้วอัปโหลดสลิป เลขาจะแจ้งทาง Telegram เพื่ออนุมัติก่อนเปิดสิทธิ์ใน Atlas",
      uploadSlip: "อัปโหลดสลิป (รูปหรือ PDF สูงสุด 4 MB)",
      sendSlip: "ส่งสลิป",
      sendingSlip: "กำลังส่งสลิป…",
      slipReceived: "รับสลิปแล้ว — เลขาจะแจ้งทาง Telegram เพื่ออนุมัติ แล้วนำสิทธิ์เข้า Atlas",
      bankName: "ธนาคาร",
      accountName: "ชื่อบัญชี",
      accountNumber: "เลขที่บัญชี",
      branch: "สาขา",
      copyAccount: "คัดลอกเลขบัญชี",
      copied: "คัดลอกแล้ว",
      slipRequired: "กรุณาแนบสลิปโอนเงิน",
      slipTooBig: "ไฟล์ใหญ่เกิน 4 MB",
      slipType: "ใช้ได้เฉพาะ JPG PNG WEBP หรือ PDF",
      bankMissing: "ยังไม่ได้ตั้งเลขบัญชีบนเซิร์ฟเวอร์ — ส่งสลิปมาได้ ทีมจะยืนยันกับคุณทางอีเมล",
    },
    payNotify: {
      eyebrow: "แจ้งชำระเงิน",
      title: "แจ้งการชำระเงิน",
      lead: "โอนเงินแล้วกรอกชื่อ อีเมล ผลิตภัณฑ์ แพ็กเกจ และอัปโหลดสลิป ระบบจะส่งให้เลขายืนยันก่อนเปิดสิทธิ์",
      name: "ชื่อ",
      email: "อีเมล",
      product: "ผลิตภัณฑ์",
      package: "แพ็กเกจที่ซื้อ",
      model: "โมเดล",
      uploadSlip: "อัปโหลดสลิป (รูปหรือ PDF สูงสุด 4 MB)",
      send: "ส่ง",
      sending: "กำลังส่ง…",
      waitingTitle: "รอยืนยันการชำระ",
      waitingLead: "ได้รับสลิปแล้ว เลขาจะตรวจสอบแล้วยืนยันทาง Telegram ก่อนเปิดแพ็กเกจ",
      errName: "กรุณากรอกชื่อ",
      errEmail: "กรุณากรอกอีเมลที่ถูกต้อง",
      errSlip: "กรุณาแนบสลิปโอนเงิน",
      errGeneric: "ส่งไม่สำเร็จ กรุณาลองใหม่",
      total: "ยอดที่โอน",
      mailNotConfigured: "ยังไม่ได้ตั้งค่าอีเมลบนเซิร์ฟเวอร์ — ยังส่งสลิปไม่ได้",
      bankName: "ธนาคาร",
      accountName: "ชื่อบัญชี",
      accountNumber: "เลขที่บัญชี",
      copyAccount: "คัดลอกเลขบัญชี",
      copied: "คัดลอกแล้ว",
      bankMissing: "ยังไม่ได้ตั้งเลขบัญชีบนเซิร์ฟเวอร์ — โอนตามที่ทีมแจ้งไว้แล้วส่งสลิปได้",
      scanQr: "สแกน QR เพื่อโอนเข้าบัญชี",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      products: "Products",
      demo: "Demo",
      contact: "Contact",
      signIn: "Sign In / Sign Up",
      account: "My account",
    },
    productsMenu: {
      whiteLabel: "White Label",
      license: "License",
      saas: "SaaS",
    },
    contactMenu: {
      chat: "Chat",
      customerService: "Customer Service",
      support: "Support",
    },
    footer: {
      terms: "Term and Support",
      privacy: "Privacy and Policy",
      cookies: "Cookie settings",
    },
    cookies: {
      title: "Cookie consent",
      body:
        "We use cookies to make this site work, and may use cookies for analytics or marketing. Please choose your preference.",
      privacyLink: "Privacy Policy",
      accept: "Accept all",
      reject: "Reject all",
      essential: "Only necessary",
      customizeTitle: "Cookie preferences",
      customizeBody:
        "Essential cookies stay on. You can turn other categories on or off.",
      prefEssential: "Essential",
      prefEssentialDesc: "Required for the site to work — sign-in, security, and basic features.",
      prefAnalytics: "Analytics",
      prefAnalyticsDesc: "Helps us understand how the site is used so we can improve it.",
      prefMarketing: "Marketing",
      prefMarketingDesc: "Used to show more relevant content or ads.",
      alwaysOn: "Always on",
      back: "Back",
      save: "Save preferences",
      close: "Close",
    },
    home: {
      brand: "IN Z",
      tagline: "AI Transform and SaaS",
    },
    about: {
      eyebrow: "About IN Z",
      title: "From a drop to waves of change",
      lead:
        "IN Z is an AI-powered platform that helps you restore balance to your life. We believe small changes can create massive impact—like a drop of water creating ripples across a pond.",
      motto: "Manage Your Mind · Control Your Time · Unlock Your Potential",
      whoTitle: "Who we are",
      whoP1:
        "In a world overflowing with information, constant rush, and imbalance, IN Z was born from a simple question:",
      whoQuote: "If AI can make our lives easier, why does it feel more complicated?",
      whoP2:
        "We believe that good technology shouldn't add burden—it should restore balance to your life.",
      storyTitle: "Our story",
      storyP1:
        "We had countless AI tools, but life didn't get easier. More apps, but less time. More data, but harder decisions.",
      storyP2: "We asked ourselves: AI should make life better, not more complex—right?",
      storyP3: "That's how IN Z was born.",
      storyP4: "We built a platform that:",
      storyBullets: [
        "Doesn't tell you to do everything, but helps you choose what matters",
        "Doesn't add work, but reduces burden",
        "Isn't complicated, but simple yet powerful",
      ],
      rippleTitle: "The ripple effect",
      rippleLead:
        "Like a drop of water falling onto a still surface, creating expanding ripples—IN Z believes that small changes in daily life can create massive impact.",
      rippleItems: [
        { title: "The Drop", body: "Small decisions you make today" },
        {
          title: "The Ripples",
          body: "Results that expand across every dimension of life",
        },
        { title: "Balance", body: "The ultimate goal we help you achieve" },
      ],
      missionTitle: "Mission",
      missionLead: "We develop AI-powered tools that help you balance your life.",
      pillars: [
        {
          title: "Manage Your Mind",
          lines: [
            "Extract key insights from complex information",
            "Transform ideas into actionable plans",
            "Make faster and more accurate decisions",
          ],
        },
        {
          title: "Control Your Time",
          lines: [
            "Reduce unnecessary repetitive tasks",
            "Focus on what truly matters",
            "Create space for what you love",
          ],
        },
        {
          title: "Unlock Your Potential",
          lines: [
            "Learn and develop continuously",
            "Discover new perspectives through AI",
            "Grow alongside technology",
          ],
        },
      ],
      whyTitle: "Why IN Z",
      whyItems: [
        {
          title: "Not just AI tools",
          body: "we're your balance partner who understands that life is more than work.",
        },
        {
          title: "Not complicated",
          body: "every feature is designed for simplicity and real-world usability.",
        },
        {
          title: "We grow with you",
          body: "our AI learns from you to provide increasingly personalized recommendations.",
        },
      ],
      visionTitle: "Vision",
      visionLead: "We dream of a world where:",
      visionItems: [
        "Everyone can access AI easily, no matter where they are",
        "Technology creates balance, not destroys it",
        "Small changes lead to big results",
      ],
      closeTitle: "One drop, infinite impact",
      closeLead:
        "IN Z isn't just a product—it's a movement. Start today. Create your own ripple.",
      signoff: "IN Z — Balance Your Life with AI",
      contactCta: "Contact us",
    },
    contact: {
      eyebrow: "Contact",
      lead: "Leave your email and message. We'll get back to you at the address you provide.",
      channels: {
        "customer-service": "Vittaya Lertbuasin",
        support: "Vittaya Lertbuasin",
      },
      sendingTo: "Sending to",
      email: "Your email",
      name: "Your name",
      namePlaceholder: "Optional",
      message: "Message",
      messagePlaceholder: "How can we help?",
      send: "Send email",
      sending: "Sending…",
      success: "Message sent. We'll reply to your email soon.",
      sendAnother: "Send another message",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please enter a message.",
      errGeneric: "Could not send email. Please try again later.",
    },
    products: {
      label: "Products",
      lead: "Choose how you want to work with IN Z — White Label, License, or SaaS.",
      models: {
        "white-label": {
          label: "White Label",
          title: "White Label",
          lead:
            "Your brand on a dedicated tenant. Agency White Label does not include the factory source. Enterprise IP is the source-and-ownership transfer.",
        },
        license: {
          label: "License",
          title: "License",
          lead:
            "Like Shopify: your domain, software on IN Z cloud. Dedicated tenant, quota enforced by us, BYOK for LLM. Not a downloadable factory. Full rebrand is White Label.",
        },
        saas: {
          label: "SaaS",
          title: "SaaS",
          lead:
            "Subscribe to IN Z cloud products — start with free tiers where available, then scale on monthly or annual plans with hosted access and ongoing updates.",
        },
      },
    },
    productCard: {
      description: "Description",
      subscribe: "Subscribe",
      earlyBird: "Early Bird",
      regular: "Regular",
      openCatalog: "Catalog",
    },
    productDetail: {
      back: "Back to products",
      catalog: "Catalog",
      manual: "View manual",
      manualTitle: "{name} manual",
      manualLoading: "Loading manual…",
      manualMissing: "No manual is available for this product yet.",
      closeManual: "Close",
      usage: "How to use",
      yourPackage: "Your package",
      signInSignUp: "Sign in / Sign up",
      pay: "Pay",
    },
    legal: {
      termsEyebrow: "Legal",
      termsTitle: "Term and Support",
      privacyEyebrow: "Legal",
      privacyTitle: "Privacy and Policy",
      originalNote: "The English text below is the governing legal version.",
    },
    account: {
      trialBadge: "Trial · non-revenue",
      trialNote:
        "Complimentary trial — only entitled products open, and usage does not generate revenue.",
      ssoNote:
        "Sign in once at IN Z — opening a product hands off your access automatically.",
      openFail: "Could not open product",
      buyPackage: "Buy a package",
      paidBadge: "Paid",
    },
    pay: {
      eyebrow: "Checkout",
      title: "Pay once at IN Z",
      lead: "Pick a product and package, pay with PromptPay, card, or bank transfer with a slip upload. We record the entitlement in Atlas and send it to that product. Your IN Z account email is the reference.",
      signInFirst: "Sign in before paying",
      product: "Product",
      package: "Package",
      method: "Payment method",
      promptpay: "PromptPay",
      card: "Card",
      payNow: "Pay",
      paying: "Creating charge…",
      vatNote: "Listed prices exclude VAT 7% — the charged total includes VAT.",
      subtotal: "Subtotal",
      vat: "VAT 7%",
      total: "Total",
      scanQr: "Scan the PromptPay QR to pay",
      waiting: "Waiting for payment…",
      success: "Paid — entitlement sent to Atlas and the product",
      openAccount: "Open your package",
      notConfigured: "Omise is not configured — set OMISE_SECRET_KEY and OMISE_PUBLIC_KEY, or pay by bank transfer",
      mailNotConfigured: "Mail is not configured — slip upload needs RESEND_API_KEY or SMTP on the server",
      belowMin: "This package is below Omise’s ฿20 minimum — transfer and upload a slip, or pick another plan",
      cardName: "Name on card",
      cardNumber: "Card number",
      cardExpiry: "Expiry MM/YY",
      cardCvc: "CVC",
      errGeneric: "Payment failed",
      monthlyNote: "This charges the first period — renew from this page for the next cycle",
      yearNote: "This charges the first year — renew from this page for the next year. License is a dedicated instance on your domain, not a factory download.",
      oneTimeNote: "One-time purchase — Agency is a branded dedicated tenant (engine stays with IN Z). Enterprise IP is source delivered by the team.",
      model: "Model",
      quoteOnly: "Contact for quote",
      quoteNote: "This package has no fixed public price yet — contact sales for a quote, then pay here or by bank transfer against the invoice",
      contactSales: "Contact sales",
      promptpayMax: "This amount is above the PromptPay ฿2,000,000 cap — pay by card, or transfer and upload a slip on this page",
      omiseClosed: "Under construction",
      omiseClosedNote: "PromptPay and card are not taking live payments yet — pay by bank transfer and upload a slip",
      goTransfer: "Pay by bank transfer",
      transfer: "Bank transfer",
      transferNote: "Transfer the total above, then upload the slip. The secretary will ask for approval on Telegram before Atlas grants the package.",
      uploadSlip: "Upload slip (image or PDF, max 4 MB)",
      sendSlip: "Send slip",
      sendingSlip: "Sending slip…",
      slipReceived: "Slip received — the secretary will ping Telegram for approval, then Atlas grants the package",
      bankName: "Bank",
      accountName: "Account name",
      accountNumber: "Account number",
      branch: "Branch",
      copyAccount: "Copy account number",
      copied: "Copied",
      slipRequired: "Please attach a transfer slip",
      slipTooBig: "File is larger than 4 MB",
      slipType: "Use JPG, PNG, WEBP, or PDF",
      bankMissing: "Bank details are not set on the server yet — you can still send a slip and the team will confirm by email",
    },
    payNotify: {
      eyebrow: "Payment notice",
      title: "Notify payment",
      lead: "After you transfer, enter your name, email, product, package, and upload the slip. The secretary confirms it before the package is granted.",
      name: "Name",
      email: "Email",
      product: "Product",
      package: "Package purchased",
      model: "Model",
      uploadSlip: "Upload slip (image or PDF, max 4 MB)",
      send: "Submit",
      sending: "Sending…",
      waitingTitle: "Waiting for payment confirmation",
      waitingLead: "We received the slip. The secretary will check it on Telegram before opening the package.",
      errName: "Please enter your name",
      errEmail: "Please enter a valid email",
      errSlip: "Please attach a transfer slip",
      errGeneric: "Could not send. Please try again.",
      total: "Amount transferred",
      mailNotConfigured: "Mail is not configured on the server — slip upload is unavailable",
      bankName: "Bank",
      accountName: "Account name",
      accountNumber: "Account number",
      copyAccount: "Copy account number",
      copied: "Copied",
      bankMissing: "Bank details are not set on the server yet — transfer as instructed, then send the slip",
      scanQr: "Scan the QR to transfer",
    },
  },
};
