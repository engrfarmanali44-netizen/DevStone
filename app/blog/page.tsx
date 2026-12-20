/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero, formatDate } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Insights",
  description: "Guides and insights on software development, SaaS, AI, WordPress and mobile apps.",
};

export default async function BlogPage() {
  const { blogPosts, blogPage, home, site } = await getSiteContent();
  const posts = blogPosts.filter((post) => post.published).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main id="main-content">
      <PageHero eyebrow={blogPage.heroEyebrow} intro={blogPage.heroIntro} title={blogPage.heroTitle} />
      <section className="section">
        <div className="container">
          {posts.length ? (
            <div className="blog-grid">
              {posts.map((post, index) => (
                <Link className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
                  <div className={`blog-cover variant-${index % 4}`}>
                    {post.cover ? <img alt="" loading="lazy" src={post.cover} /> : <span>{post.category}</span>}
                  </div>
                  <div className="blog-card-body">
                    <p className="blog-meta">
                      {post.category ? <span className="tag">{post.category}</span> : null}
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </p>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <span className="card-link">
                      Read article <Icon name="arrow" size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="empty-note">New articles are coming soon.</p>
          )}
        </div>
      </section>
      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
