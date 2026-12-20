"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

type NavService = { slug: string; title: string; icon: string; summary: string };

const links = [
  { href: "/projects", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
  { href: "/faq", label: "FAQ" },
];

export default function Header({
  name,
  logo,
  services,
  announcement,
}: {
  name: string;
  logo: string;
  services: NavService[];
  announcement: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {announcement ? (
        <div className="announcement">
          <div className="container">{announcement}</div>
        </div>
      ) : null}
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-bar">
          <Link aria-label={`${name} home`} className="brand" href="/">
            <Logo logo={logo} name={name} />
          </Link>

          <nav aria-label="Main navigation" className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-nav">
            <div
              className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                aria-expanded={servicesOpen}
                className={`nav-link${isActive("/services") ? " is-active" : ""}`}
                onClick={() => setServicesOpen((open) => !open)}
                type="button"
              >
                Services <Icon name="chevron" size={15} />
              </button>
              <div className="dropdown-panel">
                <div className="dropdown-grid">
                  {services.map((service) => (
                    <Link className="dropdown-item" href={`/services/${service.slug}`} key={service.slug}>
                      <span className="dropdown-icon">
                        <Icon name={service.icon} size={20} />
                      </span>
                      <span>
                        <strong>{service.title}</strong>
                        <small>{service.summary}</small>
                      </span>
                    </Link>
                  ))}
                </div>
                <Link className="dropdown-footer" href="/services">
                  View all services <Icon name="arrow" size={16} />
                </Link>
              </div>
            </div>
            {links.map((link) => (
              <Link
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`nav-link${isActive(link.href) ? " is-active" : ""}`}
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
            <Link className="button button-primary nav-mobile-cta" href="/contact">
              Contact us <Icon name="arrow" size={17} />
            </Link>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <Link className="button button-primary nav-cta" href="/contact">
              Contact us
            </Link>
            <button
              aria-controls="main-nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              <Icon name={menuOpen ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
