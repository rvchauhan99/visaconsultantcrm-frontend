/**
 * Eligibility check before an application. The questions come from CRM → Visa products;
 * answers are { questionId: [optionId, ...] } and stay in this browser tab until they are
 * saved with the application.
 */
import { ELIGIBILITY_PREFIX as PREFIX } from "@/lib/session";

const EMPTY = { answers: {}, started: false };

/** `started`: the customer has seen the result and went on to the application. */
export function readEligibility(productId) {
  if (typeof window === "undefined") return EMPTY;
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(PREFIX + productId) || "{}") };
  } catch {
    return EMPTY;
  }
}

export function saveEligibility(productId, value) {
  if (typeof window !== "undefined") sessionStorage.setItem(PREFIX + productId, JSON.stringify(value));
}

export function clearEligibility(productId) {
  if (typeof window !== "undefined") sessionStorage.removeItem(PREFIX + productId);
}

const chosen = (question, answers) => question.options.filter((o) => (answers?.[question.id] || []).includes(o.id));

/** First question without an answer; -1 when all are answered. Questions may have changed since. */
export function firstUnanswered(questions, answers) {
  return questions.findIndex((q) => !chosen(q, answers).length);
}

/** The answer after a click: one choice, or several where "None of these" stands alone. */
export function toggleOption(question, given = [], option) {
  if (!question.multiple) return [option.id];
  if (given.includes(option.id)) return given.filter((id) => id !== option.id);
  if (option.exclusive) return [option.id];
  const exclusive = question.options.filter((o) => o.exclusive).map((o) => o.id);
  return [...given.filter((id) => !exclusive.includes(id)), option.id];
}

/** Notes for the result page, split into what helps and what to prepare. */
export function eligibilityResult(questions, answers) {
  const notes = questions.flatMap((q) => chosen(q, answers)).filter((o) => o.note);
  const texts = (result) => [...new Set(notes.filter((o) => o.result === result).map((o) => o.note))];
  return { good: texts("good"), prepare: texts("prepare") };
}

/** What the answers already fill in on the application: "About you" and the visa's own questions. */
export function prefillFromEligibility(schema, answers) {
  const profile = {};
  const fields = {};
  (schema?.eligibility_questions || []).flatMap((q) => chosen(q, answers)).forEach((option) => {
    (option.fills || []).forEach((fill) => {
      const at = fill.indexOf(":");
      const key = fill.slice(0, at);
      const value = fill.slice(at + 1);
      if (key.startsWith("field.")) {
        const field = (schema.fields || []).find((f) => f.field_key === key.slice("field.".length));
        if (field?.options?.includes(value)) fields[field.field_key] = value;
        return;
      }
      const question = (schema.profile_questions || []).find((q) => q.key === key);
      if (!question?.options.some((o) => o.value === value)) return;
      profile[key] = question.multiple ? [...new Set([...(profile[key] || []), value])] : value;
    });
  });
  return { profile, fields };
}
