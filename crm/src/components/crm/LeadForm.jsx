import React from "react";
import { CrmCard } from "@/components/ui/crm-card";
import { CrmField, CrmInput, CrmTextarea } from "@/components/ui/crm-field";
import { CrmPhoneField } from "@/components/ui/crm-phone-field";
import { SearchableSelect, ConsultantSelect } from "@/components/forms/selects";
import { LANGUAGE_OPTIONS, LEAD_STATUS_OPTIONS } from "@/lib/leadServiceSchemas";
import { INR } from "@/lib/productPricing";

export const LEAD_SOURCE_OPTIONS = [
  { value: "website", label: "Website" },
  { value: "referral", label: "Referral" },
  { value: "walk_in", label: "Walk-in" },
  { value: "phone", label: "Phone" },
  { value: "partner", label: "Partner" },
  { value: "other", label: "Other" },
];

/** Statuses a user may pick by hand. "Converted" only happens through Convert. */
export const LEAD_EDIT_STATUS_OPTIONS = [...LEAD_STATUS_OPTIONS, { value: "lost", label: "Lost" }];

function SectionTitle({ children }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-border pb-2">
      {children}
    </h3>
  );
}

/**
 * Contact person section — shared by Add Lead and Edit Lead.
 * `value` = { full_name, email, phone, alternative_phone, city, assigned_to, source }
 */
export function LeadContactCard({ value, onChange, disabled = false, lockedKeys = [] }) {
  const set = (key, v) => onChange({ ...value, [key]: v });
  const off = (key) => disabled || lockedKeys.includes(key);
  return (
    <CrmCard className="p-4 space-y-3">
      <SectionTitle>Contact person</SectionTitle>
      <p className="text-[11px] text-ink-muted -mt-1 mb-1">
        Primary contact for this inquiry (family may share one contact across travelers).
      </p>
      <div className="grid md:grid-cols-3 gap-3">
        <CrmField label="Name" required>
          <CrmInput
            required
            disabled={off("full_name")}
            value={value.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            placeholder="Enter name"
            data-testid="lead-name"
          />
        </CrmField>
        <CrmField label="Email">
          <CrmInput
            type="email"
            disabled={off("email")}
            value={value.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="example@email.com"
            data-testid="lead-email"
          />
        </CrmField>
        <CrmField label="Phone">
          <CrmPhoneField
            disabled={off("phone")}
            value={value.phone}
            onChange={(v) => set("phone", v)}
            data-testid="lead-phone"
          />
        </CrmField>
        <CrmField label="Alternative phone (optional)">
          <CrmPhoneField
            disabled={off("alternative_phone")}
            value={value.alternative_phone}
            onChange={(v) => set("alternative_phone", v)}
          />
        </CrmField>
        <CrmField label="City">
          <CrmInput
            disabled={off("city")}
            value={value.city}
            onChange={(e) => set("city", e.target.value)}
            placeholder="Enter city"
          />
        </CrmField>
        <CrmField label="Executive">
          <ConsultantSelect
            disabled={off("assigned_to")}
            value={value.assigned_to}
            onChange={(v) => set("assigned_to", v)}
            placeholder="Select executive"
          />
        </CrmField>
        <CrmField label="Source">
          <SearchableSelect
            clearable={false}
            disabled={off("source")}
            value={value.source}
            onChange={(v) => set("source", v || "website")}
            options={LEAD_SOURCE_OPTIONS}
          />
        </CrmField>
      </div>
    </CrmCard>
  );
}

/**
 * Lead information section — value, status, language, remarks.
 * `value` = { lead_value, status, language_preference, notes }
 */
export function LeadInfoCard({
  value,
  onChange,
  statusOptions = LEAD_STATUS_OPTIONS,
  disabled = false,
  lockedKeys = [],
  notesPlaceholder = "Notes for all leads in this submission…",
}) {
  const set = (key, v) => onChange({ ...value, [key]: v });
  const off = (key) => disabled || lockedKeys.includes(key);
  return (
    <CrmCard className="p-4 space-y-3">
      <SectionTitle>Lead Information</SectionTitle>
      <div className="grid md:grid-cols-3 gap-3">
        <CrmField label="Lead value (auto-calculated)">
          <CrmInput
            readOnly
            value={INR.format(Number(value.lead_value) || 0)}
            className="bg-surface-muted/50 font-mono"
            data-testid="lead-value"
          />
        </CrmField>
        <CrmField label="Status">
          <SearchableSelect
            clearable={false}
            disabled={off("status")}
            value={value.status}
            onChange={(v) => set("status", v || "new")}
            options={statusOptions}
          />
        </CrmField>
        <CrmField label="Language preference">
          <SearchableSelect
            clearable
            disabled={off("language_preference")}
            value={value.language_preference || null}
            onChange={(v) => set("language_preference", v || "")}
            options={LANGUAGE_OPTIONS}
            placeholder="Select language"
          />
        </CrmField>
      </div>
      <CrmField label="Remarks">
        <CrmTextarea
          rows={4}
          disabled={off("notes")}
          value={value.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder={notesPlaceholder}
          data-testid="lead-notes"
        />
      </CrmField>
    </CrmCard>
  );
}
