/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { FaqList, ProjectCard, SectionHeading } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export default async function Home() {
  const content = await getSiteContent();
  const {
    home,
    site,
    services,
    projects,
    processSteps,
    commitments,
    outcomes,
    engagementModels,
    techStack,
    testimonials,
    faqs,
    contactPage,
  } = content;

  const featured = (projects.some((p) => p.featured) ? projects.filter((p) => p.featured) : projects).slice(0, 3);
  const whatsappNumber = site.whatsapp.replace(/[^\d]/g, "");

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="hero-badge">
              <span className="pulse-dot" /> {home.badge}
            </p>
            <h1>
              {home.titleStart} <span className="gradient-text">{home.titleAccent}</span>
            </h1>
            <p className="hero-description">{home.description}</p>
            <div className="hero-actions">
              <Link className="button button-primary button-lg" href="/contact">
                {home.primaryCta} <Icon name="arrow" size={18} />
              </Link>
              <Link className="button button-ghost button-lg" href="/projects">
                {home.secondaryCta}
              </Link>
            </div>
            {home.heroStats.length ? (
              <dl className="hero-stats">
                {home.heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="code-card">
              <div className="code-card-top">
                <i />
                <i />
                <i />
                <span>app/platform.ts</span>
              </div>
              <pre>
                <code>
                  <span className="tk-k">const</span> <span className="tk-v">product</span> = <span className="tk-k">await</span>{" "}
                  <span className="tk-f">build</span>({"{"}
                  {"\n"}  idea: <span className="tk-s">&quot;your vision&quot;</span>,
                  {"\n"}  stack: [<span className="tk-s">&quot;web&quot;</span>, <span className="tk-s">&quot;mobile&quot;</span>, <span className="tk-s">&quot;ai&quot;</span>],
                  {"\n"}  quality: <span className="tk-s">&quot;production&quot;</span>,
                  {"\n"}  owner: <span className="tk-s">&quot;you&quot;</span>,
                  {"\n"}{"}"});
                  {"\n"}
                  {"\n"}<span className="tk-f">launch</span>(product); <span className="tk-c">// 🚀 on time</span>
                </code>
              </pre>
            </div>
            <div className="metric-card">
              <span className="metric-label">Sprint progress</span>
              <strong>92%</strong>
              <span className="metric-bar">
                <i />
              </span>
              <span className="metric-foot">
                <Icon name="check" size={14} /> Demo ready this week
              </span>
            </div>
            <div className="float-chip chip-a">
              <Icon name="ai" size={18} /> AI features
            </div>
            <div className="float-chip chip-b">
              <Icon name="mobile" size={18} /> iOS &amp; Android
            </div>
            <div className="float-chip chip-c">
              <Icon name="shield" size={18} /> You own the code
            </div>
          </div>
        </div>
      </section>

      {/* Trust ribbon */}
      {home.trustPoints.length ? (
        <section aria-label="Our commitments" className="trust-ribbon">
          <div className="ribbon-track">
            {[...home.trustPoints, ...home.trustPoints].map((point, index) => (
              <span aria-hidden={index >= home.trustPoints.length} key={`${point}-${index}`}>
                <Icon name="check" size={18} /> {point}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {/* Outcomes */}
      {outcomes.length ? (
        <section className="section">
          <div className="container">
            <SectionHeading
              accent={home.outcomesAccent}
              description={home.outcomesDescription}
              eyebrow={home.outcomesEyebrow}
              title={home.outcomesTitle}
            />
            <div className="outcome-list">
              {outcomes.map((item) => (
                <article className="outcome-row" key={item.situation}>
                  <div className="outcome-stat">
                    <strong>{item.stat}</strong>
                    <span>{item.statLabel}</span>
                  </div>
                  <div className="outcome-situation">
                    <span className="mini-label">Where you are</span>
                    <p>{item.situation}</p>
                  </div>
                  <div className="outcome-result">
                    <span className="mini-label">What you get</span>
                    <p>{item.outcome}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="inline-cta">
              <Link className="button button-primary" href="/contact">
                Tell us where you are <Icon name="arrow" size={17} />
              </Link>
              <p>Free 30-minute call. You'll leave knowing the likely cost and timeline.</p>
            </div>
          </div>
        </section>
      ) : null}

      {/* Services */}
      <section className="section section-tint" id="services">
        <div className="container">
          <SectionHeading
            align="center"
            description={home.servicesDescription}
            eyebrow={home.servicesEyebrow}
            title={home.servicesTitle}
          />
          <div className="service-grid">
            {services.map((service, index) => (
              <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <Icon name={service.icon} size={26} />
                  </span>
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul className="check-list">
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <span className="card-link">
                  Learn more <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      {featured.length ? (
        <section className="section">
          <div className="container">
            <div className="heading-row">
              <SectionHeading
                description={home.projectsDescription}
                eyebrow={home.projectsEyebrow}
                title={home.projectsTitle}
              />
              <Link className="button button-outline" href="/projects">
                View all work <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="project-grid">
              {featured.map((project) => (
                <ProjectCard index={projects.indexOf(project)} key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Process */}
      <section className="section section-dark">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container">
          <SectionHeading
            align="center"
            description={home.processDescription}
            eyebrow={home.processEyebrow}
            title={home.processTitle}
            tone="dark"
          />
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
          <div className="center-row">
            <Link className="button button-ghost" href="/process">
              See our full process <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container">
          <SectionHeading description={home.whyDescription} eyebrow={home.whyEyebrow} title={home.whyTitle} />
          <div className="commitment-grid">
            {commitments.map((item) => (
              <article className="commitment-card" key={item.title}>
                <span className="commitment-icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      {techStack.length ? (
        <section className="section section-tint">
          <div className="container">
            <SectionHeading align="center" eyebrow={home.techEyebrow} title={home.techTitle} />
            <div className="tech-grid">
              {techStack.map((group) => (
                <div className="tech-group" key={group.group}>
                  <h3>{group.group}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Testimonials */}
      {testimonials.length ? (
        <section className="section">
          <div className="container">
            <SectionHeading align="center" eyebrow={home.testimonialsEyebrow} title={home.testimonialsTitle} />
            <div className="testimonial-grid">
              {testimonials.map((item, index) => (
                <figure className="testimonial-card" key={`${item.name}-${index}`}>
                  <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: Number(item.rating) || 5 }).map((_, star) => (
                      <Icon key={star} name="star" size={17} />
                    ))}
                  </div>
                  <blockquote>“{item.quote}”</blockquote>
                  <figcaption>
                    {item.photo ? (
                      <img alt="" className="avatar" src={item.photo} />
                    ) : (
                      <span className="avatar avatar-initials">{item.name.slice(0, 1)}</span>
                    )}
                    <span>
                      <strong>{item.name}</strong>
                      <small>{[item.role, item.company].filter(Boolean).join(", ")}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Engagement models */}
      {engagementModels.length ? (
        <section className="section section-tint">
          <div className="container">
            <SectionHeading
              align="center"
              description={home.engagementDescription}
              eyebrow={home.engagementEyebrow}
              title={home.engagementTitle}
            />
            <div className="engagement-grid">
              {engagementModels.map((model) => (
                <article className={`engagement-card${model.highlighted ? " is-highlighted" : ""}`} key={model.name}>
                  {model.highlighted ? <span className="popular-badge">Most popular</span> : null}
                  <h3>{model.name}</h3>
                  <p className="engagement-tagline">{model.tagline}</p>
                  <p>{model.description}</p>
                  <ul className="check-list">
                    {model.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <Link
                    className={`button ${model.highlighted ? "button-primary" : "button-outline"} button-block`}
                    href="/contact"
                  >
                    {model.ctaLabel} <Icon name="arrow" size={17} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {faqs.length ? (
        <section className="section">
          <div className="container faq-layout">
            <div>
              <SectionHeading description={home.faqDescription} eyebrow={home.faqEyebrow} title={home.faqTitle} />
              <Link className="button button-outline" href="/faq">
                All questions <Icon name="arrow" size={17} />
              </Link>
            </div>
            <FaqList faqs={faqs.slice(0, 6)} />
          </div>
        </section>
      ) : null}

      {/* Contact */}
      <section className="section section-dark contact-band" id="contact">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container contact-layout">
          <div className="contact-intro">
            <SectionHeading
              description={home.ctaDescription}
              eyebrow={home.ctaEyebrow}
              title={home.ctaTitle}
              tone="dark"
            />
            <ul className="contact-points">
              <li>
                <Icon name="check" size={20} /> Reply within one working day
              </li>
              <li>
                <Icon name="lock" size={20} /> NDA available on request
              </li>
              <li>
                <Icon name="clock" size={20} /> Free 30-minute consultation
              </li>
            </ul>
            <div className="contact-direct">
              {site.email ? (
                <a href={`mailto:${site.email}`}>
                  <Icon name="mail" size={18} /> {site.email}
                </a>
              ) : null}
              {whatsappNumber ? (
                <a href={`https://wa.me/${whatsappNumber}`} rel="noreferrer" target="_blank">
                  <WhatsAppIcon size={18} /> WhatsApp us
                </a>
              ) : null}
            </div>
          </div>
          <div className="form-card">
            <h3>{contactPage.formTitle}</h3>
            <p>{contactPage.formDescription}</p>
            <ContactForm
              budgetOptions={contactPage.budgetOptions}
              serviceOptions={contactPage.serviceOptions}
              submitLabel={contactPage.submitLabel}
              successMessage={contactPage.successMessage}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
