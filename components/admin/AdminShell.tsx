"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { signOutAdmin } from "@/app/admin/actions";
import { Icon } from "@/components/Icon";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { adminSections } from "@/lib/adminSections";

const groups = ["Website", "Content", "Homepage blocks"] as const;

export default function AdminShell({
  children,
  name,
  logo,
  email,
  mode,
  newLeads,
}: {
  children: ReactNode;
  name: string;
  logo: string;
  email: string;
  mode: "local" | "supabase";
  newLeads: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = (href: string, exact = false) =>
    `admin-nav-link${(exact ? pathname === href : pathname.startsWith(href)) ? " is-active" : ""}`;

  return (
    <div className="admin-app">
      <aside className={`admin-sidebar${open ? " is-open" : ""}`}>
        <div className="admin-sidebar-brand">
          <Logo logo={logo} name={name} />
          <span className="admin-tag">Admin</span>
        </div>
        <nav aria-label="Admin navigation" className="admin-nav">
          <Link className={linkClass("/admin", true)} href="/admin">
            <Icon name="dashboard" size={19} /> Dashboard
          </Link>
          <Link className={linkClass("/admin/leads")} href="/admin/leads">
            <Icon name="inbox" size={19} /> Leads
            {newLeads ? <span className="admin-badge">{newLeads}</span> : null}
          </Link>
          {groups.map((group) => (
            <div className="admin-nav-group" key={group}>
              <p>{group}</p>
              {adminSections
                .filter((section) => section.group === group)
                .map((section) => (
                  <Link
                    className={linkClass(`/admin/content/${section.id}`)}
                    href={`/admin/content/${section.id}`}
                    key={section.id}
                  >
                    <Icon name={section.icon} size={19} /> {section.label}
                  </Link>
                ))}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <a className="admin-nav-link" href="/" rel="noreferrer" target="_blank">
            <Icon name="external" size={19} /> View website
          </a>
          <form action={signOutAdmin}>
            <button className="admin-nav-link" type="submit">
              <Icon name="logout" size={19} /> {mode === "local" ? "Exit admin" : "Sign out"}
            </button>
          </form>
        </div>
      </aside>
      {open ? <button aria-label="Close menu" className="admin-scrim" onClick={() => setOpen(false)} type="button" /> : null}

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            aria-label="Open menu"
            className="admin-menu-toggle"
            onClick={() => setOpen(true)}
            type="button"
          >
            <Icon name="menu" size={22} />
          </button>
          {mode === "local" ? (
            <p className="admin-mode-banner">
              <strong>Local development mode.</strong> Changes are saved to files in <code>data/</code> on this
              computer. Connect Supabase before you deploy — see SUPABASE_SETUP.md.
            </p>
          ) : (
            <span />
          )}
          <span className="admin-topbar-right">
            <ThemeToggle className="theme-toggle admin-theme-toggle" />
            <span className="admin-user">
              <span className="admin-user-avatar">{email.slice(0, 1).toUpperCase()}</span>
              <span className="admin-user-email">{email}</span>
            </span>
          </span>
        </header>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
