import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software, SaaS, AI, WordPress, mobile app development and UI/UX design services.",
};

export default async function ServicesPage() {
  const { services, servicesPage, home, site } = await getSiteContent();

  return (
    <main id="main-content">
      <PageHero eyebrow={servicesPage.heroEyebrow} intro={servicesPage.heroIntro} title={servicesPage.heroTitle} />
      <section className="section">
        <div className="container service-detail-list">
          {services.map((service, index) => (
            <article className="service-panel" key={service.slug}>
              <div className="service-panel-head">
                <span className="service-icon service-icon-lg">
                  <Icon name={service.icon} size={30} />
                </span>
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="service-panel-main">
                <h2>{service.title}</h2>
                <p className="service-headline">{service.headline}</p>
                <p>{service.description}</p>
                <Link className="button button-primary" href={`/services/${service.slug}`}>
                  Explore {service.title} <Icon name="arrow" size={17} />
                </Link>
              </div>
              <div className="service-panel-side">
                <span className="mini-label">What we deliver</span>
                <ul className="check-list">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
