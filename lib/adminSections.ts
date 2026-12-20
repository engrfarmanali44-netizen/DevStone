import type { IconName, SiteContent } from "@/data/siteData";

export type AdminSection = {
  id: string;
  label: string;
  group: "Website" | "Content" | "Homepage blocks";
  icon: IconName;
  description: string;
  keys: (keyof SiteContent)[];
  viewPath: string;
};

export const adminSections: AdminSection[] = [
  {
    id: "settings",
    label: "Site settings",
    group: "Website",
    icon: "layers",
    description: "Company name, logo, contact details, WhatsApp, addresses and social links.",
    keys: ["site"],
    viewPath: "/",
  },
  {
    id: "home",
    label: "Homepage",
    group: "Website",
    icon: "rocket",
    description: "Hero, statistics, trust ribbon and every section heading on the homepage.",
    keys: ["home"],
    viewPath: "/",
  },
  {
    id: "about",
    label: "About page",
    group: "Website",
    icon: "users",
    description: "Your story, mission, vision and values.",
    keys: ["about"],
    viewPath: "/about",
  },
  {
    id: "pages",
    label: "Page headers & contact form",
    group: "Website",
    icon: "design",
    description: "Hero text for inner pages, and the contact form options.",
    keys: ["servicesPage", "projectsPage", "processPage", "blogPage", "faqPage", "contactPage"],
    viewPath: "/contact",
  },
  {
    id: "services",
    label: "Services",
    group: "Content",
    icon: "code",
    description: "Each service gets a card on the homepage and its own detail page.",
    keys: ["services"],
    viewPath: "/services",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    group: "Content",
    icon: "cart",
    description: "Projects and case studies. Tick “Show on the homepage” to feature one.",
    keys: ["projects"],
    viewPath: "/projects",
  },
  {
    id: "blog",
    label: "Blog posts",
    group: "Content",
    icon: "chat",
    description: "Articles for the Insights section. Unpublished posts stay hidden.",
    keys: ["blogPosts"],
    viewPath: "/blog",
  },
  {
    id: "testimonials",
    label: "Testimonials",
    group: "Content",
    icon: "support",
    description: "Client feedback. The section stays hidden until you add one.",
    keys: ["testimonials"],
    viewPath: "/",
  },
  {
    id: "team",
    label: "Team members",
    group: "Content",
    icon: "users",
    description: "People shown on the About page. The section stays hidden until you add one.",
    keys: ["teamMembers"],
    viewPath: "/about",
  },
  {
    id: "faqs",
    label: "FAQs",
    group: "Content",
    icon: "chat",
    description: "Questions shown on the homepage and FAQ page.",
    keys: ["faqs"],
    viewPath: "/faq",
  },
  {
    id: "process",
    label: "Process steps",
    group: "Homepage blocks",
    icon: "clock",
    description: "The stages of how you work.",
    keys: ["processSteps"],
    viewPath: "/process",
  },
  {
    id: "highlights",
    label: "Outcomes & commitments",
    group: "Homepage blocks",
    icon: "shield",
    description: "The “why it's worth it” outcomes and the “why us” commitments.",
    keys: ["outcomes", "commitments"],
    viewPath: "/",
  },
  {
    id: "engagement",
    label: "Engagement models",
    group: "Homepage blocks",
    icon: "growth",
    description: "Ways clients can work with you.",
    keys: ["engagementModels"],
    viewPath: "/",
  },
  {
    id: "tech",
    label: "Technology stack",
    group: "Homepage blocks",
    icon: "saas",
    description: "Technologies grouped by area.",
    keys: ["techStack"],
    viewPath: "/",
  },
];
