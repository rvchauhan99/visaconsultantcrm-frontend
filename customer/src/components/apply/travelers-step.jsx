"use client";

import { Plus, Trash2, User } from "lucide-react";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { APPLY_MAX_TRAVELERS, travelerLabel } from "@/lib/applyParty";
import { ContactFields } from "./contact-fields";
import { StepHeading } from "./party-card";
import StepTitle from "./step-title";

/**
 * First step of a simple visa: only who is going and where to send it. Everything
 * else is read from the passport in the next step.
 */
export default function TravelersStep({ party, onName, onContact, onAddTraveler, onRemoveTraveler, profiles, onSavedTraveler }) {
  const full = party.length >= APPLY_MAX_TRAVELERS;
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500" data-testid="travelers-step">
      <section className="max-w-xl mx-auto">
        <StepTitle title="Who is going on this trip?">Add everyone who is travelling, or continue on your own.</StepTitle>
        <ul className="space-y-2" data-testid="party-list">
          {party.map((m, i) => (
            <li key={m.id} className="flex items-center gap-2 border-b border-dashed border-slate-300 focus-within:border-visa transition-colors">
              <input
                value={m.full_name || ""}
                onChange={(e) => onName(i, e.target.value)}
                placeholder={`Name of traveler ${i + 1}`}
                aria-label={`Name of traveler ${i + 1}, as on the passport`}
                autoComplete={i === 0 ? "name" : "off"}
                data-testid={`traveler-name-${i}`}
                className="flex-1 min-w-0 bg-transparent py-3.5 text-lg sm:text-xl text-center text-ink placeholder:text-slate-400 outline-none"
              />
              {party.length > 1 ? (
                <button
                  type="button"
                  onClick={() => onRemoveTraveler(i)}
                  aria-label={`Remove ${travelerLabel(m, i)}`}
                  data-testid={`party-remove-${i}`}
                  className="p-2 rounded-full text-ink-muted hover:text-danger hover:bg-danger/10 transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onAddTraveler}
            disabled={full}
            data-testid="party-more"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-visa text-visa text-sm font-semibold hover:bg-visa/5 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" /> Add another traveler
          </button>
          {profiles.length > 0 && !full ? (
            <span className="inline-flex items-center gap-2 text-sm text-ink-muted" data-testid="prefill-panel">
              <User className="w-4 h-4 text-navy" aria-hidden="true" />
              <SearchableSelect
                data-testid="prefill-select"
                className="w-auto min-w-[13rem]"
                clearable={false}
                placeholder="Use someone you saved"
                searchPlaceholder="Search travelers…"
                value=""
                onChange={(v) => { if (v) onSavedTraveler(v); }}
                options={profiles.map((p) => ({ value: p.id, label: `${p.full_name} · ${p.passport_number_masked || "no passport"}` }))}
              />
            </span>
          ) : null}
        </div>
        {full ? <p className="text-xs text-ink-muted text-center mt-3">You can add up to {APPLY_MAX_TRAVELERS} travelers in one application.</p> : null}
      </section>

      <section className="max-w-xl mx-auto">
        <StepHeading>Where can we reach you?</StepHeading>
        <ContactFields contact={party[0]} onContact={onContact} />
      </section>
    </div>
  );
}
