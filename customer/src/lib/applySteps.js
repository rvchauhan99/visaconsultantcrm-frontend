/** Build dynamic /apply wizard steps from the visa product. Staff pick the flow in CRM → Visa products. */

export const DOC_KEY_PASSPORT = "passport_scan"

const STEP_META = {
  traveler: { key: "traveler", label: "Travelers" },
  profile: { key: "profile", label: "About you" },
  details: { key: "details", label: "Details" },
  documents: { key: "documents", label: "Documents" },
  payment: { key: "payment", label: "Review & pay" },
}

/** An arrival card is one short page: passport, contact and trip together. */
export function isArrivalCard(schema) {
  return schema?.apply_flow === "arrival_card"
}

/**
 * A simple visa on the new country page, with the passport as a document and nothing asked about
 * the person first: names, then documents (the passport fills in the details), then pay.
 */
export function isPassportFirst(schema) {
  return Boolean(schema?.page_content)
    && (schema.apply_flow || "standard") === "standard"
    && (schema.profile_questions || []).length === 0
    && (schema.documents || []).some((d) => d.doc_key === DOC_KEY_PASSPORT && d.required !== false)
}

/** Email and phone once for everybody; who is whose relative is not asked. */
export function asksContactOnce(schema) {
  return isArrivalCard(schema) || isPassportFirst(schema)
}

/** When it will be ready. An arrival card is filed just before the trip, not some days from now. */
export function readyText(schema) {
  const text = schema?.page_content?.delivery_text
  if (text) return text
  return isArrivalCard(schema) ? "Ready before you travel" : `Processing about ${schema?.processing_time_days} days`
}

/**
 * @param {{ apply_flow?: string, profile_questions?: unknown[], fields?: unknown[], documents?: unknown[] } | null | undefined} schema
 * @returns {{ key: string, label: string }[]}
 */
export function buildApplySteps(schema) {
  const steps = [isArrivalCard(schema) ? { ...STEP_META.traveler, label: "Your details" } : STEP_META.traveler]
  if ((schema?.profile_questions || []).length > 0) steps.push(STEP_META.profile)
  if ((schema?.fields || []).length > 0 && !isArrivalCard(schema)) steps.push(STEP_META.details)
  // The visa's own questions come after the passport when that answers some of them
  if ((schema?.documents || []).length > 0) steps.splice(isPassportFirst(schema) ? 1 : steps.length, 0, STEP_META.documents)
  steps.push(STEP_META.payment)
  return steps
}

export function productRequiresPassport(schema) {
  return isArrivalCard(schema) || (schema?.documents || []).some((d) => d.doc_key === DOC_KEY_PASSPORT)
}

/** Map a saved draft step key onto the current active step list. */
export function resolveDraftStepIndex(stepKey, activeSteps) {
  if (!stepKey || !activeSteps?.length) return 0
  const idx = activeSteps.findIndex((s) => s.key === stepKey)
  if (idx >= 0) return idx
  // A step the visa no longer has (or "review", now part of the last step): go to the end,
  // the caller stops at the first unfinished step
  return ["profile", "details", "documents", "review"].includes(stepKey) ? activeSteps.length - 1 : 0
}
