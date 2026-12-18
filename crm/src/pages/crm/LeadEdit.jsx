import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Lock } from "lucide-react";
import api from "@/lib/api";
import { apiErrorMessage } from "@/lib/utils";
import { isValidPhoneOptional } from "@/lib/phone";
import { PageHeader } from "@/components/ui/page-header";
import { CrmButton } from "@/components/ui/crm-button";
import { CrmSkeleton } from "@/components/ui/crm-card";
import ServiceSectionFields from "@/components/crm/ServiceSectionFields";
import {
  LeadContactCard,
  LeadInfoCard,
  LEAD_EDIT_STATUS_OPTIONS,
} from "@/components/crm/LeadForm";
import {
  SERVICE_TYPE_LABELS,
  emptyServiceDetails,
  validateProductServiceDetails,
} from "@/lib/leadServiceSchemas";

/** Fields a converted lead may still change (mirrors backend LEAD_EDIT_WHEN_CONVERTED). */
const CONVERTED_EDITABLE = ["notes", "assigned_to"];

function toForm(lead) {
  return {
    client: {
      full_name: lead.full_name || "",
      email: lead.email || "",
      phone: lead.phone || "",
      alternative_phone: lead.alternative_phone || "",
      city: lead.city || "",
      assigned_to: lead.assigned_to || null,
      source: lead.source || "website",
    },
    info: {
      lead_value: Number(lead.lead_value) || 0,
      status: lead.status || "new",
      language_preference: lead.language_preference || "",
      notes: lead.notes || "",
    },
    details: {
      ...emptyServiceDetails(lead.service_type || "visa"),
      ...(lead.service_details || {}),
    },
  };
}

function normalised(form) {
  const t = (v) => (typeof v === "string" ? v.trim() : v);
  return {
    full_name: t(form.client.full_name),
    email: t(form.client.email) || null,
    phone: t(form.client.phone) || null,
    alternative_phone: t(form.client.alternative_phone) || null,
    city: t(form.client.city) || null,
    assigned_to: form.client.assigned_to || null,
    source: form.client.source || null,
    status: form.info.status,
    language_preference: form.info.language_preference || null,
    notes: t(form.info.notes) || null,
    lead_value: Number(form.info.lead_value) || 0,
    service_details: form.details,
  };
}

