import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Pencil, PhoneCall, CheckCircle2, XCircle, Phone, Mail, MessageCircle,
  RefreshCw, History, ArrowRightLeft, X,
} from "lucide-react";
import api, { getUser } from "@/lib/api";
import { apiErrorMessage, cn, formatCaseNumber } from "@/lib/utils";
import Stamp from "@/components/Stamp";
import { PageHeader } from "@/components/ui/page-header";
import { CrmButton } from "@/components/ui/crm-button";
import { CrmCard, CrmCardHeader, CrmSkeleton } from "@/components/ui/crm-card";
import AddLeadFollowUpForm, { FOLLOW_UP_OUTCOMES, FOLLOW_UP_CHANNELS } from "@/components/crm/AddLeadFollowUpForm";
import LeadConvertModal from "@/components/crm/LeadConvertModal";
import MarkLostDialog from "@/components/crm/MarkLostDialog";
import CloseLeadDialog from "@/components/crm/CloseLeadDialog";
import { LEAD_SOURCE_OPTIONS } from "@/components/crm/LeadForm";
import {
  SERVICE_FIELD_SCHEMAS,
  SERVICE_TYPE_LABELS,
  LANGUAGE_OPTIONS,
  VISA_TYPE_OPTIONS,
  PASSPORT_SERVICE_OPTIONS,
} from "@/lib/leadServiceSchemas";
import { INR } from "@/lib/productPricing";

export const LEAD_STATUS_TONE = {
  new: "teal",
  contacted: "muted",
  qualified: "success",
  converted: "gold",
  lost: "danger",
  closed: "success",
};

export const LEAD_OUTCOME_TONE = {
  interested: "success",
  converted: "gold",
  not_interested: "danger",
  wrong_number: "danger",
  invalid: "danger",
  no_answer: "warning",
  switched_off: "warning",
  callback: "teal",
  follow_up: "muted",
};

