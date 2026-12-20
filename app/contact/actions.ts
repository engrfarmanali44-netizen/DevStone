"use server";

import { insertLead, leadStorageAvailable } from "@/lib/leads";
import { revalidatePath } from "next/cache";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

function field(formData: FormData, name: string, max: number) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitEnquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(formData, "website", 200)) {
    return { status: "success", message: "Thank you!" };
  }

  const lead = {
    name: field(formData, "name", 120),
    email: field(formData, "email", 200),
    phone: field(formData, "phone", 40),
    company: field(formData, "company", 160),
    service: field(formData, "service", 120),
    budget: field(formData, "budget", 80),
    message: field(formData, "message", 5000),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!lead.name) fieldErrors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) fieldErrors.email = "Please enter a valid email address.";
  if (lead.message.length < 10) fieldErrors.message = "Please tell us a little more about your project.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  if (!leadStorageAvailable()) {
    return {
      status: "error",
      message: "Online enquiries aren't available right now. Please contact us by email or WhatsApp instead.",
    };
  }

  try {
    await insertLead(lead);
  } catch (error) {
    console.error("Could not save enquiry", error);
    return {
      status: "error",
      message: "Something went wrong sending your enquiry. Please try again or contact us by email.",
    };
  }

  revalidatePath("/admin", "layout");
  return { status: "success", message: "" };
}
