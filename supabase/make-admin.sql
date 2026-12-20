-- Run this AFTER you have created your admin user in Authentication -> Users.
-- Replace the email below with that user's exact email, then click Run.
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'you@yourcompany.com';

-- Check it worked: this should show your email with role = admin.
select email, raw_app_meta_data ->> 'role' as role
from auth.users
where raw_app_meta_data ->> 'role' = 'admin';
