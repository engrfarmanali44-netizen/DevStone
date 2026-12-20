"use server";

import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SiteContent } from "@/data/siteData";
import { adminSections } from "@/lib/adminSections";
import { getAdminSession } from "@/lib/adminAuth";
import { leadStatuses, patchLead, removeLead, type LeadStatus } from "@/lib/leads";
import { writeContentSections } from "@/lib/siteContent";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Result = { error: string | null };

const NOT_ADMIN = "You must be signed in as an administrator to do this.";

export async function saveSection(sectionId: string, values: Partial<SiteContent>): Promise<Result> {
  if (!(await getAdminSession())) return { error: NOT_ADMIN };

  const section = adminSections.find((item) => item.id === sectionId);
  if (!section) return { error: "Unknown section." };

  const allowed = new Set<string>(section.keys);
  const updates = Object.fromEntries(
    Object.entries(values ?? {}).filter(([key]) => allowed.has(key)),
  ) as Partial<SiteContent>;

  if (JSON.stringify(updates).length > 1_000_000) {
    return { error: "This section is too large to save (maximum 1 MB)." };
  }

  try {
    await writeContentSections(updates);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not save changes." };
  }

  revalidatePath("/", "layout");
  return { error: null };
}

const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function uploadMedia(formData: FormData): Promise<{ url: string | null; error: string | null }> {
  const session = await getAdminSession();
  if (!session) return { url: null, error: NOT_ADMIN };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { url: null, error: "Choose an image to upload." };
  if (file.size > 5 * 1024 * 1024) return { url: null, error: "Images must be 5 MB or smaller." };

  const extension = imageTypes[file.type];
  if (!extension) return { url: null, error: "Upload a JPG, PNG, WebP or GIF image." };

  const fileName = `${randomUUID()}.${extension}`;

  if (session.mode === "local") {
    const folder = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(folder, { recursive: true });
    await fs.writeFile(path.join(folder, fileName), Buffer.from(await file.arrayBuffer()));
    return { url: `/uploads/${fileName}`, error: null };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.storage
    .from("site-media")
    .upload(fileName, file, { contentType: file.type, upsert: false });

  if (error) return { url: null, error: `Image upload failed: ${error.message}` };

  const { data } = supabase.storage.from("site-media").getPublicUrl(fileName);
  return { url: data.publicUrl, error: null };
}

export async function updateLead(
  id: string,
  changes: { status?: string; notes?: string },
): Promise<Result> {
  if (!(await getAdminSession())) return { error: NOT_ADMIN };

  const patch: { status?: LeadStatus; notes?: string } = {};
  if (changes.status !== undefined) {
    if (!leadStatuses.includes(changes.status as LeadStatus)) return { error: "Unknown status." };
    patch.status = changes.status as LeadStatus;
  }
  if (changes.notes !== undefined) patch.notes = String(changes.notes).slice(0, 5000);

  try {
    await patchLead(id, patch);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not update lead." };
  }
  revalidatePath("/admin", "layout");
  return { error: null };
}

export async function deleteLead(id: string): Promise<Result> {
  if (!(await getAdminSession())) return { error: NOT_ADMIN };
  try {
    await removeLead(id);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not delete lead." };
  }
  revalidatePath("/admin", "layout");
  return { error: null };
}

export async function signOutAdmin() {
  const session = await getAdminSession();
  if (session?.mode === "supabase") {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect(session?.mode === "local" ? "/" : "/admin/login");
}
