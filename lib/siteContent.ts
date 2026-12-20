import { promises as fs } from "fs";
import path from "path";
import { cache } from "react";
import { defaultSiteContent, type SiteContent } from "@/data/siteData";
import { collectionTemplates } from "@/lib/contentSchema";
import { isLocalMode } from "@/lib/mode";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

const LOCAL_CONTENT_FILE = path.join(process.cwd(), "data", "content.local.json");

type Json = Record<string, unknown>;

function isPlainObject(value: unknown): value is Json {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function sameShape(template: unknown, value: unknown) {
  if (Array.isArray(template)) return Array.isArray(value);
  if (isPlainObject(template)) return isPlainObject(value);
  return typeof template === typeof value;
}

// Keep only known fields, fill missing ones from the template, and fix values
// of the wrong type, so pages never crash on older or hand-edited content.
function normalizeObject(template: Json, value: unknown, nestedTemplates = true): Json {
  const source = isPlainObject(value) ? value : {};
  const result: Json = {};
  for (const [key, fallback] of Object.entries(template)) {
    const candidate = source[key];
    if (!sameShape(fallback, candidate)) {
      result[key] = fallback;
    } else if (Array.isArray(fallback) && nestedTemplates && collectionTemplates[key]) {
      result[key] = (candidate as unknown[]).map((item) =>
        normalizeObject(collectionTemplates[key], item, false),
      );
    } else if (Array.isArray(fallback) && fallback.every((item) => typeof item === "string")) {
      result[key] = (candidate as unknown[]).filter((item) => typeof item === "string");
    } else {
      result[key] = candidate;
    }
  }
  return result;
}

export function normalizeContent(stored: unknown): SiteContent {
  const source = isPlainObject(stored) ? stored : {};
  const result: Json = {};

  for (const [key, fallback] of Object.entries(defaultSiteContent)) {
    const value = source[key];
    if (Array.isArray(fallback)) {
      const template = collectionTemplates[key];
      result[key] = Array.isArray(value)
        ? value.map((item) => normalizeObject(template, item))
        : fallback;
    } else {
      result[key] = normalizeObject(fallback as Json, value);
    }
  }

  return result as SiteContent;
}

async function readLocalContent(): Promise<unknown> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_CONTENT_FILE, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!isSupabaseConfigured()) {
    return normalizeContent(isLocalMode() ? await readLocalContent() : null);
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load website content: ${error.message}`);
  }

  return normalizeContent(data?.content ?? null);
});

/** Replaces the given top-level sections and saves. Caller must be an admin. */
export async function writeContentSections(sections: Partial<SiteContent>) {
  if (isLocalMode()) {
    const current = normalizeContent(await readLocalContent());
    const next = normalizeContent({ ...current, ...sections });
    await fs.writeFile(LOCAL_CONTENT_FILE, JSON.stringify(next, null, 2), "utf8");
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { data, error: readError } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (readError) throw new Error(`Could not load website content: ${readError.message}`);

  const next = normalizeContent({ ...normalizeContent(data?.content ?? null), ...sections });
  const { error } = await supabase
    .from("site_content")
    .upsert({ id: "main", content: next, updated_at: new Date().toISOString() }, { onConflict: "id" });

  if (error) throw new Error(`Could not save website content: ${error.message}`);
}
