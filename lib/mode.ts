import { isSupabaseConfigured } from "@/lib/supabase/server";

/**
 * Local mode is for trying the site and admin panel on your own computer
 * before Supabase is set up. Content and leads are stored in JSON files under
 * data/, and the admin panel opens without a login. It is never enabled in a
 * production build: there, Supabase is required to save anything.
 */
export function isLocalMode() {
  return !isSupabaseConfigured() && process.env.NODE_ENV !== "production";
}
