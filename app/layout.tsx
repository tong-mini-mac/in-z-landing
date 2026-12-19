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
  title: "Vittaya Lertbuasin — Supply Chain & AI Application Transformation | IN Z",
  description:
    "Supply Chain & Procurement Leader (22 years) transforming real operational bottlenecks into working AI applications. Test live: Universal ERP, PRISM by SRAG, and Score Board Live.",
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
