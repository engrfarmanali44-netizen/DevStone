-- Enquiries from the website contact form, managed in the admin panel.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null default '' check (char_length(phone) <= 40),
  company text not null default '' check (char_length(company) <= 160),
  service text not null default '' check (char_length(service) <= 120),
  budget text not null default '' check (char_length(budget) <= 80),
  message text not null check (char_length(message) between 1 and 5000),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'won', 'lost')),
  notes text not null default '' check (char_length(notes) <= 5000),
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;

-- Visitors may submit an enquiry, but only as a new lead with no notes.
drop policy if exists "Anyone can submit an enquiry" on public.leads;
create policy "Anyone can submit an enquiry"
  on public.leads for insert
  to anon, authenticated
  with check (status = 'new' and notes = '');

drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
  on public.leads for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
  on public.leads for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete leads" on public.leads;
create policy "Admins can delete leads"
  on public.leads for delete
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
