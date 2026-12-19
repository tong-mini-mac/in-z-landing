import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "About Me — Vittaya Lertbuasin | Supply Chain & AI Application Transformation",
  description:
    "Supply Chain & Procurement Leader (22 years) capable of transforming operational bottlenecks into working AI applications — WES ECA Canadian Master's Equivalency & AWS/AI certifications.",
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
