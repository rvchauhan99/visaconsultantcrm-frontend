"use client";

import { Minus, Plus, User } from "lucide-react";
import { toast } from "sonner";
import PassportScanner from "@/components/passport/PassportScanner";
import { SearchableSelect } from "@/components/ui/searchable-select";
import { useTravelerFields } from "@/hooks/use-traveler-fields";
import { APPLY_MAX_TRAVELERS, travelerLabel } from "@/lib/applyParty";
import { ContactFields, SaveTravelers } from "./contact-fields";
import { DetailFields } from "./details-step";
import PartyCard, { StepHeading } from "./party-card";
import { NameAndBirth, PassportFields } from "./traveler-fields";

const isStarted = (m) => Boolean(m.full_name || m.dob || m.passport_number || Object.values(m.field_values || {}).some(Boolean));

/**
 * The whole arrival card on one page: how many people, where to send it, and one card per
 * traveler with passport and trip. Nothing here is about one country; the trip questions and
 * the name of the document come from Visa products.
 */
export default function ArrivalCardStep({
  schema, party, ready, activeIndex, onSelectTraveler, onAddTraveler, onRemoveTraveler, onContact, saveAsProfile, setSaveAsProfile, ...card
}) {
  const contact = party[0];
  const documentName = schema.page_content?.document_name || "arrival card";

  const removeLast = () => {
    const last = party.length - 1;
    // What somebody typed is only removed from their own card, on purpose
    if (isStarted(party[last])) toast.info(`${travelerLabel(party[last], last)} already has details. Use Remove on their card.`);
    else onRemoveTraveler(last);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500" data-testid="arrival-card-step">
      <section>
        <StepHeading first={activeIndex === 0}>How many people are you applying for?</StepHeading>
        <div className="flex items-center justify-between rounded-2xl bg-slate-100/80 px-4 sm:px-5 py-3">
          <span className="text-sm font-medium text-ink">Travelers</span>
          <div className="flex items-center gap-3">
            <CountButton label="One traveler less" icon={Minus} disabled={party.length <= 1} onClick={removeLast} testId="party-less" />
            <span className="w-5 text-center font-semibold text-ink tabular-nums" aria-live="polite" data-testid="party-count">{party.length}</span>
            <CountButton label="One traveler more" icon={Plus} disabled={party.length >= APPLY_MAX_TRAVELERS} onClick={onAddTraveler} testId="party-more" />
          </div>
        </div>
      </section>

      <section>
        <StepHeading>Where do we send your {documentName}?</StepHeading>
        <ContactFields contact={contact} onContact={onContact} />
      </section>

      <div className="space-y-4" data-testid="party-list">
        {party.map((m, i) => (
          <PartyCard
            key={m.id}
            member={m}
            index={i}
            open={i === activeIndex}
            ready={Boolean(ready[i])}
            onOpen={() => onSelectTraveler(i)}
            onRemove={party.length > 1 ? () => onRemoveTraveler(i) : null}
          >
            <TravelerForm {...card} schema={schema} party={party} index={i} />
          </PartyCard>
        ))}
      </div>

      <SaveTravelers checked={saveAsProfile} onChange={setSaveAsProfile} />
    </div>
  );
}

function CountButton({ label, icon: Icon, testId, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      data-testid={testId}
      className="w-9 h-9 rounded-full border border-border bg-white text-ink hover:border-navy hover:text-navy disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
      {...props}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

function TravelerForm({ index, schema, sections, fields, setFields, traveler, setTraveler, party, profiles, onPrefill, passportMinMonths, passportValid }) {
  const edit = useTravelerFields({ setTraveler, requiresPassport: true });

  return (
    <div className="px-4 sm:px-6 pb-6 pt-1 space-y-6">
      <section>
        <h3 className="text-base font-semibold text-ink mb-3">Enter the passport details</h3>
        <PassportScanner
          traveler={traveler}
          setTraveler={setTraveler}
          onStatuses={edit.handleOcrStatuses}
          onManual={() => edit.setOcrStatuses({})}
        />
        {profiles.length > 0 ? (
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-ink-muted" data-testid="prefill-panel">
            <User className="w-4 h-4 text-navy" aria-hidden="true" /> Or use someone you saved:
            <SearchableSelect
              data-testid="prefill-select"
              className="w-auto min-w-[12rem]"
              clearable={false}
              placeholder="Choose a traveler"
              searchPlaceholder="Search travelers…"
              value=""
              onChange={(v) => { if (v) onPrefill(v); }}
              options={profiles.map((p) => ({ value: p.id, label: `${p.full_name} · ${p.passport_number_masked || "no passport"}` }))}
            />
          </div>
        ) : null}
        <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
          <NameAndBirth traveler={traveler} edit={edit} requiresPassport />
          <PassportFields traveler={traveler} edit={edit} passportMinMonths={passportMinMonths} passportValid={passportValid} allRequired />
        </div>
        <p className="text-xs text-ink-muted mt-3">We only accept Indian passports.</p>
      </section>
      <DetailFields schema={schema} sections={sections} fields={fields} setFields={setFields} first={index > 0 ? party[0] : null} />
    </div>
  );
}
