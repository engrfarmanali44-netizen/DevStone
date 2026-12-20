import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminAuth";
import { getSiteContent } from "@/lib/siteContent";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";
import "../admin.css";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin");
  const { site } = await getSiteContent();
  return <LoginForm configured={isSupabaseConfigured()} logo={site.logo} name={site.name} />;
}
