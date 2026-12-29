/** Helpers for the extra questions of a visa: sections, missing answers and sensible dates. */
import { format } from "date-fns";
import { knownAnswers } from "@/lib/applyParty";

const isBirthDate = (key) => /(^|_)(dob|birth)/.test(key);
const isTripEnd = (key) => /(departure|return|exit)/.test(key);
const isTripStart = (key) => /(arrival|entry_date|travel_date)/.test(key);

/** Earliest and latest day that make sense for a date question. */
export function dateLimits(field, fields, values) {
  const today = format(new Date(), "yyyy-MM-dd");
  if (isBirthDate(field.field_key)) return { max: today };
  if (isTripEnd(field.field_key)) {
    const start = fields.find((f) => f.type === "date" && isTripStart(f.field_key));
    const arrival = start && values[start.field_key];
    return { min: arrival && arrival > today ? arrival : today };
  }
  if (isTripStart(field.field_key)) return { min: today };
  return {};
}

/** What is wrong with an answer that was given, or "" when it is fine. */
export function answerProblem(field, fields, values) {
  const value = String(values[field.field_key] ?? "").trim();
  if (!value) return "";
  if (field.type === "date") {
    const { min, max } = dateLimits(field, fields, values);
    if (min && value < min) return isTripEnd(field.field_key) ? "This must be on or after your arrival date" : "This date has already passed";
    if (max && value > max) return "This date is in the future";
  }
  if (field.type === "number" && Number(value) < 0) return "Enter a number of 0 or more";
  return "";
}

/** Questions still to be put to this traveler, grouped by section in the order staff set. */
export function detailSections(schema, member) {
  const known = knownAnswers(schema?.fields, member);
  const groups = new Map();
  (schema?.fields || []).forEach((f) => {
    if (f.field_key in known) return;
    const name = f.section || "";
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(f);
  });
  return [...groups].map(([name, fields]) => ({ name: name || (groups.size > 1 ? "More details" : ""), fields }));
}

export function isSectionReady(section, schema, values) {
  return section.fields.every((f) => {
    const empty = !String(values?.[f.field_key] ?? "").trim();
    return empty ? !f.required : !answerProblem(f, schema.fields, values);
  });
}