const label = (options, v) => options.find((o) => o.value === v)?.label || v;
const titleCase = (s) => String(s || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Human labels for fields shown in the "Updated" timeline entries. */
const LEAD_FIELD_LABELS = {
  full_name: "Name",
  email: "Email",
  phone: "Phone",
  alternative_phone: "Alternative phone",
  city: "City",
  assigned_to: "Executive",
  source: "Source",
  status: "Status",
  language_preference: "Language",
  notes: "Remarks",
  lead_value: "Lead value",
  service_details: "Service details",
  country_code: "Country",
  visa_type: "Visa type",
};

export function formatDateTime(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function formatDate(v) {
  if (!v) return null;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return String(v);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function isOverdue(iso) {
  return !!iso && new Date(iso).getTime() < Date.now();
}

function phoneDigits(p) {
  return String(p || "").replace(/\D/g, "");
}

/** Read-only value for one service_details field, driven by SERVICE_FIELD_SCHEMAS. */
function serviceValue(field, details) {
  const raw = details?.[field.key];
  if (field.type === "checkbox") return raw ? "Yes" : "No";
  if (raw == null || raw === "") return null;
  if (field.type === "money_readonly") {
    return field.key === "gst_percent" ? `${raw}%` : INR.format(Number(raw));
  }
  if (field.key === "budget" || field.key === "coverage_amount") return INR.format(Number(raw));
  if (field.type === "date") return formatDate(raw);
  if (field.type === "select") return label(field.options || [], raw);
  if (field.format === "visa_type") return label(VISA_TYPE_OPTIONS, raw);
  if (field.format === "passport_service") return label(PASSPORT_SERVICE_OPTIONS, raw);
  return String(raw);
}

function Row({ label: l, children, mono = false }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-border/50 last:border-0">
      <span className="text-[11px] uppercase tracking-wider text-ink-muted shrink-0">{l}</span>
      <span className={cn("text-sm text-ink text-right break-words min-w-0", mono && "font-mono text-xs")}>
        {children ?? <span className="text-ink-subtle">—</span>}
      </span>
    </div>
  );
}

function ContactLinks({ phone }) {
  if (!phone) return null;
  const digits = phoneDigits(phone);
  return (
    <span className="inline-flex items-center gap-2">
      <span>{phone}</span>
      <a href={`tel:${phone}`} className="text-navy hover:text-navy-deep" title="Call"><Phone className="w-3.5 h-3.5" /></a>
      {digits.length >= 10 && (
        <a href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer" className="text-navy hover:text-navy-deep" title="WhatsApp">
          <MessageCircle className="w-3.5 h-3.5" />
        </a>
      )}
    </span>
  );
}

function formatChangeValue(key, v, people) {
  if (v == null || v === "") return "empty";
  if (key === "assigned_to") return people[v] || "another executive";
  if (key === "source") return label(LEAD_SOURCE_OPTIONS, v);
  if (key === "language_preference") return label(LANGUAGE_OPTIONS, v);
  if (key === "lead_value") return INR.format(Number(v));
  if (key === "status") return titleCase(v);
  if (typeof v === "object") return "updated";
  return String(v);
}

/** Merge follow-ups + edit/convert audit rows into one newest-first list. */
function buildTimeline(followUps, activity) {
  const items = (followUps || []).map((fu) => ({ kind: "follow_up", at: fu.contacted_at || fu.created_at, fu }));
  (activity || []).forEach((a) => {
    // Follow-ups already appear from their own collection, with notes.
    if (a.action === "lead_follow_up") return;
    items.push({ kind: a.action, at: a.created_at, a });
  });
  return items.sort((x, y) => String(y.at || "").localeCompare(String(x.at || "")));
}

export default function LeadDetail() {
  const { leadId } = useParams();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [fuModal, setFuModal] = useState(null); // { forcedStatus }
  const [convertOpen, setConvertOpen] = useState(false);
  const [lostOpen, setLostOpen] = useState(false);
  const [closeOpen, setCloseOpen] = useState(false);
  const isAdmin = Boolean(getUser()?.unrestricted_scope);

  const load = useCallback(() => {
    setLoading(true);
    api.get(`/crm/leads/${leadId}`)
      .then((r) => { setData(r.data); setError(""); })
      .catch((err) => setError(apiErrorMessage(err, "Could not load lead")))
      .finally(() => setLoading(false));
  }, [leadId]);

  useEffect(() => { load(); }, [load]);

  const lead = data?.lead;
  const timeline = useMemo(() => buildTimeline(data?.follow_ups, data?.activity), [data]);

  // Names for executives mentioned in change history.
  const people = useMemo(() => data?.people || {}, [data]);

  if (error) {
    return (
      <div className="p-4 max-w-6xl mx-auto">
        <PageHeader className="mb-4" label="Lead" title="Lead not available" />
        <CrmCard className="p-6 text-sm text-ink-muted" data-testid="lead-detail-error">
          <p className="mb-3">{error}. It may have been reassigned outside your team.</p>
          <Link to="/leads"><CrmButton variant="outline" size="sm"><ArrowLeft className="w-3.5 h-3.5" /> Back to leads</CrmButton></Link>
        </CrmCard>
      </div>
    );
  }
  if (!lead) {
    return (
      <div className="p-4 max-w-6xl mx-auto space-y-4">
        <CrmSkeleton className="h-16" />
        <div className="grid lg:grid-cols-3 gap-4">
          <CrmSkeleton className="h-96 lg:col-span-2" />
          <CrmSkeleton className="h-96" />
        </div>
      </div>
    );
  }

  const st = lead.service_type || "visa";
  const closed = lead.status === "closed";
  const converted = lead.status === "converted";
  // Converted / closed leads change status only via Mark lost / Close lead.
  const locked = converted || closed;
  const schema = (SERVICE_FIELD_SCHEMAS[st] || []).filter(
    (f) => !String(f.type).startsWith("product_") && (!f.showIf || f.showIf(lead.service_details || {})),
  );

  return (
    <div className="p-4 max-w-6xl mx-auto pb-16" data-testid="lead-detail">
      <PageHeader
        className="mb-4"
        label="Lead"
        title={lead.full_name || "Lead"}
        subtitle={
          <span className="inline-flex flex-wrap items-center gap-2">
            <Stamp tone={LEAD_STATUS_TONE[lead.status] || "muted"} size="sm">{titleCase(lead.status || "new")}</Stamp>
            <Stamp tone="teal" size="sm">{SERVICE_TYPE_LABELS[st] || st}</Stamp>
            {lead.source && <span className="text-xs text-ink-muted">via {label(LEAD_SOURCE_OPTIONS, lead.source)}</span>}
          </span>
        }
        actions={
          <>
            <CrmButton variant="ghost" size="sm" onClick={() => nav("/leads")}>
              <ArrowLeft className="w-3.5 h-3.5" /> Leads
            </CrmButton>
            <CrmButton variant="outline" size="sm" onClick={load} loading={loading}>
              <RefreshCw className="w-3.5 h-3.5" />
            </CrmButton>
            <CrmButton variant="outline" size="sm" onClick={() => nav(`/leads/${lead.id}/edit`)} data-testid="lead-edit-btn">
              <Pencil className="w-3.5 h-3.5" /> Edit
            </CrmButton>
            {!locked && (
              <CrmButton variant="outline" size="sm" onClick={() => setFuModal({ forcedStatus: null })}>
                <PhoneCall className="w-3.5 h-3.5" /> Log follow-up
              </CrmButton>
            )}
            {!closed && lead.status !== "lost" && (
              <CrmButton variant="outline" size="sm" onClick={() => setLostOpen(true)} data-testid="lead-mark-lost">
                <XCircle className="w-3.5 h-3.5" /> Mark lost
              </CrmButton>
            )}
            {isAdmin && !closed && (
              <CrmButton variant="outline" size="sm" onClick={() => setCloseOpen(true)} data-testid="lead-detail-close">
                <CheckCircle2 className="w-3.5 h-3.5" /> Close lead
              </CrmButton>
            )}
            {!locked && (
              <CrmButton variant="solid" size="sm" onClick={() => setConvertOpen(true)} data-testid="lead-detail-convert">
                <CheckCircle2 className="w-3.5 h-3.5" /> Convert
              </CrmButton>
            )}
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {locked && (
            <CrmCard className="border-gold/40">
              <CrmCardHeader
                label="Conversion"
                title={closed ? `Closed${lead.close_mode === "auto" ? " — work completed" : ""}` : "Converted"}
              />
              <div className="px-5 py-3 flex flex-wrap gap-2">
                {data.customer && (
                  <Link to={`/clients/${data.customer.id}`}>
                    <CrmButton variant="outline" size="sm">Customer: {data.customer.full_name || "Open"}</CrmButton>
                  </Link>
                )}
                {data.case && (
                  <Link to={`/cases/${data.case.id}`}>
                    <CrmButton variant="outline" size="sm">Case {formatCaseNumber(data.case)}</CrmButton>
                  </Link>
                )}
                {lead.service_order_id && (
                  <Link to="/service-orders">
                    <CrmButton variant="outline" size="sm">Service order</CrmButton>
                  </Link>
                )}
              </div>
            </CrmCard>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <CrmCard>
              <CrmCardHeader label="Contact" title="Contact person" />
              <div className="px-5 py-2">
                <Row label="Name">{lead.full_name}</Row>
                <Row label="Phone"><ContactLinks phone={lead.phone} /></Row>
                <Row label="Alt. phone"><ContactLinks phone={lead.alternative_phone} /></Row>
                <Row label="Email">
                  {lead.email ? (
                    <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1 text-navy hover:underline">
                      <Mail className="w-3.5 h-3.5" />{lead.email}
                    </a>
                  ) : null}
                </Row>
                <Row label="City">{lead.city}</Row>
                <Row label="Language">{lead.language_preference ? label(LANGUAGE_OPTIONS, lead.language_preference) : null}</Row>
              </div>
            </CrmCard>

            <CrmCard>
              <CrmCardHeader label="Lead" title="Lead information" />
              <div className="px-5 py-2">
                <Row label="Lead value" mono>{INR.format(Number(lead.lead_value) || 0)}</Row>
                <Row label="Executive">{data.assigned_consultant?.full_name}</Row>
                <Row label="Source">{lead.source ? label(LEAD_SOURCE_OPTIONS, lead.source) : null}</Row>
                <Row label="Next follow-up">
                  {lead.next_follow_up_at ? (
                    <span className={cn(isOverdue(lead.next_follow_up_at) && !terminal && "text-danger font-medium")}>
                      {formatDateTime(lead.next_follow_up_at)}
                    </span>
                  ) : null}
                </Row>
                <Row label="Last result">
                  {lead.last_follow_up_outcome ? (
                    <Stamp tone={LEAD_OUTCOME_TONE[lead.last_follow_up_outcome] || "muted"} size="sm">
                      {label(FOLLOW_UP_OUTCOMES, lead.last_follow_up_outcome)}
                    </Stamp>
                  ) : null}
                </Row>
                <Row label="Created">
                  {formatDateTime(lead.created_at)}
                  {data.created_by_name ? <span className="block text-[11px] text-ink-muted">by {data.created_by_name}</span> : null}
                </Row>
                <Row label="Last updated">{formatDateTime(lead.updated_at)}</Row>
              </div>
            </CrmCard>
          </div>

          <CrmCard>
            <CrmCardHeader label="Service" title={`${SERVICE_TYPE_LABELS[st] || st} details`} />
            <div className="px-5 py-3 grid sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
              {schema.map((f) => {
                const v = serviceValue(f, lead.service_details);
                return (
                  <div key={f.key} className={cn(f.type === "textarea" && "sm:col-span-2 md:col-span-3")}>
                    <div className="text-[10px] uppercase tracking-wider text-ink-muted">{f.label}</div>
                    <div className="text-sm text-ink whitespace-pre-wrap">{v ?? <span className="text-ink-subtle">—</span>}</div>
                  </div>
                );
              })}
              {schema.length === 0 && <p className="text-xs text-ink-muted">No service details recorded.</p>}
            </div>
          </CrmCard>

          <CrmCard>
            <CrmCardHeader label="Remarks" title="Remarks" />
            <p className="px-5 py-3 text-sm text-ink whitespace-pre-wrap">
              {lead.notes || <span className="text-ink-subtle">No remarks yet. Use Edit to add some.</span>}
            </p>
          </CrmCard>

          {(data.sibling_leads || []).length > 0 && (
            <CrmCard>
              <CrmCardHeader label="Same submission" title="Other services for this person" />
              <div className="px-5 py-3 flex flex-wrap gap-2">
                {data.sibling_leads.map((s) => (
                  <Link key={s.id} to={`/leads/${s.id}`}
                    className="text-xs px-2.5 py-1.5 rounded-lg border border-border hover:border-navy/40 inline-flex items-center gap-2">
                    {SERVICE_TYPE_LABELS[s.service_type] || s.service_type}
                    <Stamp tone={LEAD_STATUS_TONE[s.status] || "muted"} size="sm">{titleCase(s.status)}</Stamp>
                  </Link>
                ))}
              </div>
            </CrmCard>
          )}
        </div>

        <CrmCard className="self-start">
          <CrmCardHeader label="Activity" title="Timeline" />
          <ol className="px-5 py-3 space-y-3" data-testid="lead-timeline">
            {timeline.length === 0 && <li className="text-xs text-ink-muted">No activity yet.</li>}
            {timeline.map((item) => (
              <TimelineItem key={item.fu?.id || item.a?.id} item={item} people={people} />
            ))}
            <li className="flex gap-2 text-xs text-ink-muted">
              <History className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>
                Lead created {formatDateTime(lead.created_at)}
                {data.created_by_name ? ` by ${data.created_by_name}` : ""}
              </span>
            </li>
          </ol>
        </CrmCard>
      </div>

      {fuModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" data-testid="lead-fu-modal">
          <div className="bg-surface-card border border-border rounded-[12px] shadow-[var(--shadow-premium)] w-full max-w-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-ink">
                {fuModal.forcedStatus === "lost" ? "Mark lead as lost" : "Log follow-up"}
              </h3>
              <button type="button" onClick={() => setFuModal(null)} className="text-ink-muted hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>
            <AddLeadFollowUpForm
              lead={lead}
              forcedStatus={fuModal.forcedStatus}
              onCancel={() => setFuModal(null)}
              onDone={() => { setFuModal(null); load(); }}
              onNeedsConvert={() => { setFuModal(null); load(); setConvertOpen(true); }}
            />
          </div>
        </div>
      )}

      {convertOpen && (
        <LeadConvertModal lead={lead} onClose={() => setConvertOpen(false)} onConverted={load} />
      )}

      {lostOpen && (
        <MarkLostDialog lead={lead} onClose={() => setLostOpen(false)} onDone={load} />
      )}

      {closeOpen && (
        <CloseLeadDialog lead={lead} onClose={() => setCloseOpen(false)} onDone={load} />
      )}
    </div>
  );
}

function TimelineItem({ item, people }) {
  if (item.kind === "follow_up") {
    const { fu } = item;
    return (
      <li className="flex gap-2">
        <PhoneCall className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ink-muted" />
        <div className="min-w-0 flex-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <Stamp tone={LEAD_OUTCOME_TONE[fu.outcome] || "muted"} size="sm">{label(FOLLOW_UP_OUTCOMES, fu.outcome)}</Stamp>
            <span className="text-ink-muted">via {label(FOLLOW_UP_CHANNELS, fu.channel)}</span>
          </div>
          {fu.notes && <p className="mt-1 text-ink whitespace-pre-wrap">{fu.notes}</p>}
          {fu.next_follow_up_at && (
            <div className="mt-0.5 text-[11px] text-ink-muted">Next: {formatDateTime(fu.next_follow_up_at)}</div>
          )}
          <div className="mt-0.5 text-[11px] text-ink-subtle">
            {formatDateTime(item.at)}{fu.created_by_name ? ` · ${fu.created_by_name}` : ""}
          </div>
        </div>
      </li>
    );
  }

  const { a } = item;
  const who = a.actor_name ? ` by ${a.actor_name}` : "";
  if (a.action === "lead_convert") {
    return (
      <li className="flex gap-2 text-xs">
        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gold" />
        <div>
          <div className="text-ink font-medium">Converted{who}</div>
          <div className="text-[11px] text-ink-subtle">{formatDateTime(item.at)}</div>
        </div>
      </li>
    );
  }
  if (["lead_mark_lost", "lead_close", "lead_close_auto"].includes(a.action)) {
    const title = a.action === "lead_mark_lost"
      ? `Marked lost${who}`
      : a.action === "lead_close_auto" ? "Closed automatically — work completed" : `Closed${who}`;
    const note = a.action === "lead_mark_lost" ? a.after?.lost_reason : a.after?.close_note;
    const cancelled = [a.after?.case_cancelled && "case", a.after?.order_cancelled && "order"].filter(Boolean);
    return (
      <li className="flex gap-2 text-xs">
        {a.action === "lead_mark_lost"
          ? <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-danger" />
          : <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-teal" />}
        <div className="min-w-0">
          <div className="text-ink font-medium">{title}</div>
          {note && <div className="text-ink-muted">{note}</div>}
          {cancelled.length > 0 && <div className="text-ink-muted">Linked {cancelled.join(" & ")} cancelled</div>}
          <div className="text-[11px] text-ink-subtle">{formatDateTime(item.at)}</div>
        </div>
      </li>
    );
  }
  const keys = Object.keys(a.after || {}).filter((k) => !["country_code", "visa_type"].includes(k));
  return (
    <li className="flex gap-2 text-xs">
      <ArrowRightLeft className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ink-muted" />
      <div className="min-w-0">
        <div className="text-ink font-medium">Details updated{who}</div>
        <ul className="mt-0.5 space-y-0.5 text-ink-muted">
          {keys.map((k) => (
            <li key={k}>
              <span className="text-ink">{LEAD_FIELD_LABELS[k] || titleCase(k)}</span>
              {k === "notes" || k === "service_details" ? " changed" : (
                <>: {formatChangeValue(k, a.before?.[k], people)} → {formatChangeValue(k, a.after?.[k], people)}</>
              )}
            </li>
          ))}
        </ul>
        <div className="text-[11px] text-ink-subtle">{formatDateTime(item.at)}</div>
      </div>
    </li>
  );
}
