import { redirect } from "next/navigation";
import { isLocalMode } from "@/lib/mode";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export type AdminSession = { mode: "local" | "supabase"; email: string };

export async function getAdminSession(): Promise<AdminSession | null> {
  if (isLocalMode()) {
    return { mode: "local", email: "Local development" };
  }

  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") return null;
  return { mode: "supabase", email: user.email ?? "Administrator" };
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
