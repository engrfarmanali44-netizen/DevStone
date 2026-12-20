import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { PageHero } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Tell us about your project and get a free consultation, scope and estimate.",
};

export default async function ContactPage() {
  const { contactPage, site } = await getSiteContent();
  const whatsapp = site.whatsapp.replace(/[^\d]/g, "");

  const channels = [
    site.email && { icon: <Icon name="mail" size={22} />, label: "Email", value: site.email, href: `mailto:${site.email}` },
    site.phone && { icon: <Icon name="phone" size={22} />, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    whatsapp && { icon: <WhatsAppIcon size={22} />, label: "WhatsApp", value: site.whatsapp, href: `https://wa.me/${whatsapp}` },
    site.address && { icon: <Icon name="pin" size={22} />, label: "Office", value: site.address },
    site.secondaryAddress && { icon: <Icon name="pin" size={22} />, label: "Office", value: site.secondaryAddress },
    site.hours && { icon: <Icon name="clock" size={22} />, label: "Working hours", value: site.hours },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string; href?: string }[];

  return (
    <main id="main-content">
      <PageHero eyebrow={contactPage.heroEyebrow} intro={contactPage.heroIntro} title={contactPage.heroTitle} />
      <section className="section">
        <div className="container contact-page-layout">
          <div className="form-card form-card-light">
            <h2>{contactPage.formTitle}</h2>
            <p>{contactPage.formDescription}</p>
            <ContactForm
              budgetOptions={contactPage.budgetOptions}
              serviceOptions={contactPage.serviceOptions}
              submitLabel={contactPage.submitLabel}
              successMessage={contactPage.successMessage}
            />
          </div>
          <aside className="contact-aside">
            <h2>What happens next?</h2>
            <ol className="next-steps">
              <li>
                <span>1</span> We read your enquiry and reply within one working day.
              </li>
              <li>
                <span>2</span> A free 30-minute call to understand your goals.
              </li>
              <li>
                <span>3</span> You receive a written scope, timeline and fixed quote.
              </li>
            </ol>
            {channels.length ? (
              <ul className="channel-list">
                {channels.map((channel, index) => (
                  <li key={index}>
                    <span className="channel-icon">{channel.icon}</span>
                    <span>
                      <small>{channel.label}</small>
                      {channel.href ? (
                        <a href={channel.href} rel="noreferrer" target={channel.href.startsWith("http") ? "_blank" : undefined}>
                          {channel.value}
                        </a>
                      ) : (
                        <strong>{channel.value}</strong>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </aside>
        </div>
      </section>
    </main>
  );
}
