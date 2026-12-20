export const leadStatuses = ["new", "contacted", "qualified", "won", "lost"] as const;
export type LeadStatus = (typeof leadStatuses)[number];

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  status: LeadStatus;
  notes: string;
  created_at: string;
};

export type NewLead = Pick<Lead, "name" | "email" | "phone" | "company" | "service" | "budget" | "message">;
