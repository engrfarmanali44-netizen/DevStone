import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero, ProjectCard, ProjectVisual } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getSiteContent();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.name} — Case study`, description: project.summary };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const { projects, home, site } = await getSiteContent();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const facts = [
    { label: "Client", value: project.isConcept ? "Concept project" : project.client },
    { label: "Service", value: project.category },
    { label: "Year", value: project.year },
  ].filter((fact) => fact.value);

  return (
    <main id="main-content">
      <PageHero eyebrow={project.category} intro={project.summary} title={project.name}>
        <Link className="back-link" href="/projects">
          ← All projects
        </Link>
      </PageHero>

      <section className="section section-compact">
        <div className="container">
          <div className="case-visual">
            <ProjectVisual index={index} project={project} />
          </div>
          <dl className="case-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            {project.liveUrl ? (
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={project.liveUrl} rel="noreferrer" target="_blank">
                    Visit live site <Icon name="external" size={15} />
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {project.isConcept ? (
            <p className="concept-note">
              This is a concept project that shows how we approach this kind of product. It is not a client engagement.
            </p>
          ) : null}
        </div>
      </section>

      <section className="section section-compact">
        <div className="container case-body">
          <article>
            <span className="mini-label">01 · The challenge</span>
            <p>{project.challenge}</p>
          </article>
          <article>
            <span className="mini-label">02 · Our solution</span>
            <p>{project.solution}</p>
          </article>
          {project.results.length ? (
            <article>
              <span className="mini-label">03 · {project.isConcept ? "Key features" : "Results"}</span>
              <ul className="check-list">
                {project.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </article>
          ) : null}
          {project.technologies.length ? (
            <article>
              <span className="mini-label">Technology</span>
              <ul className="tech-chips">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>
      </section>

      {others.length ? (
        <section className="section section-tint">
          <div className="container">
            <h2 className="subheading">More projects</h2>
            <div className="project-grid">
              {others.map((item) => (
                <ProjectCard index={projects.indexOf(item)} key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner description={home.ctaDescription} eyebrow="Have a project like this?" title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
