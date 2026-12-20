"use client";

import { useMemo, useState } from "react";
import { deleteLead, updateLead } from "@/app/admin/actions";
import { Icon } from "@/components/Icon";
import { leadStatuses, type Lead } from "@/lib/leadTypes";

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export default function LeadsManager({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: leads.length };
    for (const status of leadStatuses) result[status] = leads.filter((lead) => lead.status === status).length;
    return result;
  }, [leads]);

  const visible = leads.filter((lead) => {
    if (filter !== "all" && lead.status !== filter) return false;
    if (!query) return true;
    const haystack = `${lead.name} ${lead.email} ${lead.company} ${lead.service} ${lead.message}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  async function change(id: string, changes: { status?: Lead["status"]; notes?: string }) {
    const previous = leads;
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, ...changes } : lead)));
    const result = await updateLead(id, changes);
    if (result.error) {
      setLeads(previous);
      setMessage(result.error);
    } else if (changes.notes !== undefined) {
      setMessage("Notes saved.");
    }
  }

  async function remove(lead: Lead) {
    if (!window.confirm(`Delete the enquiry from ${lead.name}? This cannot be undone.`)) return;
    const result = await deleteLead(lead.id);
    if (result.error) {
      setMessage(result.error);
      return;
    }
    setLeads((current) => current.filter((item) => item.id !== lead.id));
    setMessage("Lead deleted.");
  }

  function exportCsv() {
    const header = ["Date", "Name", "Email", "Phone", "Company", "Service", "Budget", "Status", "Message", "Notes"];
    const rows = visible.map((lead) =>
      [
        new Date(lead.created_at).toISOString(),
        lead.name,
        lead.email,
        lead.phone,
        lead.company,
        lead.service,
        lead.budget,
        lead.status,
        lead.message,
        lead.notes,
      ]
        .map((value) => csvCell(value ?? ""))
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="admin-card admin-card-flush">
      <div className="leads-toolbar">
        <div className="leads-filters" role="group" aria-label="Filter by status">
          {["all", ...leadStatuses].map((status) => (
            <button
              aria-pressed={filter === status}
              className={filter === status ? "is-active" : ""}
              key={status}
              onClick={() => setFilter(status)}
              type="button"
            >
              {status} <span>{counts[status]}</span>
            </button>
          ))}
        </div>
        <div className="leads-actions">
          <input
            aria-label="Search leads"
            className="admin-input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search…"
            value={query}
          />
          <button className="admin-btn admin-btn-outline" disabled={!visible.length} onClick={exportCsv} type="button">
            Export CSV
          </button>
        </div>
      </div>

      {message ? (
        <p className="admin-toast" role="status">
          {message}
          <button aria-label="Dismiss" onClick={() => setMessage("")} type="button">
            <Icon name="close" size={16} />
          </button>
        </p>
      ) : null}

      {visible.length === 0 ? (
        <p className="admin-empty">{leads.length ? "No leads match this filter." : "No enquiries yet."}</p>
      ) : (
        <ul className="leads-list">
          {visible.map((lead) => {
            const isOpen = openId === lead.id;
            return (
              <li className={`lead-row${isOpen ? " is-open" : ""}`} key={lead.id}>
                <button
                  aria-expanded={isOpen}
                  className="lead-summary"
                  onClick={() => setOpenId(isOpen ? null : lead.id)}
                  type="button"
                >
                  <span className="admin-user-avatar">{lead.name.slice(0, 1).toUpperCase()}</span>
                  <span className="lead-main">
                    <strong>{lead.name}</strong>
                    <small>
                      {lead.email}
                      {lead.company ? ` · ${lead.company}` : ""}
                    </small>
                  </span>
                  <span className="lead-service">{lead.service || "General enquiry"}</span>
                  <span className={`status-pill status-${lead.status}`}>{lead.status}</span>
                  <span className="lead-date">
                    {new Date(lead.created_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <Icon className="lead-chevron" name="chevron" size={18} />
                </button>
                {isOpen ? (
                  <div className="lead-detail">
                    <dl className="lead-facts">
                      <div>
                        <dt>Email</dt>
                        <dd>
                          <a href={`mailto:${lead.email}`}>{lead.email}</a>
                        </dd>
                      </div>
                      {lead.phone ? (
                        <div>
                          <dt>Phone</dt>
                          <dd>
                            <a href={`tel:${lead.phone.replace(/\s/g, "")}`}>{lead.phone}</a>
                          </dd>
                        </div>
                      ) : null}
                      {lead.budget ? (
                        <div>
                          <dt>Budget</dt>
                          <dd>{lead.budget}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>Received</dt>
                        <dd>{new Date(lead.created_at).toLocaleString("en-GB")}</dd>
                      </div>
                    </dl>
                    <p className="lead-message">{lead.message}</p>
                    <div className="lead-controls">
                      <label>
                        <span>Status</span>
                        <select
                          className="admin-input"
                          onChange={(event) => change(lead.id, { status: event.target.value as Lead["status"] })}
                          value={lead.status}
                        >
                          {leadStatuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="lead-notes">
                        <span>Internal notes</span>
                        <textarea
                          className="admin-input"
                          defaultValue={lead.notes}
                          onBlur={(event) => {
                            if (event.target.value !== lead.notes) change(lead.id, { notes: event.target.value });
                          }}
                          placeholder="Only visible to admins. Saved when you click away."
                          rows={2}
                        />
                      </label>
                    </div>
                    <div className="lead-buttons">
                      <a className="admin-btn admin-btn-primary" href={`mailto:${lead.email}?subject=${encodeURIComponent("Re: your project enquiry")}`}>
                        <Icon name="mail" size={17} /> Reply by email
                      </a>
                      <button className="admin-btn admin-btn-danger" onClick={() => remove(lead)} type="button">
                        <Icon name="trash" size={17} /> Delete
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
