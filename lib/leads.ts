import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { isLocalMode } from "@/lib/mode";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

import { type Lead, type NewLead } from "@/lib/leadTypes";

export { leadStatuses, type Lead, type LeadStatus, type NewLead } from "@/lib/leadTypes";

const LOCAL_LEADS_FILE = path.join(process.cwd(), "data", "leads.local.json");

async function readLocalLeads(): Promise<Lead[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_LEADS_FILE, "utf8")) as Lead[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeLocalLeads(leads: Lead[]) {
  await fs.writeFile(LOCAL_LEADS_FILE, JSON.stringify(leads, null, 2), "utf8");
}

export function leadStorageAvailable() {
  return isSupabaseConfigured() || isLocalMode();
}

/** Public: stores an enquiry from the contact form. */
export async function insertLead(lead: NewLead) {
  if (isLocalMode()) {
    const leads = await readLocalLeads();
    leads.unshift({
      ...lead,
      id: randomUUID(),
      status: "new",
      notes: "",
      created_at: new Date().toISOString(),
    });
    await writeLocalLeads(leads);
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("leads").insert(lead);
  if (error) throw new Error(error.message);
}

/** Admin only: caller must check the admin session first. */
export async function listLeads(): Promise<Lead[]> {
  if (isLocalMode()) return readLocalLeads();

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);

  if (error) throw new Error(`Could not load leads: ${error.message}`);
  return (data ?? []) as Lead[];
}

/** Admin only: caller must check the admin session first. */
export async function patchLead(id: string, changes: Partial<Pick<Lead, "status" | "notes">>) {
  if (isLocalMode()) {
    const leads = await readLocalLeads();
    await writeLocalLeads(leads.map((lead) => (lead.id === id ? { ...lead, ...changes } : lead)));
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("leads").update(changes).eq("id", id);
  if (error) throw new Error(`Could not update lead: ${error.message}`);
}

/** Admin only: caller must check the admin session first. */
export async function removeLead(id: string) {
  if (isLocalMode()) {
    const leads = await readLocalLeads();
    await writeLocalLeads(leads.filter((lead) => lead.id !== id));
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("leads").delete().eq("id", id);
  if (error) throw new Error(`Could not delete lead: ${error.message}`);
}
