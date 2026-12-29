"use client";

import OCRFieldStatus from "@/components/passport/OCRFieldStatus";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, Input } from "@/components/ui/field";
import { SearchableSelect } from "@/components/ui/searchable-select";

/** Fields for one traveler. `edit` comes from useTravelerFields. */
export function NameAndBirth({ traveler, edit, requiresPassport }) {
  const { ocrStatuses, upd, handleDobChange } = edit;
  return (
    <>
      <Field label={requiresPassport ? "Full name (as on passport)" : "Full name"} required>
        <Input data-testid="traveler-name" value={traveler.full_name || ""} onChange={(e) => upd("full_name", e.target.value)} />
        <OCRFieldStatus status={ocrStatuses.full_name} />
      </Field>
      <Field label="Date of birth" required>
        <DatePicker
          data-testid="traveler-dob"
          value={traveler.dob || null}
          onChange={handleDobChange}
          fromYear={1940}
          toYear={new Date().getFullYear()}
          clearable={false}
        />
        <OCRFieldStatus status={ocrStatuses.dob} />
      </Field>
    </>
  );
}

/** `allRequired`: an official form that also needs the gender and nationality. */
export function PassportFields({ traveler, edit, passportMinMonths, passportValid, allRequired = false }) {
  const { ocrStatuses, upd, handleIssueChange, handleExpiryChange } = edit;
  return (
    <>
      <Field label="Passport number" required>
        <Input
          data-testid="traveler-passport"
          value={traveler.passport_number || ""}
          onChange={(e) => upd("passport_number", e.target.value.toUpperCase())}
        />
        <OCRFieldStatus status={ocrStatuses.passport_number} />
      </Field>
      <Field label="Passport expiry" required>
        <DatePicker
          data-testid="traveler-passport-expiry"
          value={traveler.passport_expiry_date || null}
          onChange={handleExpiryChange}
          fromYear={new Date().getFullYear() - 1}
          toYear={new Date().getFullYear() + 20}
          clearable={false}
        />
        <OCRFieldStatus status={ocrStatuses.passport_expiry_date} />
        {traveler.passport_expiry_date && !passportValid ? (
          <p className="text-xs text-danger mt-1" data-testid="passport-validity-error">
            Must be valid at least {passportMinMonths} more month{passportMinMonths === 1 ? "" : "s"} — please renew before applying.
          </p>
        ) : (
          <p className="text-xs text-ink-muted mt-1">
            Must be valid at least {passportMinMonths} month{passportMinMonths === 1 ? "" : "s"} from today.
          </p>
        )}
      </Field>
      <Field label="Passport issue date">
        <DatePicker
          data-testid="traveler-issue"
          value={traveler.passport_issue_date || null}
          onChange={handleIssueChange}
          fromYear={1990}
          toYear={new Date().getFullYear()}
        />
        <OCRFieldStatus status={ocrStatuses.passport_issue_date} />
      </Field>
      <Field label="Gender" required={allRequired}>
        <SearchableSelect
          data-testid="traveler-gender"
          clearable
          placeholder="Select…"
          searchPlaceholder="Search…"
          value={traveler.gender || null}
          onChange={(v) => upd("gender", v || "")}
          options={[
            { value: "Male", label: "Male" },
            { value: "Female", label: "Female" },
            { value: "Other", label: "Other" },
          ]}
        />
        <OCRFieldStatus status={ocrStatuses.gender} />
      </Field>
      <Field label="Nationality" required={allRequired}>
        <SearchableSelect
          data-testid="traveler-nationality"
          clearable
          placeholder="Select…"
          searchPlaceholder="Search…"
          value={traveler.nationality || null}
          onChange={(v) => upd("nationality", v || "")}
          options={[
            { value: "IND", label: "Indian (IND)" },
            { value: "NPL", label: "Nepalese (NPL)" },
            { value: "BGD", label: "Bangladeshi (BGD)" },
            { value: "LKA", label: "Sri Lankan (LKA)" },
            { value: "OTHER", label: "Other" },
          ]}
        />
        <OCRFieldStatus status={ocrStatuses.nationality} />
      </Field>
    </>
  );
}
