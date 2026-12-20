/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Icon, SocialIcon } from "@/components/Icon";
import { CtaBanner, PageHero, SectionHeading } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet the team building custom software, SaaS, AI and mobile apps for growing businesses.",
};

export default async function AboutPage() {
  const { about, home, site, teamMembers } = await getSiteContent();

  return (
    <main id="main-content">
      <PageHero eyebrow={about.heroEyebrow} intro={about.heroIntro} title={about.heroTitle} />

      <section className="section">
        <div className="container split-layout">
          <SectionHeading eyebrow={about.storyEyebrow} title={about.storyTitle} />
          <div className="prose">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {home.heroStats.length ? (
        <section className="section section-compact">
          <div className="container">
            <dl className="stat-band">
              {home.heroStats.map((stat) => (
                <div key={stat.label}>
                  <dd>{stat.value}</dd>
                  <dt>{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <section className="section section-tint">
        <div className="container mission-grid">
          <article className="mission-card">
            <span className="commitment-icon">
              <Icon name="rocket" size={24} />
            </span>
            <h2>Our mission</h2>
            <p>{about.mission}</p>
          </article>
          <article className="mission-card mission-card-dark">
            <span className="commitment-icon">
              <Icon name="growth" size={24} />
            </span>
            <h2>Our vision</h2>
            <p>{about.vision}</p>
          </article>
        </div>
      </section>

      {about.values.length ? (
        <section className="section">
          <div className="container">
            <SectionHeading align="center" eyebrow="Our values" title="What we stand for." />
            <div className="values-grid">
              {about.values.map((value, index) => (
                <article className="value-card" key={value.title}>
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {teamMembers.length ? (
        <section className="section section-tint" id="team">
          <div className="container">
            <SectionHeading
              align="center"
              description={about.teamDescription}
              eyebrow={about.teamEyebrow}
              title={about.teamTitle}
            />
            <div className="team-grid">
              {teamMembers.map((member) => (
                <article className="team-card" key={member.name}>
                  {member.photo ? (
                    <img alt={member.name} className="team-photo" loading="lazy" src={member.photo} />
                  ) : (
                    <span className="team-photo team-initials">
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  {member.bio ? <p>{member.bio}</p> : null}
                  {member.linkedin ? (
                    <a aria-label={`${member.name} on LinkedIn`} className="team-social" href={member.linkedin} rel="noreferrer" target="_blank">
                      <SocialIcon name="linkedin" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
