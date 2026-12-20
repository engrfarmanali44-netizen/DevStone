/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import type { Faq, Project } from "@/data/siteData";
import { Icon } from "@/components/Icon";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div className={`section-heading align-${align} tone-${tone}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title}
        {accent ? <span className="heading-accent"> {accent}</span> : null}
      </h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container page-hero-inner">
        <p className="eyebrow eyebrow-dark">{eyebrow}</p>
        <h1>{title}</h1>
        {intro ? <p className="page-hero-intro">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  whatsapp,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  whatsapp?: string;
}) {
  const number = whatsapp?.replace(/[^\d]/g, "");
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-glow" aria-hidden="true" />
          <div>
            <p className="eyebrow eyebrow-dark">{eyebrow}</p>
            <h2>{title}</h2>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="cta-actions">
            <Link className="button button-white" href="/contact">
              Book a free consultation <Icon name="arrow" size={18} />
            </Link>
            {number ? (
              <a className="button button-ghost" href={`https://wa.me/${number}`} rel="noreferrer" target="_blank">
                Chat on WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

const visualIcons: Record<string, string> = {
  saas: "saas",
  ai: "ai",
  wordpress: "wordpress",
  mobile: "mobile",
  design: "design",
};

function iconForCategory(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes("saas")) return visualIcons.saas;
  if (lower.includes("ai") || lower.includes("automation")) return visualIcons.ai;
  if (lower.includes("wordpress") || lower.includes("woo")) return visualIcons.wordpress;
  if (lower.includes("mobile") || lower.includes("app")) return visualIcons.mobile;
  if (lower.includes("design")) return visualIcons.design;
  return "code";
}

export function ProjectVisual({ project, index = 0 }: { project: Project; index?: number }) {
  if (project.image) {
    return (
      <div className="project-visual has-image">
        <img alt={`${project.name} preview`} loading="lazy" src={project.image} />
      </div>
    );
  }

  return (
    <div className={`project-visual variant-${index % 4}`} role="img" aria-label={`${project.name} illustration`}>
      <div className="visual-window">
        <div className="visual-chrome">
          <i />
          <i />
          <i />
        </div>
        <div className="visual-body">
          <span className="visual-icon">
            <Icon name={iconForCategory(project.category)} size={30} />
          </span>
          <strong>{project.name}</strong>
          <span className="visual-lines">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <ProjectVisual index={index} project={project} />
      <div className="project-card-body">
        <div className="project-meta">
          <span className="tag">{project.category}</span>
          {project.isConcept ? <span className="tag tag-muted">Concept</span> : null}
        </div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        {project.technologies.length ? (
          <ul className="tech-chips">
            {project.technologies.slice(0, 4).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        ) : null}
        <span className="card-link">
          View case study <Icon name="arrow" size={16} />
        </span>
      </div>
    </Link>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq-list">
      {faqs.map((faq, index) => (
        <details className="faq-item" key={`${faq.question}-${index}`} open={index === 0}>
          <summary>
            <span>{faq.question}</span>
            <span className="faq-toggle" aria-hidden="true">
              <Icon name="plus" size={18} />
            </span>
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Renders an article body: blank lines separate paragraphs, "## " starts a heading. */
export function ArticleBody({ body }: { body: string }) {
  const blocks = body
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const lines = block.split("\n");
      const result: { type: "h" | "p"; text: string }[] = [];
      let paragraph: string[] = [];
      for (const line of lines) {
        if (line.startsWith("## ")) {
          if (paragraph.length) result.push({ type: "p", text: paragraph.join(" ") });
          paragraph = [];
          result.push({ type: "h", text: line.slice(3) });
        } else if (line.trim()) {
          paragraph.push(line.trim());
        }
      }
      if (paragraph.length) result.push({ type: "p", text: paragraph.join(" ") });
      return result;
    });

  return (
    <div className="article-body">
      {blocks.map((block, index) =>
        block.type === "h" ? <h2 key={index}>{block.text}</h2> : <p key={index}>{block.text}</p>,
      )}
    </div>
  );
}

export function formatDate(date: string) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
