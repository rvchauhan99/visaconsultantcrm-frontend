/**
 * Which documents and questions apply to a traveler, from their "About you" answers.
 * The server repeats applies() when the case is created (engines/applicant_profile.py);
 * keep the two in step.
 */

const answersOf = (profile, key) => {
  const value = profile?.[key];
  if (value == null || value === "") return [];
  return Array.isArray(value) ? value : [value];
};

/** Follow-up questions (like business type) are only asked after a matching answer. */
function isAsked(question, profile) {
  return Object.entries(question?.when || {}).every(([parent, values]) => {
    const given = answersOf(profile, parent);
    return !given.length || given.some((v) => values.includes(v));
  });
}

export function applies(rules, profile, questions) {
  const groups = {};
  (rules || []).forEach((rule) => {
    const [key, value] = String(rule).split(":");
    (groups[key] ||= []).push(value);
  });
  return Object.entries(groups).every(([key, allowed]) => {
    if (!isAsked(questions?.find((q) => q.key === key), profile)) return false;
    const given = answersOf(profile, key);
    return !given.length || given.some((v) => allowed.includes(v));
  });
}

/** The questions to put to this traveler, given the answers so far. */
export function askedQuestions(questions, profile) {
  return (questions || []).filter((q) =>
    Object.entries(q.when || {}).every(([parent, values]) => answersOf(profile, parent).some((v) => values.includes(v))),
  );
}

export function isAnswered(question, profile) {
  return answersOf(profile, question.key).length > 0;
}

export function isProfileComplete(questions, profile) {
  return askedQuestions(questions, profile).every((q) => isAnswered(q, profile));
}

/** The visa's documents and questions, cut down to what this traveler needs. */
export function schemaForProfile(schema, profile) {
  const questions = schema?.profile_questions;
  if (!questions?.length || !Object.keys(profile || {}).length) return schema;
  return {
    ...schema,
    documents: (schema.documents || []).filter((d) => applies(d.applies_to, profile, questions)),
    fields: (schema.fields || []).filter((f) => applies(f.applies_to, profile, questions)),
  };
}

/** Question and answer texts for the review page. */
export function describeProfile(questions, profile) {
  const rows = askedQuestions(questions, profile).map((q) => {
    const given = answersOf(profile, q.key);
    return { label: q.label, value: q.options.filter((o) => given.includes(o.value)).map((o) => o.label).join(", ") };
  });
  if (profile?.appointment_city) rows.push({ label: "Preferred appointment city", value: profile.appointment_city });
  return rows.filter((r) => r.value);
}
