import LeadsManager from "@/components/admin/LeadsManager";
import { listLeads } from "@/lib/leads";

export default async function LeadsPage() {
  let error = "";
  const leads = await listLeads().catch((reason: Error) => {
    error = reason.message;
    return [];
  });

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Leads</h1>
          <p>Enquiries submitted through the website contact forms.</p>
        </div>
      </div>
      {error ? (
        <p className="admin-alert">
          {error}. If you just connected Supabase, run the leads migration in supabase/migrations.
        </p>
      ) : null}
      <LeadsManager initialLeads={leads} />
    </div>
  );
}
