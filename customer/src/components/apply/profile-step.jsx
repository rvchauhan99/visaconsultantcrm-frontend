"use client";

import { useEffect, useRef } from "react";
import {
  Armchair, Briefcase, Building2, Check, Copy, FileCheck2, GraduationCap, HeartHandshake, Hotel, House,
  Laptop, Sprout, Store, User, UserRound, Users, Wallet,
} from "lucide-react";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { askedQuestions, isAnswered, isProfileComplete, schemaForProfile } from "@/lib/applicantProfile";
import { memberDisplayName } from "@/lib/applyParty";
import { cn } from "@/lib/utils";
import StepTitle from "./step-title";
import PartyTravelerTabs from "./party-tabs";

// Pictures for the common answers; an answer without one simply shows its text.
const ICONS = {
  "occupation:salaried": Briefcase,
  "occupation:business": Store,
  "occupation:self_employed": Laptop,
  "occupation:student": GraduationCap,
  "occupation:farmer": Sprout,
  "occupation:retired": Armchair,
  "occupation:homemaker": House,
  "occupation:not_working": UserRound,
  "business_type:proprietor": User,
  "business_type:partnership": Users,
  "business_type:company": Building2,
  "sponsor:self": Wallet,
  "sponsor:other": HeartHandshake,
  "stay:hotel": Hotel,
  "stay:host": House,
};

/** Short questions, one after another. The answers decide the documents and the rest of the form. */
export default function ProfileStep({ schema, profile, onChange, party, activeIndex, onSelectTraveler }) {
  const questions = askedQuestions(schema.profile_questions, profile);
  const firstOpen = questions.findIndex((q) => !isAnswered(q, profile));
  const visible = firstOpen < 0 ? questions : questions.slice(0, firstOpen + 1);
  const done = isProfileComplete(schema.profile_questions, profile);
  const cities = schema.page_content?.appointment_centers || [];
  const first = party[0];
  const canCopy = activeIndex > 0 && isProfileComplete(schema.profile_questions, first?.profile);

  // Bring the next question into view after an answer, but not when the step opens
  const lastRef = useRef(null);
  const shown = useRef({ traveler: activeIndex, count: visible.length });
  useEffect(() => {
    const before = shown.current;
    shown.current = { traveler: activeIndex, count: visible.length };
    if (before.traveler === activeIndex && visible.length > before.count) {
      lastRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [visible.length, activeIndex]);

  const choose = (question, value) => {
    if (!question.multiple) return onChange({ ...profile, [question.key]: value });
    const given = profile[question.key] || [];
    let next = given.includes(value) ? given.filter((v) => v !== value) : [...given, value];
    // "None of these" and a real answer cannot both be true
    if (value === "none") next = next.filter((v) => v === "none");
    else next = next.filter((v) => v !== "none");
    return onChange({ ...profile, [question.key]: next });
  };

  return (
    <div data-testid="apply-profile-step">
      <StepTitle title="Tell us about yourself">
        Your answers decide which documents you need, so you are only asked for what matters.
      </StepTitle>

      <PartyTravelerTabs party={party} activeIndex={activeIndex} onSelectTraveler={onSelectTraveler} testIdPrefix="profile-party-tab" />
      {canCopy && !visible.some((q) => isAnswered(q, profile)) ? (
        <button
          type="button"
          onClick={() => onChange({ ...first.profile })}
          data-testid="profile-copy"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy/30 px-4 py-2 text-sm font-medium text-navy hover:bg-navy/5 cursor-pointer"
        >
          <Copy className="w-4 h-4" aria-hidden="true" /> Same answers as {memberDisplayName(first, 0)}
        </button>
      ) : null}

      <div className="space-y-8">
        {visible.map((q, i) => {
          const given = [].concat(profile[q.key] || []);
          return (
            <section key={q.key} ref={i === visible.length - 1 ? lastRef : null} data-testid={`profile-q-${q.key}`}>
              <h3 id={`profile-${q.key}`} className="text-base font-semibold text-ink">{q.label}</h3>
              {q.hint ? <p className="text-sm text-ink-muted mt-0.5">{q.hint}</p> : null}
              <div
                role={q.multiple ? "group" : "radiogroup"}
                aria-labelledby={`profile-${q.key}`}
                className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
              >
                {q.options.map((o) => {
                  const selected = given.includes(o.value);
                  const Icon = ICONS[`${q.key}:${o.value}`];
                  return (
                    <button
                      key={o.value}
                      type="button"
                      role={q.multiple ? "checkbox" : "radio"}
                      aria-checked={selected}
                      onClick={() => choose(q, o.value)}
                      data-testid={`profile-${q.key}-${o.value}`}
                      className={cn(
                        "relative min-h-14 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer flex items-center gap-3",
                        selected ? "border-navy bg-navy/5 text-navy ring-1 ring-navy" : "border-border bg-white text-ink hover:border-navy/50",
                      )}
                    >
                      {Icon ? <Icon className="w-5 h-5 shrink-0" aria-hidden="true" /> : null}
                      <span className="flex-1">{o.label}</span>
                      {selected ? <Check className="w-4 h-4 shrink-0" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        {done && cities.length ? (
          <section>
            <h3 className="text-base font-semibold text-ink">Which city suits you for the appointment?</h3>
            <p className="text-sm text-ink-muted mt-0.5">Optional. We try to book here, depending on free slots.</p>
            <div className="mt-3 max-w-sm">
              <SearchableSelect
                data-testid="profile-appointment-city"
                placeholder="Choose a city"
                searchPlaceholder="Search cities…"
                clearable
                value={profile.appointment_city || null}
                onChange={(v) => onChange({ ...profile, appointment_city: v || "" })}
                options={cities.map((c) => ({ value: c.name, label: c.state ? `${c.name}, ${c.state}` : c.name }))}
              />
            </div>
          </section>
        ) : null}

        {done ? <Checklist documents={schemaForProfile(schema, profile).documents} total={schema.documents.length} /> : null}
      </div>
    </div>
  );
}

function Checklist({ documents, total }) {
  if (!documents.length) return null;
  return (
    <section className="rounded-2xl border border-navy/15 bg-navy/5 p-5" data-testid="profile-checklist" aria-live="polite">
      <h3 className="flex items-center gap-2 text-base font-semibold text-navy">
        <FileCheck2 className="w-5 h-5" aria-hidden="true" />
        Your checklist: {documents.length} document{documents.length === 1 ? "" : "s"}
        {documents.length < total ? <span className="font-normal text-sm text-ink-muted">instead of {total}</span> : null}
      </h3>
      <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-ink">
        {documents.map((d) => (
          <li key={d.doc_key} className="flex gap-2">
            <Check className="w-4 h-4 mt-0.5 text-navy shrink-0" aria-hidden="true" />
            <span>{d.name}{d.required === false ? <span className="text-ink-muted"> (optional)</span> : null}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
