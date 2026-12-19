import { HomeHero } from "@/components/HomeHero";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";

export default function HomePage() {
  return (
    <main className="page page-scroll page-portfolio-home" id="home">
      <div className="bg bg-soft" aria-hidden="true" />
      <SiteNav />
      <HomeHero />
      <SiteFooter />
    </main>
  );
}
