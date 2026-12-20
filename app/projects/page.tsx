import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import { CtaBanner, PageHero } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Software, SaaS, AI, WordPress and mobile app projects built by our team.",
};

export default async function ProjectsPage() {
  const { projects, projectsPage, home, site } = await getSiteContent();

  return (
    <main id="main-content">
      <PageHero eyebrow={projectsPage.heroEyebrow} intro={projectsPage.heroIntro} title={projectsPage.heroTitle} />
      <section className="section">
        <div className="container">
          <PortfolioGrid projects={projects} />
        </div>
      </section>
      <CtaBanner description={home.ctaDescription} eyebrow="Your project could be next" title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
