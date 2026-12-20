// Everything the public website shows lives in this one object. The admin
// panel edits it and saves it to Supabase (or, in local development without
// Supabase, to data/content.local.json). These defaults are used until the
// first save, and fill in any field that saved content is missing.

export const iconNames = [
  "code",
  "saas",
  "ai",
  "mobile",
  "wordpress",
  "design",
  "cloud",
  "cart",
  "growth",
  "shield",
  "rocket",
  "users",
  "chat",
  "layers",
  "clock",
  "check",
  "lock",
  "support",
] as const;

export type IconName = (typeof iconNames)[number];

export type Service = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  headline: string;
  description: string;
  features: string[];
  technologies: string[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  client: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  image: string;
  liveUrl: string;
  featured: boolean;
  isConcept: boolean;
};

export type ProcessStep = {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string;
};

export type Faq = { question: string; answer: string };

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: string;
  photo: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  cover: string;
  body: string;
  published: boolean;
};

export type Commitment = { icon: string; title: string; description: string };

export type Outcome = {
  stat: string;
  statLabel: string;
  situation: string;
  outcome: string;
};

export type EngagementModel = {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  ctaLabel: string;
  highlighted: boolean;
};

export type TechGroup = { group: string; items: string[] };

export type SiteContent = {
  site: {
    name: string;
    tagline: string;
    seoDescription: string;
    logo: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    secondaryAddress: string;
    hours: string;
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
    github: string;
    footerNote: string;
    announcement: string;
  };
  home: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroStats: { value: string; label: string }[];
    trustPoints: string[];
    outcomesEyebrow: string;
    outcomesTitle: string;
    outcomesAccent: string;
    outcomesDescription: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsDescription: string;
    processEyebrow: string;
    processTitle: string;
    processDescription: string;
    whyEyebrow: string;
    whyTitle: string;
    whyDescription: string;
    techEyebrow: string;
    techTitle: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    engagementEyebrow: string;
    engagementTitle: string;
    engagementDescription: string;
    faqEyebrow: string;
    faqTitle: string;
    faqDescription: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDescription: string;
  };
  about: {
    heroEyebrow: string;
    heroTitle: string;
    heroIntro: string;
    storyEyebrow: string;
    storyTitle: string;
    paragraphs: string[];
    mission: string;
    vision: string;
    values: { title: string; description: string }[];
    teamEyebrow: string;
    teamTitle: string;
    teamDescription: string;
  };
  servicesPage: { heroEyebrow: string; heroTitle: string; heroIntro: string };
  projectsPage: { heroEyebrow: string; heroTitle: string; heroIntro: string };
  processPage: { heroEyebrow: string; heroTitle: string; heroIntro: string };
  blogPage: { heroEyebrow: string; heroTitle: string; heroIntro: string };
  faqPage: { heroEyebrow: string; heroTitle: string; heroIntro: string };
  contactPage: {
    heroEyebrow: string;
    heroTitle: string;
    heroIntro: string;
    formTitle: string;
    formDescription: string;
    serviceOptions: string[];
    budgetOptions: string[];
    submitLabel: string;
    successMessage: string;
  };
  services: Service[];
  projects: Project[];
  processSteps: ProcessStep[];
  commitments: Commitment[];
  outcomes: Outcome[];
  engagementModels: EngagementModel[];
  techStack: TechGroup[];
  testimonials: Testimonial[];
  faqs: Faq[];
  teamMembers: TeamMember[];
  blogPosts: BlogPost[];
};

