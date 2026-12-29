"use client";

import { Check, Copy } from "lucide-react";
import { DatePicker } from "@/components/ui/date-picker";
import { Field, Input } from "@/components/ui/field";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { answerProblem, dateLimits, isSectionReady } from "@/lib/applyDetails";
import { memberDisplayName } from "@/lib/applyParty";
import { cn } from "@/lib/utils";
import StepTitle from "./step-title";
import PartyTravelerTabs from "./party-tabs";

/** The visa's own questions. Questions with a section are shown one section at a time. */
export default function DetailsStep({
  schema, sections, sectionIndex, onSection, fields, setFields, party, activeIndex, onSelectTraveler, hiddenCount,
}) {
  const section = sections[sectionIndex] || sections[0];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500" data-testid="apply-details-step">
      <StepTitle title={section?.name || "A few more details"}>
        Specific to {schema.country_name}. {party.length > 1 ? "Complete for each traveler." : ""}
        {hiddenCount > 0 && " Details you already gave are filled in for you."}
      </StepTitle>
      <PartyTravelerTabs party={party} activeIndex={activeIndex} onSelectTraveler={onSelectTraveler} testIdPrefix="details-party-tab" sticky />

      {sections.length > 1 ? (
        <div className="flex sm:flex-wrap gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1" role="tablist" aria-label="Parts of the form">
          {sections.map((s, i) => {
            const ready = isSectionReady(s, schema, fields);
            const selected = s === section;
            return (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSection(i)}
                data-testid={`details-section-${i}`}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-colors cursor-pointer",
                  selected ? "border-navy bg-navy/5 text-navy font-semibold" : "border-border bg-white text-ink-muted hover:text-navy",
                )}
              >
                {ready ? <Check className="w-3.5 h-3.5 text-success" aria-label="Complete" /> : null}
                {s.name}
              </button>
            );
          })}
        </div>
      ) : null}

      {!section ? (
        <div className="text-center py-8 text-ink-muted">
          {schema.fields?.length ? "You already gave us everything we need here. You can continue." : "No extra questions for this visa. You can continue."}
        </div>
      ) : null}

      {section ? (
        <SectionFields section={section} schema={schema} fields={fields} setFields={setFields} first={activeIndex > 0 ? party[0] : null} />
      ) : null}
    </div>
  );
}

/** All sections under each other, for a visa whose whole form is one page. */
export function DetailFields({ sections, ...props }) {
  return sections.map((section) => (
    <section key={section.name} data-testid="apply-details-inline">
      <h3 className="text-base font-semibold text-ink mb-3">{section.name || "Your trip"}</h3>
      <SectionFields section={section} {...props} />
    </section>
  ));
}

/** `first`: the first traveler, when somebody else is being filled in. */
function SectionFields({ section, schema, fields, setFields, first }) {
  const upd = (k, v) => setFields((p) => ({ ...p, [k]: v }));

  // Families usually share the trip, the home and the host, but not the job
  const copied = {};
  section.fields.forEach((f) => {
    if (/(^|_)occupation/.test(f.field_key)) return;
    const value = first?.field_values?.[f.field_key];
    if (value && !fields[f.field_key]) copied[f.field_key] = value;
  });

  return (
    <>
      {Object.keys(copied).length > 0 ? (
        <button
          type="button"
          onClick={() => setFields((p) => ({ ...p, ...copied }))}
          data-testid="details-copy"
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-navy/30 px-4 py-2 text-sm font-medium text-navy hover:bg-navy/5 cursor-pointer"
        >
          <Copy className="w-4 h-4" aria-hidden="true" /> Same as {memberDisplayName(first, 0)}
        </button>
      ) : null}

      <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
        {section.fields.map((f) => {
          const problem = answerProblem(f, schema.fields, fields);
          return (
            <Field key={f.field_key} label={f.label.trim()} required={Boolean(f.required)}>
              {f.type === "dropdown" ? (
                <SearchableSelect
                  data-testid={`field-${f.field_key}`}
                  clearable={!f.required}
                  placeholder="Select…"
                  searchPlaceholder="Search options…"
                  value={fields[f.field_key] || null}
                  onChange={(v) => upd(f.field_key, v || "")}
                  options={(f.options || []).map((o) => ({ value: o, label: o }))}
                />
              ) : f.type === "date" ? (
                <DatePicker
                  data-testid={`field-${f.field_key}`}
                  value={fields[f.field_key] || null}
                  onChange={(v) => upd(f.field_key, v || "")}
                  clearable={!f.required}
                  {...dateLimits(f, schema.fields, fields)}
                />
              ) : (
                <Input
                  type={f.type === "number" ? "number" : "text"}
                  min={f.type === "number" ? 0 : undefined}
                  data-testid={`field-${f.field_key}`}
                  value={fields[f.field_key] || ""}
                  onChange={(e) => upd(f.field_key, e.target.value)}
                />
              )}
              {problem ? <p className="text-xs text-danger mt-1" role="alert" data-testid={`problem-${f.field_key}`}>{problem}</p> : null}
            </Field>
          );
        })}
      </div>
    </>
  );
}
