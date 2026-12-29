"use client";

import { Save } from "lucide-react";
import { Field, Input } from "@/components/ui/field";
import { PhoneField } from "@/components/ui/phone-field";
import { isValidPhone } from "@/lib/phone";

/** Asked once for everybody in the application. */
export function ContactFields({ contact, onContact }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
      <Field label="Email" required>
        <Input type="email" autoComplete="email" data-testid="traveler-email" value={contact.email || ""} onChange={(e) => onContact("email", e.target.value)} />
      </Field>
      <Field label="Phone" required>
        <PhoneField
          variant="static"
          data-testid="traveler-phone"
          value={contact.phone || ""}
          onChange={(v) => onContact("phone", v)}
          error={(contact.phone || "").trim() && !isValidPhone(contact.phone) ? "Invalid for selected country" : undefined}
        />
      </Field>
    </div>
  );
}

export function SaveTravelers({ checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-ink-muted cursor-pointer" data-testid="save-as-profile-wrap">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} data-testid="save-as-profile" />
      <Save className="w-4 h-4 shrink-0" aria-hidden="true" />
      Save travelers with passport details to my account for next time
    </label>
  );
}
