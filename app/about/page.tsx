import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "About Me — Vittaya Lertbuasin | IN Z",
  description:
    "22 years in Operations, Supply Chain & Procurement — AWS & AI certifications, WES ECA Canadian Master's Equivalency, and production AI systems.",
};

export default function AboutPage() {
  return (
    <main className="page page-scroll">
      <div className="bg bg-soft" aria-hidden="true" />
      <SiteNav />
      <AboutContent />
      <div className="about-footer-wrap">
        <SiteFooter />
      </div>
    </main>
  );
}
