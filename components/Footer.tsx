import Link from "next/link";
import type { SiteContent } from "@/data/siteData";
import { Icon, SocialIcon } from "@/components/Icon";
import Logo from "@/components/Logo";

const socialKeys = ["linkedin", "facebook", "instagram", "twitter", "github"] as const;

export default function Footer({
  site,
  services,
}: {
  site: SiteContent["site"];
  services: { slug: string; title: string }[];
}) {
  const socials = socialKeys.filter((key) => site[key]);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link aria-label={`${site.name} home`} href="/">
            <Logo logo={site.logo} name={site.name} />
          </Link>
          <p>{site.tagline}</p>
          {socials.length ? (
            <div className="footer-socials">
              {socials.map((key) => (
                <a aria-label={key} href={site[key]} key={key} rel="noreferrer" target="_blank">
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <p className="footer-label">Services</p>
          <ul className="footer-list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-label">Company</p>
          <ul className="footer-list">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/projects">Portfolio</Link></li>
            <li><Link href="/process">Our process</Link></li>
            <li><Link href="/blog">Insights</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Get in touch</p>
          <ul className="footer-contact">
            {site.email ? (
              <li>
                <Icon name="mail" size={18} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            ) : null}
            {site.phone ? (
              <li>
                <Icon name="phone" size={18} />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
            ) : null}
            {site.address ? (
              <li>
                <Icon name="pin" size={18} />
                <span>{site.address}</span>
              </li>
            ) : null}
            {site.secondaryAddress ? (
              <li>
                <Icon name="pin" size={18} />
                <span>{site.secondaryAddress}</span>
              </li>
            ) : null}
            {site.hours ? (
              <li>
                <Icon name="clock" size={18} />
                <span>{site.hours}</span>
              </li>
            ) : null}
          </ul>
          <Link className="button button-primary footer-cta" href="/contact">
            Start a project <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>{site.footerNote}</span>
      </div>
    </footer>
  );
}
