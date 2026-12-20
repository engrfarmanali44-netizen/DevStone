/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody, CtaBanner, formatDate } from "@/components/Sections";
import { getSiteContent } from "@/lib/siteContent";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { blogPosts } = await getSiteContent();
  const post = blogPosts.find((item) => item.slug === slug && item.published);
  if (!post) return { title: "Article not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const { blogPosts, home, site } = await getSiteContent();
  const post = blogPosts.find((item) => item.slug === slug && item.published);
  if (!post) notFound();

  const more = blogPosts.filter((item) => item.published && item.slug !== post.slug).slice(0, 3);

  return (
    <main id="main-content">
      <section className="page-hero article-hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container narrow page-hero-inner">
          <Link className="back-link" href="/blog">
            ← All insights
          </Link>
          <p className="eyebrow eyebrow-dark">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="article-meta">
            {post.author ? <span>{post.author}</span> : null}
            {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
          </p>
        </div>
      </section>
      <article className="section">
        <div className="container narrow">
          {post.cover ? <img alt="" className="article-cover" src={post.cover} /> : null}
          <p className="article-lead">{post.excerpt}</p>
          <ArticleBody body={post.body} />
        </div>
      </article>
      {more.length ? (
        <nav aria-label="More articles" className="container narrow more-links">
          <span className="mini-label">Keep reading</span>
          <div>
            {more.map((item) => (
              <Link href={`/blog/${item.slug}`} key={item.slug}>
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
      <CtaBanner description={home.ctaDescription} eyebrow={home.ctaEyebrow} title={home.ctaTitle} whatsapp={site.whatsapp} />
    </main>
  );
}
