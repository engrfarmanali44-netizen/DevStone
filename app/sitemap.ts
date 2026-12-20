import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/siteContent";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const { services, projects, blogPosts } = await getSiteContent();

  const pages = ["", "/services", "/projects", "/process", "/about", "/blog", "/faq", "/contact"];

  return [
    ...pages.map((page) => ({ url: `${base}${page}` })),
    ...services.map((service) => ({ url: `${base}/services/${service.slug}` })),
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}` })),
    ...blogPosts
      .filter((post) => post.published)
      .map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.date || undefined })),
  ];
}
