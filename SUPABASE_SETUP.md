# Setup and admin panel

## Try it locally (no setup)

Run `npm run dev` and open http://localhost:3000/admin. Without Supabase, the
development server runs in **local mode**:

- the admin panel opens without a login;
- content you save goes to `data/content.local.json`;
- contact-form enquiries go to `data/leads.local.json`;
- uploaded images go to `public/uploads/`.

These files are git-ignored. Local mode is never used in a production build.
Note that `next dev` is reachable from other devices on your network, so only
run it on a network you trust.

## Production (Supabase)

1. Create a Supabase project.
2. In **Project Settings → API**, copy the project URL and anon/publishable key
   into `.env.local` (and your host's environment variables) using the names in
   `.env.example`. Never put a service-role key in a `NEXT_PUBLIC_` variable or
   commit credentials.
3. In the Supabase SQL editor, run both migrations in order:
   - `supabase/migrations/20261115000000_site_content.sql` (website content and
     the `site-media` image bucket)
   - `supabase/migrations/20261218000000_leads.sql` (contact-form enquiries)
4. Create or invite your administrator from **Authentication → Users**. In the
   SQL editor, give that exact account the admin role (replace the email):

   ```sql
   update auth.users
   set raw_app_meta_data =
     coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

   Do not set this in user-editable metadata. Disable public sign-ups in
   **Authentication → Settings**.
5. Restart the app and sign in at `/admin/login`.

To move content you edited in local mode to Supabase, copy the sections across
in the admin panel, or insert the JSON from `data/content.local.json` into the
`site_content` table as the `content` of the row with id `main`.

## What the admin panel manages

- **Dashboard**: new leads, content counts and a setup checklist.
- **Leads**: every contact-form enquiry, with status, internal notes, reply by
  email, delete, and CSV export.
- **Site settings**: name, logo, email, phone, WhatsApp (shows the floating
  WhatsApp button), addresses, hours, social links and an announcement bar.
- **Homepage, About page, Page headers**: all page text and the contact-form
  service and budget options.
- **Services, Portfolio, Blog posts, Testimonials, Team members, FAQs, Process
  steps, Outcomes & commitments, Engagement models, Technology stack**: add,
  edit, reorder, duplicate and remove items; upload images.

Sections with no items (testimonials, team) stay hidden on the website until
you add some.
