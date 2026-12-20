import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import "../admin.css";
import { requireAdmin } from "@/lib/adminAuth";
import { listLeads } from "@/lib/leads";
import { getSiteContent } from "@/lib/siteContent";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const [{ site }, leads] = await Promise.all([getSiteContent(), listLeads().catch(() => [])]);
  const newLeads = leads.filter((lead) => lead.status === "new").length;

  return (
    <AdminShell email={session.email} logo={site.logo} mode={session.mode} name={site.name} newLeads={newLeads}>
      {children}
    </AdminShell>
  );
}
