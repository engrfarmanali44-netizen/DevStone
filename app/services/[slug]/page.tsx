import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { FaqList, PageHero, ProjectCard, SectionHeading } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await getSiteContent();
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service not found" };
  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const { services, projects, processSteps, faqs, contactPage } = await getSiteContent();
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const related = projects.filter((project) => project.category === service.title).slice(0, 3);
  const matchingOption =
    contactPage.serviceOptions.find((option) =>
      option.toLowerCase().includes(service.title.toLowerCase().split(" ")[0]),
    ) ?? "";

  return (
    <main id="main-content">
      <PageHero eyebrow={service.title} intro={service.description} title={service.headline}>
        <div className="hero-actions">
          <Link className="button button-primary button-lg" href="#enquire">
            Get a free estimate <Icon name="arrow" size={18} />
          </Link>
          <Link className="button button-ghost button-lg" href="/projects">
            See our work
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split-layout">
          <div>
            <SectionHeading
              description={service.summary}
              eyebrow="What we deliver"
              title={`Everything included in our ${service.title.toLowerCase()} service.`}
            />
          </div>
          <ul className="feature-tiles">
            {service.features.map((feature) => (
              <li key={feature}>
                <Icon name="check" size={22} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.technologies.length ? (
        <section className="section section-tint section-compact">
          <div className="container">
            <SectionHeading align="center" eyebrow="Technology" title="Tools we use for this work." />
            <ul className="tech-chips tech-chips-lg">
              {service.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section section-dark">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <SectionHeading align="center" eyebrow="How it works" title="From first call to launch." tone="dark" />
          <ol className="process-timeline">
            {processSteps.map((step) => (
              <li key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-duration">{step.duration}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length ? (
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Related work" title={`${service.title} projects.`} />
            <div className="project-grid">
              {related.map((project) => (
                <ProjectCard index={projects.indexOf(project)} key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {faqs.length ? (
        <section className="section section-tint">
          <div className="container faq-layout">
            <SectionHeading eyebrow="Questions" title="Common questions." />
            <FaqList faqs={faqs.slice(0, 5)} />
          </div>
        </section>
      ) : null}

      <section className="section" id="enquire">
        <div className="container narrow">
          <div className="form-card form-card-light">
            <h2>Start your {service.title.toLowerCase()} project</h2>
            <p>{contactPage.formDescription}</p>
            <ContactForm
              budgetOptions={contactPage.budgetOptions}
              defaultService={matchingOption}
              serviceOptions={contactPage.serviceOptions}
              submitLabel={contactPage.submitLabel}
              successMessage={contactPage.successMessage}
            />
          </div>
        </div>
      </section>

      <nav aria-label="Other services" className="container more-links">
        <span className="mini-label">Other services</span>
        <div>
          {services
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <Link href={`/services/${item.slug}`} key={item.slug}>
                <Icon name={item.icon} size={18} /> {item.title}
              </Link>
            ))}
        </div>
      </nav>
    </main>
  );
}
