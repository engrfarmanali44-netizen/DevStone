import Link from "next/link";
import { Icon } from "@/components/Icon";
import { listLeads } from "@/lib/leads";
import { getSiteContent } from "@/lib/siteContent";

function timeAgo(iso: string) {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 60) return `${Math.max(minutes, 1)} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default async function AdminDashboard() {
  const [content, leadsResult] = await Promise.all([
    getSiteContent(),
    listLeads()
      .then((leads) => ({ leads, error: "" }))
      .catch((error: Error) => ({ leads: [], error: error.message })),
  ]);
  const { leads, error } = leadsResult;
  const { site, services, projects, blogPosts, testimonials, teamMembers, faqs } = content;

  const newLeads = leads.filter((lead) => lead.status === "new").length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = leads.filter((lead) => new Date(lead.created_at).getTime() > weekAgo).length;

  const stats = [
    { label: "New leads", value: newLeads, icon: "inbox", href: "/admin/leads" },
    { label: "Leads this week", value: thisWeek, icon: "growth", href: "/admin/leads" },
    { label: "Services", value: services.length, icon: "code", href: "/admin/content/services" },
    { label: "Portfolio projects", value: projects.length, icon: "cart", href: "/admin/content/portfolio" },
    { label: "Published posts", value: blogPosts.filter((p) => p.published).length, icon: "chat", href: "/admin/content/blog" },
    { label: "Testimonials", value: testimonials.length, icon: "support", href: "/admin/content/testimonials" },
  ];

  const checklist = [
    { done: Boolean(site.email), label: "Add your business email", href: "/admin/content/settings" },
    { done: Boolean(site.phone || site.whatsapp), label: "Add a phone or WhatsApp number", href: "/admin/content/settings" },
    { done: Boolean(site.address), label: "Add your office address", href: "/admin/content/settings" },
    { done: Boolean(site.linkedin || site.facebook || site.instagram), label: "Link your social profiles", href: "/admin/content/settings" },
    { done: projects.some((p) => !p.isConcept), label: "Add a real client project to the portfolio", href: "/admin/content/portfolio" },
    { done: testimonials.length > 0, label: "Add client testimonials", href: "/admin/content/testimonials" },
    { done: teamMembers.length > 0, label: "Add your team members", href: "/admin/content/team" },
    { done: faqs.length >= 5, label: "Have at least five FAQs", href: "/admin/content/faqs" },
  ];
  const completed = checklist.filter((item) => item.done).length;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Welcome back</h1>
          <p>Here's what's happening with {site.name}.</p>
        </div>
        <a className="admin-btn admin-btn-outline" href="/" rel="noreferrer" target="_blank">
          <Icon name="external" size={17} /> View website
        </a>
      </div>

      {error ? (
        <p className="admin-alert">
          Could not load leads: {error}. If you just connected Supabase, run the leads migration in
          supabase/migrations.
        </p>
      ) : null}

      <div className="admin-stats">
        {stats.map((stat) => (
          <Link className="admin-stat" href={stat.href} key={stat.label}>
            <span className="admin-stat-icon">
              <Icon name={stat.icon} size={20} />
            </span>
            <span className="admin-stat-value">{stat.value}</span>
            <span className="admin-stat-label">{stat.label}</span>
          </Link>
        ))}
      </div>

      <div className="admin-columns">
        <section className="admin-card">
          <div className="admin-card-head">
            <h2>Recent enquiries</h2>
            <Link href="/admin/leads">View all</Link>
          </div>
          {leads.length ? (
            <ul className="admin-recent">
              {leads.slice(0, 6).map((lead) => (
                <li key={lead.id}>
                  <span className="admin-user-avatar">{lead.name.slice(0, 1).toUpperCase()}</span>
                  <span className="admin-recent-main">
                    <strong>{lead.name}</strong>
                    <small>{lead.service || "General enquiry"} · {lead.email}</small>
                  </span>
                  <span className={`status-pill status-${lead.status}`}>{lead.status}</span>
                  <small className="admin-muted">{timeAgo(lead.created_at)}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-empty">
              No enquiries yet. Submissions from the website contact form will appear here.
            </p>
          )}
        </section>

        <section className="admin-card">
          <div className="admin-card-head">
            <h2>Website checklist</h2>
            <span className="admin-muted">
              {completed}/{checklist.length} done
            </span>
          </div>
          <div className="admin-progress">
            <span style={{ width: `${(completed / checklist.length) * 100}%` }} />
          </div>
          <ul className="admin-checklist">
            {checklist.map((item) => (
              <li className={item.done ? "is-done" : ""} key={item.label}>
                <Icon name={item.done ? "check" : "plus"} size={18} />
                {item.done ? <span>{item.label}</span> : <Link href={item.href}>{item.label}</Link>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