export default function LeadEdit() {
  const { leadId } = useParams();
  const nav = useNavigate();
  const [lead, setLead] = useState(null);
  const [form, setForm] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    api.get(`/crm/leads/${leadId}`)
      .then((r) => {
        if (!alive) return;
        setLead(r.data.lead);
        setForm(toForm(r.data.lead));
      })
      .catch((err) => alive && setLoadError(apiErrorMessage(err, "Could not load lead")));
    return () => { alive = false; };
  }, [leadId]);

  const serviceType = lead?.service_type || "visa";
  // Converted and closed leads: only executive and remarks can change.
  const converted = ["converted", "closed"].includes(lead?.status);

  // Keep lead value in step with the service total, as Add Lead does.
  const serviceTotal = Number(form?.details?.total_amount);
  useEffect(() => {
    if (!form || !Number.isFinite(serviceTotal) || serviceTotal <= 0) return;
    if (form.info.lead_value !== serviceTotal) {
      setForm((f) => ({ ...f, info: { ...f.info, lead_value: serviceTotal } }));
    }
  }, [serviceTotal]); // eslint-disable-line react-hooks/exhaustive-deps

  const changes = useMemo(() => {
    if (!lead || !form) return {};
    const before = normalised(toForm(lead));
    const after = normalised(form);
    const out = {};
    Object.keys(after).forEach((k) => {
      if (JSON.stringify(before[k]) !== JSON.stringify(after[k])) out[k] = after[k];
    });
    if (converted) {
      Object.keys(out).forEach((k) => { if (!CONVERTED_EDITABLE.includes(k)) delete out[k]; });
    }
    return out;
  }, [lead, form, converted]);
  const dirty = Object.keys(changes).length > 0;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.client.full_name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!isValidPhoneOptional(form.client.phone) || !isValidPhoneOptional(form.client.alternative_phone)) {
      toast.error("Enter a valid phone number");
      return;
    }
    if (!converted) {
      const err = validateProductServiceDetails(serviceType, form.details);
      if (err) {
        toast.error(err);
        return;
      }
    }
    if (!dirty) {
      nav(`/leads/${leadId}`);
      return;
    }
    setSaving(true);
    try {
      await api.patch(`/crm/leads/${leadId}`, changes);
      toast.success("Lead updated");
      nav(`/leads/${leadId}`);
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not save lead"));
    } finally {
      setSaving(false);
    }
  };

  if (loadError) {
    return (
      <div className="p-4 max-w-5xl mx-auto">
        <PageHeader label="Lead" title="Edit Lead" />
        <p className="text-sm text-danger">{loadError}</p>
        <Link to="/leads" className="text-xs text-navy hover:underline">Back to leads</Link>
      </div>
    );
  }
  if (!form) {
    return (
      <div className="p-4 max-w-5xl mx-auto space-y-4">
        <CrmSkeleton className="h-16" />
        <CrmSkeleton className="h-56" />
        <CrmSkeleton className="h-56" />
      </div>
    );
  }

  const lockedContactKeys = converted
    ? ["full_name", "email", "phone", "alternative_phone", "city", "source"]
    : [];
  const lockedInfoKeys = converted ? ["status", "language_preference"] : [];

  return (
    <div className="p-4 max-w-5xl mx-auto pb-16">
      <PageHeader
        className="mb-4"
        label="Lead"
        title={`Edit ${lead.full_name || "lead"}`}
        subtitle={`${SERVICE_TYPE_LABELS[serviceType] || serviceType} lead`}
        actions={
          <Link to={`/leads/${leadId}`}>
            <CrmButton variant="outline" size="sm">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to lead
            </CrmButton>
          </Link>
        }
      />

      {converted && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs text-ink" data-testid="lead-edit-converted">
          <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>
            This lead is {lead.status}. Only the executive and remarks can be changed here —
            update customer or travel details on the customer, case or order instead.
          </span>
        </div>
      )}

      <form onSubmit={submit} className="space-y-4" data-testid="lead-edit-form">
        <LeadContactCard
          value={form.client}
          onChange={(client) => setForm((f) => ({ ...f, client }))}
          lockedKeys={lockedContactKeys}
        />

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted px-1">
            Service Details
          </h3>
          <p className="text-[11px] text-ink-muted px-1">
            Service type can't be changed. To add another service for this person, create a new lead.
          </p>
          <fieldset disabled={converted} className={converted ? "opacity-60 pointer-events-none" : undefined}>
            <ServiceSectionFields
              serviceType={serviceType}
              details={form.details}
              onChange={(details) => setForm((f) => ({ ...f, details }))}
            />
          </fieldset>
        </div>

        <LeadInfoCard
          value={form.info}
          onChange={(info) => setForm((f) => ({ ...f, info }))}
          statusOptions={converted
            ? [{ value: lead.status, label: lead.status === "closed" ? "Closed" : "Converted" }]
            : LEAD_EDIT_STATUS_OPTIONS}
          lockedKeys={lockedInfoKeys}
          notesPlaceholder="Remarks about this lead…"
        />

        <div className="flex flex-wrap gap-3 justify-end pt-2">
          <Link to={`/leads/${leadId}`}>
            <CrmButton type="button" variant="outline" size="md">Cancel</CrmButton>
          </Link>
          <CrmButton type="submit" variant="solid" size="md" loading={saving} disabled={!dirty} data-testid="lead-save-btn">
            Save changes
          </CrmButton>
        </div>
      </form>
    </div>
  );
}
