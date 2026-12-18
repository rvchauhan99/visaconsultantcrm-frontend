import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { X } from "lucide-react";
import api from "@/lib/api";
import { apiErrorMessage } from "@/lib/utils";
import { CrmButton } from "@/components/ui/crm-button";
import { CrmField, CrmInput } from "@/components/ui/crm-field";
import { ProductSelect, PassportProductSelect } from "@/components/forms/selects";
import ServiceSectionFields from "@/components/crm/ServiceSectionFields";
import {
  SERVICE_TYPE_LABELS,
  SIMPLE_SERVICE_TYPES,
  emptyServiceDetails,
} from "@/lib/leadServiceSchemas";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Backend matches customers on the last 10 digits.
function hasUsablePhone(phone) {
  return (String(phone || "").replace(/\D/g, "").length) >= 10;
}

/**
 * Convert a lead into a case (visa / passport) or a service order (other services).
 * Mount it only while open: state is seeded from `lead` on mount.
 */
export default function LeadConvertModal({ lead, onClose, onConverted }) {
  const nav = useNavigate();
  const sd = lead.service_details || {};
  const st = lead.service_type || "visa";
  const [productId, setProductId] = useState(sd.visa_product_id || null);
  const [passportProductId, setPassportProductId] = useState(sd.passport_product_id || null);
  const [orderDetails, setOrderDetails] = useState(
    lead.service_details || emptyServiceDetails(st),
  );
  const [email, setEmail] = useState(lead.email || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const emailTrimmed = email.trim();
  const emailInvalid = !!emailTrimmed && !EMAIL_RE.test(emailTrimmed);
  const missingContact = !emailTrimmed && !hasUsablePhone(lead.phone);

  const submit = async () => {
    if (emailInvalid || missingContact) return;
    setError("");
    const body = { create_case: true, create_order: true };
    if (emailTrimmed) body.email = emailTrimmed;
    if (st === "visa") {
      if (!productId) {
        toast.error("Select a visa product to convert");
        return;
      }
      body.visa_product_id = productId;
    } else if (st === "passport") {
      if (!passportProductId) {
        toast.error("Select a passport product to convert");
        return;
      }
      body.passport_product_id = passportProductId;
      body.create_order = false;
    } else if (SIMPLE_SERVICE_TYPES.has(st)) {
      body.create_case = false;
      body.service_details = orderDetails;
    }
    setBusy(true);
    try {
      const r = await api.post(`/crm/leads/${lead.id}/convert`, body);
      toast.success("Lead converted");
      onClose();
      if (r.data?.case_id) nav(`/cases/${r.data.case_id}`);
      else if (r.data?.service_order_id) nav("/service-orders");
      else onConverted?.(r.data);
    } catch (err) {
      const msg = apiErrorMessage(err, "Convert failed");
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" data-testid="lead-convert-modal">
      <div className="bg-surface-card border border-border rounded-[12px] shadow-[var(--shadow-premium)] w-full max-w-lg p-4 space-y-3 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">
            Convert {lead.full_name}
            <span className="ml-2 text-ink-muted font-normal">
              ({SERVICE_TYPE_LABELS[st] || st})
            </span>
          </h3>
          <button type="button" onClick={onClose} className="text-ink-muted hover:text-ink">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <CrmField
            label="Customer email"
            error={emailInvalid ? "Enter a valid email or leave it blank" : null}
            hint={lead.email ? null : "Optional. Customer will be matched by phone."}
          >
            <CrmInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              autoComplete="off"
              data-testid="lead-convert-email"
            />
          </CrmField>
          <CrmField label="Phone">
            <CrmInput value={lead.phone || ""} readOnly disabled placeholder="No phone on lead" />
          </CrmField>
        </div>
        {missingContact && (
          <p className="text-[11px] text-danger rounded-lg border border-danger/30 bg-danger/5 px-3 py-2" data-testid="lead-convert-missing-contact">
            This lead has no phone number. Add an email above, or add a phone to the lead, to convert it.
          </p>
        )}
        {st === "visa" && (
          <CrmField label="Visa product" required>
            <ProductSelect
              value={productId}
              onChange={(v) => setProductId(v)}
              placeholder="Select product…"
              testId="lead-convert-product"
            />
          </CrmField>
        )}
        {st === "passport" && (
          <CrmField label="Passport product" required>
            <PassportProductSelect
              value={passportProductId}
              onChange={(v) => setPassportProductId(v)}
              placeholder="Select passport product…"
              testId="lead-convert-passport-product"
            />
          </CrmField>
        )}
        {!SIMPLE_SERVICE_TYPES.has(st) && (
          <p className="text-[11px] text-ink-muted rounded-lg border border-border bg-surface-muted/40 px-3 py-2">
            Creates <strong>one case</strong> for the contact person as traveler by default.
            Additional family travelers should be stored as traveler profiles under the same contact.
          </p>
        )}
        {SIMPLE_SERVICE_TYPES.has(st) && (
          <ServiceSectionFields serviceType={st} details={orderDetails} onChange={setOrderDetails} />
        )}
        {error && (
          <p className="text-[11px] text-danger font-medium rounded-lg border border-danger/30 bg-danger/5 px-3 py-2" data-testid="lead-convert-error">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <CrmButton variant="outline" size="sm" onClick={onClose}>Cancel</CrmButton>
          <CrmButton
            variant="solid"
            size="sm"
            loading={busy}
            disabled={busy || emailInvalid || missingContact}
            onClick={submit}
            data-testid="lead-convert-confirm"
          >
            {SIMPLE_SERVICE_TYPES.has(st) ? "Convert to order" : "Convert to case"}
          </CrmButton>
        </div>
      </div>
    </div>
  );
}
