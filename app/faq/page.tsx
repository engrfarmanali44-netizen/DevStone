import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBanner, FaqList, PageHero } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about cost, timelines, ownership and working with us.",
};

export default async function FaqPage() {
  const { faqs, faqPage, home, site } = await getSiteContent();

  return (
    <main id="main-content">
      <PageHero eyebrow={faqPage.heroEyebrow} intro={faqPage.heroIntro} title={faqPage.heroTitle} />
      <section className="section">
        <div className="container faq-layout">
          <aside className="faq-aside">
            <span className="commitment-icon">
              <Icon name="chat" size={24} />
            </span>
            <h2>Still have a question?</h2>
            <p>Every project is different. Ask us anything — we usually reply within one working day.</p>
            <Link className="button button-primary" href="/contact">
              Contact our team <Icon name="arrow" size={17} />
            </Link>
          </aside>
          <FaqList faqs={faqs} />
        </div>
      </section>
      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
