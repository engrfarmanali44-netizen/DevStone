import { iconNames } from "@/data/siteData";

// Empty templates for new items in each collection. They are also used to fill
// in fields that older saved content does not have yet.
export const collectionTemplates: Record<string, Record<string, unknown>> = {
  services: {
    slug: "",
    title: "",
    icon: "code",
    summary: "",
    headline: "",
    description: "",
    features: [],
    technologies: [],
  },
  projects: {
    slug: "",
    name: "",
    category: "",
    client: "",
    year: "",
    summary: "",
    challenge: "",
    solution: "",
    results: [],
    technologies: [],
    image: "",
    liveUrl: "",
    featured: false,
    isConcept: false,
  },
  processSteps: { number: "", title: "", duration: "", description: "", deliverables: "" },
  commitments: { icon: "check", title: "", description: "" },
  outcomes: { stat: "", statLabel: "", situation: "", outcome: "" },
  engagementModels: {
    name: "",
    tagline: "",
    description: "",
    features: [],
    ctaLabel: "Get in touch",
    highlighted: false,
  },
  techStack: { group: "", items: [] },
  testimonials: { name: "", role: "", company: "", quote: "", rating: "5", photo: "" },
  faqs: { question: "", answer: "" },
  teamMembers: { name: "", role: "", bio: "", photo: "", linkedin: "" },
  blogPosts: {
    slug: "",
    title: "",
    category: "",
    author: "",
    date: "",
    excerpt: "",
    cover: "",
    body: "",
    published: false,
  },
  heroStats: { value: "", label: "" },
  values: { title: "", description: "" },
};

export const imageFields = new Set(["image", "photo", "cover", "logo"]);

export const longTextFields = new Set([
  "description",
  "bio",
  "answer",
  "challenge",
  "solution",
  "summary",
  "excerpt",
  "quote",
  "heroIntro",
  "seoDescription",
  "situation",
  "outcome",
  "mission",
  "vision",
  "tagline",
  "paragraphs",
  "teamDescription",
  "servicesDescription",
  "projectsDescription",
  "processDescription",
  "whyDescription",
  "engagementDescription",
  "faqDescription",
  "ctaDescription",
  "outcomesDescription",
  "formDescription",
  "successMessage",
  "address",
  "secondaryAddress",
]);

export const selectFields: Record<string, readonly string[]> = {
  icon: iconNames,
  rating: ["5", "4", "3", "2", "1"],
};

export const fieldLabels: Record<string, string> = {
  isConcept: "Concept project (shows a “Concept” badge instead of a client name)",
  featured: "Show on the homepage",
  highlighted: "Highlight this option",
  published: "Published (visible on the website)",
  liveUrl: "Live website URL",
  ctaLabel: "Button label",
  heroStats: "Hero statistics",
  trustPoints: "Trust ribbon points",
  seoDescription: "SEO description",
  whatsapp: "WhatsApp number (international format, e.g. +923001234567)",
  logo: "Logo image (leave empty to use the built-in Dev Stone mark)",
  announcement: "Announcement bar (leave empty to hide)",
  twitter: "X / Twitter URL",
  linkedin: "LinkedIn URL",
  facebook: "Facebook URL",
  instagram: "Instagram URL",
  github: "GitHub URL",
  statLabel: "Statistic label",
  serviceOptions: "Service options in the form",
  budgetOptions: "Budget options in the form",
  slug: "URL slug",
  body: "Article body",
  rating: "Rating (stars)",
  titleStart: "Title (first line)",
  titleAccent: "Title (highlighted line)",
  outcomesAccent: "Outcomes title (highlighted part)",
};

export const fieldHints: Record<string, string> = {
  slug: "Lowercase words joined by hyphens. Used in the page address.",
  body: "Separate paragraphs with a blank line. Start a line with “## ” to make a heading.",
  date: "Shown on the article and used to sort posts (newest first).",
  icon: "The icon shown on cards.",
};

export function labelFor(key: string) {
  return (
    fieldLabels[key] ??
    key
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^\w/, (letter) => letter.toUpperCase())
  );
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}
