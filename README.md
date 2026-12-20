# Dev Stone — Software Agency Website

Company website and admin panel for Dev Stone, a software agency offering custom
software, SaaS, AI, WordPress and mobile app development.

Built with **Next.js 16** (App Router), **React 19**, **TypeScript** and **Supabase**.

## Features

- **Website:** home, services (with a detail page per service), portfolio and case
  studies, process, about and team, blog, FAQ and contact pages.
- **Light and dark theme**, remembered per visitor.
- **Working contact form** with validation and spam protection. Enquiries are saved as leads.
- **WhatsApp button and announcement bar**, controlled from the admin panel.
- **SEO:** page metadata, `sitemap.xml` and `robots.txt`.
- **Admin panel** at `/admin`:
  - dashboard with lead counts and a setup checklist;
  - leads inbox with statuses, internal notes, reply by email and CSV export;
  - editors for every part of the site: settings, page text, services, portfolio,
    blog, testimonials, team, FAQs, process and more, with image uploads.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without Supabase configured, the development server runs in
**local mode**: the admin panel at http://localhost:3000/admin opens without a login,
and content is saved to files in `data/`.

## Production setup

1. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and anon key.
2. Run `supabase/setup-all.sql` in the Supabase SQL editor.
3. Create your admin user in Supabase, then run `supabase/make-admin.sql` with that email.

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for the full steps. When deploying (for
example to Vercel), add the variables from `.env.example` to your host's environment
settings.

## Project structure

```
app/            Pages and routes (admin panel under app/admin)
components/     Shared UI components (admin components under components/admin)
data/           Default website content (siteData.ts)
lib/            Content storage, leads, auth and Supabase helpers
supabase/       Database setup SQL
```