export const defaultSiteContent: SiteContent = {
  site: {
    name: "Dev Stone",
    tagline: "Custom software, SaaS, AI and mobile apps — designed, built and supported by one senior team.",
    seoDescription:
      "Dev Stone is a software development company building custom software, SaaS platforms, AI solutions, WordPress websites and mobile apps for startups and growing businesses.",
    logo: "",
    email: "",
    phone: "",
    whatsapp: "",
    address: "",
    secondaryAddress: "",
    hours: "Monday – Friday, 9:00 – 18:00",
    linkedin: "",
    facebook: "",
    instagram: "",
    twitter: "",
    github: "",
    footerNote: "Software agency · We build what moves your business forward.",
    announcement: "",
  },
  home: {
    badge: "Software agency · Fixed scope · You own the code",
    titleStart: "Software that ships fast",
    titleAccent: "and keeps working.",
    description:
      "We design, build and support custom software, SaaS platforms, AI features, WordPress websites and mobile apps for startups and growing businesses.",
    primaryCta: "Book a free consultation",
    secondaryCta: "See our work",
    heroStats: [
      { value: "5+", label: "Years building software" },
      { value: "100+", label: "Projects delivered" },
      { value: "20+", label: "Long-term clients" },
    ],
    trustPoints: [
      "NDA before scoping",
      "Fixed price, fixed timeline",
      "Weekly progress demos",
      "Senior engineers only",
      "100% code & IP ownership",
      "Post-launch support",
    ],
    outcomesEyebrow: "Why it's worth it",
    outcomesTitle: "You're not buying hours.",
    outcomesAccent: "You're buying a working product.",
    outcomesDescription: "Most of our clients come to us in one of these situations.",
    servicesEyebrow: "What we do",
    servicesTitle: "Every service you need. One accountable team.",
    servicesDescription:
      "Strategy, design, engineering and support under one roof — no hand-offs between vendors, no gaps in responsibility.",
    projectsEyebrow: "Portfolio",
    projectsTitle: "Work we're proud of.",
    projectsDescription:
      "A selection of products, platforms and websites our team has designed and built.",
    processEyebrow: "How we work",
    processTitle: "Five stages. No surprises.",
    processDescription:
      "A transparent process with clear deliverables at every step, so you always know what's done, what's next and what it costs.",
    whyEyebrow: "Why Dev Stone",
    whyTitle: "Commitments you can hold us to.",
    whyDescription: "Not slogans — working practices that are part of every project we take on.",
    techEyebrow: "Technology",
    techTitle: "Modern, proven tools — chosen for your project, not our habits.",
    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "What our clients say.",
    engagementEyebrow: "Ways to work with us",
    engagementTitle: "Pick the model that fits your stage.",
    engagementDescription:
      "Whether you need a fixed-scope build, an extension of your team or ongoing care, we'll set it up around your goals.",
    faqEyebrow: "Questions",
    faqTitle: "What clients ask before we start.",
    faqDescription: "Straight answers about cost, timelines and who owns what.",
    ctaEyebrow: "Have a project in mind?",
    ctaTitle: "Tell us what you're building.",
    ctaDescription:
      "Get a clear scope, a realistic timeline and a ballpark estimate — usually within two working days.",
  },
  about: {
    heroEyebrow: "About us",
    heroTitle: "A software partner that treats your product like our own.",
    heroIntro:
      "Dev Stone is a team of engineers and designers who build software businesses depend on — and stay around to keep it running.",
    storyEyebrow: "Our story",
    storyTitle: "Built on clear communication and solid engineering.",
    paragraphs: [
      "We started Dev Stone because too many businesses were being let down by missed deadlines, vague estimates and code nobody could maintain. We wanted to run an agency that does the opposite.",
      "Today we help startups and established companies plan, design, build and scale custom software, SaaS platforms, AI-powered features, WordPress websites and mobile apps.",
      "Every project gets a senior team, a fixed scope, weekly demos and full ownership of the code from day one.",
    ],
    mission:
      "To help businesses turn ideas and manual processes into reliable software that creates real value.",
    vision:
      "To be the most trusted long-term technology partner for growing businesses.",
    values: [
      { title: "Clarity", description: "Plain-language updates, written scopes and no hidden costs." },
      { title: "Craft", description: "Clean, tested, documented code that your next developer will thank you for." },
      { title: "Ownership", description: "We act like it's our product — and you own every line of it." },
      { title: "Partnership", description: "We measure success by your outcomes, not by hours billed." },
    ],
    teamEyebrow: "Our team",
    teamTitle: "The people behind the work.",
    teamDescription:
      "A focused team of product thinkers, designers and engineers who work together on every project.",
  },
  servicesPage: {
    heroEyebrow: "Services",
    heroTitle: "End-to-end software development, under one roof.",
    heroIntro:
      "From the first idea to launch and beyond — strategy, design, development and support for web, mobile, SaaS and AI products.",
  },
  projectsPage: {
    heroEyebrow: "Portfolio",
    heroTitle: "Products, platforms and websites we've built.",
    heroIntro:
      "Explore our work across custom software, SaaS, AI, WordPress and mobile app development.",
  },
  processPage: {
    heroEyebrow: "Our process",
    heroTitle: "A clear path from idea to launched product.",
    heroIntro:
      "Every engagement follows the same transparent stages, so you always know where your project stands.",
  },
  blogPage: {
    heroEyebrow: "Insights",
    heroTitle: "Notes on building better software.",
    heroIntro: "Practical guides on software, SaaS, AI and growing a digital product.",
  },
  faqPage: {
    heroEyebrow: "FAQ",
    heroTitle: "Answers before we talk.",
    heroIntro: "Everything you need to know about working with Dev Stone. Can't find your question? Just ask.",
  },
  contactPage: {
    heroEyebrow: "Contact",
    heroTitle: "Let's build something great together.",
    heroIntro:
      "Tell us about your project. We'll reply within one working day with next steps — no obligation.",
    formTitle: "Get a scope and a ballpark estimate",
    formDescription: "Share a few details and we'll come back with questions, a rough timeline and a cost range.",
    serviceOptions: [
      "Custom software development",
      "SaaS development",
      "AI & automation",
      "WordPress website",
      "Mobile app development",
      "UI/UX design",
      "Something else",
    ],
    budgetOptions: ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"],
    submitLabel: "Send my enquiry",
    successMessage: "Thank you! Your enquiry has been received — we'll be in touch within one working day.",
  },
  services: [
    {
      slug: "custom-software-development",
      title: "Custom Software Development",
      icon: "code",
      summary: "Purpose-built software that replaces spreadsheets, manual work and tools that don't fit.",
      headline: "Turn the way your business works into software that works for you.",
      description:
        "We build web applications, internal tools, customer portals, CRMs and ERPs shaped around your exact workflows — secure, scalable and easy for your team to use.",
      features: [
        "Business process automation",
        "CRM, ERP & HRMS systems",
        "Customer & partner portals",
        "Third-party API integrations",
        "Legacy system modernisation",
      ],
      technologies: ["React", "Next.js", "Node.js", "Laravel", ".NET", "PostgreSQL"],
    },
    {
      slug: "saas-development",
      title: "SaaS Development",
      icon: "saas",
      summary: "Launch and scale subscription products with multi-tenancy, billing and analytics built in.",
      headline: "From MVP to a SaaS product customers pay for every month.",
      description:
        "We design and build SaaS platforms end to end — multi-tenant architecture, subscriptions and billing, admin dashboards, analytics and the infrastructure to scale.",
      features: [
        "MVP development in weeks",
        "Multi-tenant architecture",
        "Stripe subscriptions & billing",
        "Role-based access & SSO",
        "Analytics & admin dashboards",
      ],
      technologies: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "Stripe", "AWS"],
    },
    {
      slug: "ai-development",
      title: "AI & Automation",
      icon: "ai",
      summary: "Practical AI features — assistants, document processing and automation that save real hours.",
      headline: "Automate the work that eats your team's week.",
      description:
        "We add useful AI to your product and operations: chatbots trained on your data, document extraction, AI agents and predictive models — with guardrails and human review built in.",
      features: [
        "AI chatbots & assistants",
        "RAG on your own documents",
        "AI agents & workflow automation",
        "Document & data extraction",
        "AI readiness consulting",
      ],
      technologies: ["OpenAI", "Claude", "LangChain", "Python", "Vector databases"],
    },
    {
      slug: "wordpress-development",
      title: "WordPress Development",
      icon: "wordpress",
      summary: "Fast, secure, easy-to-edit WordPress and WooCommerce websites that convert visitors.",
      headline: "A website your team can update — and your customers love using.",
      description:
        "Custom WordPress themes, WooCommerce stores, plugin development and performance tuning — built for speed, SEO and easy content management.",
      features: [
        "Custom themes & page builders",
        "WooCommerce online stores",
        "Custom plugin development",
        "Speed & Core Web Vitals optimisation",
        "Maintenance, security & backups",
      ],
      technologies: ["WordPress", "WooCommerce", "PHP", "Elementor", "ACF"],
    },
    {
      slug: "mobile-app-development",
      title: "Mobile App Development",
      icon: "mobile",
      summary: "iOS and Android apps from one codebase, ready for the App Store and Google Play.",
      headline: "Reach customers on iOS and Android without paying for two teams.",
      description:
        "Cross-platform and native mobile apps with payments, push notifications, offline support and secure login — published to both stores and supported after launch.",
      features: [
        "Flutter & React Native apps",
        "App Store & Play Store release",
        "In-app payments & subscriptions",
        "Push notifications",
        "Offline-first data sync",
      ],
      technologies: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase"],
    },
    {
      slug: "ui-ux-design",
      title: "UI/UX Design",
      icon: "design",
      summary: "Research-led product design and design systems that make software easy to use.",
      headline: "Interfaces people understand the first time they use them.",
      description:
        "User research, wireframes, clickable prototypes and polished interfaces — plus a design system so your product stays consistent as it grows.",
      features: [
        "User research & journey mapping",
        "Wireframes & clickable prototypes",
        "UI design for web & mobile",
        "Design systems",
        "Usability testing",
      ],
      technologies: ["Figma", "FigJam", "Framer", "Storybook"],
    },
  ],
  projects: [
    {
      slug: "saas-analytics-dashboard",
      name: "Insightly Analytics",
      category: "SaaS Development",
      client: "Concept project",
      year: "2026",
      summary: "A multi-tenant analytics SaaS with subscriptions, team roles and real-time dashboards.",
      challenge:
        "Growing teams needed one place to see sales, marketing and product metrics without stitching spreadsheets together every week.",
      solution:
        "A multi-tenant SaaS with data connectors, customisable dashboards, Stripe-powered subscription plans and role-based access for teams.",
      results: ["Multi-tenant architecture", "Stripe subscription billing", "Real-time dashboards"],
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
      image: "",
      liveUrl: "",
      featured: true,
      isConcept: true,
    },
    {
      slug: "ai-support-assistant",
      name: "HelpMate AI",
      category: "AI & Automation",
      client: "Concept project",
      year: "2026",
      summary: "An AI support assistant that answers customer questions from a company's own documentation.",
      challenge:
        "Support teams were answering the same questions hundreds of times a week, slowing response times for the issues that really needed a person.",
      solution:
        "A retrieval-augmented AI assistant trained on help-centre content, with confidence scoring and seamless hand-off to a human agent.",
      results: ["Answers grounded in your docs", "Human hand-off built in", "Admin analytics"],
      technologies: ["Python", "OpenAI", "Vector DB", "React"],
      image: "",
      liveUrl: "",
      featured: true,
      isConcept: true,
    },
    {
      slug: "woocommerce-fashion-store",
      name: "Urban Thread",
      category: "WordPress Development",
      client: "Concept project",
      year: "2025",
      summary: "A fast WooCommerce fashion store with a custom theme and streamlined checkout.",
      challenge:
        "A clothing brand needed an online store that looked premium, loaded fast on mobile and was simple for staff to manage.",
      solution:
        "A custom WordPress theme with WooCommerce, optimised images, one-page checkout and an easy product management workflow.",
      results: ["Custom WooCommerce theme", "Mobile-first checkout", "Core Web Vitals optimised"],
      technologies: ["WordPress", "WooCommerce", "PHP", "ACF"],
      image: "",
      liveUrl: "",
      featured: true,
      isConcept: true,
    },
    {
      slug: "fitness-mobile-app",
      name: "FitTrack",
      category: "Mobile App Development",
      client: "Concept project",
      year: "2025",
      summary: "A cross-platform fitness app with workout plans, progress tracking and in-app subscriptions.",
      challenge:
        "A fitness coach wanted to deliver personalised plans to clients on their phones instead of PDFs and WhatsApp messages.",
      solution:
        "A Flutter app for iOS and Android with workout plans, progress charts, push reminders and premium subscriptions.",
      results: ["iOS & Android from one codebase", "In-app subscriptions", "Offline workout mode"],
      technologies: ["Flutter", "Firebase", "RevenueCat"],
      image: "",
      liveUrl: "",
      featured: false,
      isConcept: true,
    },
    {
      slug: "clinic-management-system",
      name: "CareDesk",
      category: "Custom Software Development",
      client: "Concept project",
      year: "2025",
      summary: "A clinic management system covering appointments, patient records and billing.",
      challenge:
        "A multi-branch clinic managed appointments, records and invoices across paper files and disconnected tools.",
      solution:
        "A secure web platform for scheduling, patient records, invoicing and reporting, with role-based access for each branch.",
      results: ["Online appointment booking", "Role-based access", "Branch-level reporting"],
      technologies: ["Laravel", "Vue.js", "MySQL"],
      image: "",
      liveUrl: "",
      featured: false,
      isConcept: true,
    },
  ],
  processSteps: [
    {
      number: "01",
      title: "Discover",
      duration: "Week 1",
      description:
        "We learn your business, users and goals, sign an NDA and agree on what success looks like.",
      deliverables: "Project brief, requirements and success metrics",
    },
    {
      number: "02",
      title: "Plan & scope",
      duration: "Week 1–2",
      description:
        "We define features, architecture and milestones, then give you a fixed price and timeline in writing.",
      deliverables: "Scope document, roadmap and fixed quote",
    },
    {
      number: "03",
      title: "Design",
      duration: "Week 2–4",
      description:
        "We map user journeys and design the interface, testing key flows with you before any code is written.",
      deliverables: "Wireframes, clickable prototype and UI design",
    },
    {
      number: "04",
      title: "Build & test",
      duration: "Sprints",
      description:
        "We develop in short sprints with weekly demos, automated tests and a staging site you can try at any time.",
      deliverables: "Working software every sprint",
    },
    {
      number: "05",
      title: "Launch & support",
      duration: "Ongoing",
      description:
        "We deploy, monitor and hand over documentation — then keep improving the product with you.",
      deliverables: "Live product, documentation and support plan",
    },
  ],
  commitments: [
    { icon: "lock", title: "NDA before we talk details", description: "Your idea stays confidential from the very first call." },
    { icon: "check", title: "Fixed price in writing", description: "Agreed scope, agreed price. Changes are quoted before they happen." },
    { icon: "users", title: "Senior engineers only", description: "Experienced people on your project — not trainees learning on your budget." },
    { icon: "clock", title: "Weekly demos", description: "See real, working progress every week on a staging site you can use." },
    { icon: "shield", title: "You own everything", description: "Code, designs, accounts and IP are yours from day one." },
    { icon: "support", title: "Support after launch", description: "The same team stays available to fix, improve and scale your product." },
  ],
  outcomes: [
    {
      stat: "4–8",
      statLabel: "Weeks to a live MVP",
      situation: "Your idea is still a slide deck while competitors ship.",
      outcome: "A working product in front of real users within two months — not a year-long build.",
    },
    {
      stat: "40%",
      statLabel: "Less manual work, typical target",
      situation: "Your team spends hours a week on spreadsheets and copy-paste.",
      outcome: "Automated workflows and AI features that free your people for work that matters.",
    },
    {
      stat: "100%",
      statLabel: "Code & IP owned by you",
      situation: "You've been burned by an agency that overran or disappeared.",
      outcome: "A fixed price in writing, your name on every repository and the same team after launch.",
    },
  ],
  engagementModels: [
    {
      name: "Fixed-price project",
      tagline: "Best for MVPs and defined scopes",
      description: "A clear scope, timeline and price agreed up front. Ideal for new products and websites.",
      features: ["Written scope & fixed quote", "Milestone-based payments", "Weekly demos", "30 days free support"],
      ctaLabel: "Discuss a project",
      highlighted: false,
    },
    {
      name: "Dedicated team",
      tagline: "Best for growing products",
      description: "A full-time team of developers, designers and QA working as an extension of your company.",
      features: ["Hand-picked senior team", "Flexible scaling up or down", "Direct communication", "Monthly billing"],
      ctaLabel: "Build my team",
      highlighted: true,
    },
    {
      name: "Support & maintenance",
      tagline: "Best for live products",
      description: "Ongoing care for your software or website — updates, monitoring, fixes and improvements.",
      features: ["Security & performance updates", "Uptime monitoring", "Bug fixes & small features", "Priority response"],
      ctaLabel: "Get a support plan",
      highlighted: false,
    },
  ],
  techStack: [
    { group: "Frontend", items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"] },
    { group: "Backend", items: ["Node.js", "Laravel", "Python", ".NET", "GraphQL"] },
    { group: "Mobile", items: ["Flutter", "React Native", "Swift", "Kotlin"] },
    { group: "AI & Data", items: ["OpenAI", "Claude", "LangChain", "TensorFlow", "Pinecone"] },
    { group: "CMS & E-commerce", items: ["WordPress", "WooCommerce", "Shopify", "Strapi"] },
    { group: "Cloud & DevOps", items: ["AWS", "Vercel", "Docker", "Supabase", "Firebase"] },
  ],
  testimonials: [],
  faqs: [
    {
      question: "How much does a project cost?",
      answer:
        "It depends on scope. After a free consultation we send a written scope with a fixed price and timeline, so you know the full cost before any work begins.",
    },
    {
      question: "How long does it take to build an MVP?",
      answer:
        "Most MVPs launch in 4–8 weeks. Larger platforms are delivered in phases, with a working version available for you to test early.",
    },
    {
      question: "Who owns the code and intellectual property?",
      answer:
        "You do — 100%. Code repositories, designs, cloud accounts and all intellectual property belong to you from day one.",
    },
    {
      question: "Do you sign an NDA?",
      answer: "Yes. We're happy to sign an NDA before you share any details about your idea or business.",
    },
    {
      question: "Can you work with our existing team or codebase?",
      answer:
        "Yes. We regularly take over existing projects, audit and improve codebases, and work alongside in-house teams.",
    },
    {
      question: "How do you communicate during the project?",
      answer:
        "You get a dedicated project manager, a shared channel (Slack, WhatsApp or email), weekly demos and a staging site you can check at any time.",
    },
    {
      question: "What happens after launch?",
      answer:
        "Every project includes a free support period. After that, you can choose a maintenance plan so the same team keeps your product secure, fast and improving.",
    },
  ],
  teamMembers: [],
  blogPosts: [
    {
      slug: "how-to-plan-an-mvp",
      title: "How to plan an MVP that launches in weeks, not months",
      category: "Product",
      author: "Dev Stone Team",
      date: "2026-11-20",
      excerpt:
        "The fastest MVPs aren't built by cutting corners — they're built by cutting scope. Here's how to decide what makes the first release.",
      cover: "",
      body: "A minimum viable product exists to answer one question: will people use and pay for this? Everything that doesn't help answer that question can wait.\n\n## Start with one core job\nWrite down the single most important thing a user needs to get done. Your first release should make that job easy, and very little else.\n\n## List features, then cut half\nMake a list of every feature you imagine. Then move anything that isn't essential to the core job into a 'later' column. Logins, payments and the core workflow usually stay; advanced settings, integrations and dashboards usually wait.\n\n## Pick proven technology\nAn MVP is not the place to experiment. Choose well-supported frameworks and managed services so your team spends its time on your product, not on infrastructure.\n\n## Launch, measure, improve\nPut the product in front of real users as early as possible, watch how they use it and let real behaviour decide what you build next.",
      published: true,
    },
    {
      slug: "where-ai-actually-helps-small-businesses",
      title: "Where AI actually helps small businesses today",
      category: "AI",
      author: "Dev Stone Team",
      date: "2026-11-05",
      excerpt:
        "Skip the hype. These are the practical, low-risk places where AI saves time for small and growing teams right now.",
      cover: "",
      body: "AI is most useful when it takes over repetitive, text-heavy work that follows a pattern. Here are the areas where we see the clearest value.\n\n## Answering common customer questions\nAn assistant trained on your own help content can answer routine questions instantly and pass complex ones to your team.\n\n## Reading and extracting documents\nInvoices, forms and contracts can be read and turned into structured data automatically, with a person reviewing anything uncertain.\n\n## Drafting first versions\nAI can draft emails, product descriptions and reports for a person to review and finish — saving time without removing judgement.\n\n## Start small\nPick one process, measure the time it takes today, add AI with human review, and compare. Expand only when the numbers are clear.",
      published: true,
    },
    {
      slug: "wordpress-or-custom-website",
      title: "WordPress or a custom-built website: which is right for you?",
      category: "Web",
      author: "Dev Stone Team",
      date: "2026-10-18",
      excerpt:
        "Both are good choices — for different situations. A simple guide to choosing the right foundation for your website.",
      cover: "",
      body: "The right choice depends on what your website needs to do and who will manage it.\n\n## Choose WordPress when\nYour site is mainly content and marketing pages, your team needs to edit it easily, or you want an online store with WooCommerce. WordPress is fast to launch and has a huge ecosystem.\n\n## Choose a custom build when\nYour website is really an application — with user accounts, complex logic, dashboards or integrations — or when performance and security requirements are strict.\n\n## You can combine both\nMany businesses run a WordPress marketing site alongside a custom web application. Each does what it is best at.",
      published: true,
    },
  ],
};
