import type { Metadata, Viewport } from "next";
import { Syne, Manrope } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vittaya Lertbuasin — IN Z | Portfolio & Live Systems",
  description:
    "Domain & AI Systems Architect — 22 years in Operations & Supply Chain, building production AI systems. Test live: Universal ERP, PRISM by SRAG, and Score Board Live.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${syne.variable} ${manrope.variable}`}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
