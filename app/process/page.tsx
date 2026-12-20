import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero, SectionHeading } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Our process",
  description: "How we take your project from idea to launch, step by step.",
};

export default async function ProcessPage() {
  const { processSteps, processPage, commitments, home, site } = await getSiteContent();

  return (
    <main id="main-content">
      <PageHero eyebrow={processPage.heroEyebrow} intro={processPage.heroIntro} title={processPage.heroTitle} />
      <section className="section">
        <div className="container">
          <ol className="process-steps">
            {processSteps.map((step) => (
              <li key={step.number}>
                <div className="process-step-marker">
                  <span>{step.number}</span>
                </div>
                <div className="process-step-card">
                  <div className="process-step-head">
                    <h2>{step.title}</h2>
                    {step.duration ? <span className="tag">{step.duration}</span> : null}
                  </div>
                  <p>{step.description}</p>
                  {step.deliverables ? (
                    <p className="process-deliverable">
                      <Icon name="check" size={18} /> <strong>You get:</strong> {step.deliverables}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <SectionHeading description={home.whyDescription} eyebrow={home.whyEyebrow} title={home.whyTitle} />
          <div className="commitment-grid">
            {commitments.map((item) => (
              <article className="commitment-card" key={item.title}>
                <span className="commitment-icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
