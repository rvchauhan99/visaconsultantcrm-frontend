"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";
import MobileUploadModal from "@/components/customer/mobile-upload-modal";
import { buildFieldStatuses, mapOcrToTraveler } from "@/config/passportFieldMap";
import { usePassportOCR } from "@/hooks/usePassportOCR";
import { useTravelerFields } from "@/hooks/use-traveler-fields";
import { viewUrl } from "@/lib/api";
import { DOC_KEY_PASSPORT } from "@/lib/applySteps";
import { SaveTravelers } from "./contact-fields";
import DocumentTile from "./document-tile";
import StepTitle from "./step-title";
import PartyCard from "./party-card";
import { NameAndBirth, PassportFields } from "./traveler-fields";

const fileId = (upload) => upload?.storage_key || upload?.file_url || null;

/**
 * Second step of a simple visa: one card per traveler with their documents. The passport is
 * uploaded once; it is kept as a document and also fills in the details, which the customer checks.
 */
export default function PassportDocumentsStep({
  party, ready, activeIndex, onSelectTraveler, onRemoveTraveler, saveAsProfile, setSaveAsProfile, phone, ...card
}) {
  const [phoneOpen, setPhoneOpen] = useState(false);
  const documents = card.schema.documents;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500" data-testid="passport-documents-step">
      <StepTitle title="Add the documents" focus={activeIndex === 0}>
        <ShieldCheck className="inline w-4 h-4 mr-1.5 align-[-3px] text-success" aria-hidden="true" />
        Private and encrypted. Only your consultant sees them.
      </StepTitle>

      {phone ? (
        <button
          type="button"
          onClick={() => setPhoneOpen(true)}
          data-testid="upload-from-mobile-trigger"
          className="hidden sm:flex w-full items-center gap-3 rounded-2xl bg-visa/5 hover:bg-visa/10 px-4 py-3 text-left text-sm text-ink transition cursor-pointer"
        >
          <Smartphone className="w-5 h-5 text-visa shrink-0" aria-hidden="true" />
          <span className="flex-1">Easier with your phone’s camera? Scan a QR code and take the pictures there.</span>
          <QrCode className="w-5 h-5 text-visa shrink-0" aria-hidden="true" />
        </button>
      ) : null}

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
            <TravelerDocuments {...card} memberId={m.id} />
          </PartyCard>
        ))}
      </div>

      <SaveTravelers checked={saveAsProfile} onChange={setSaveAsProfile} />

      {phone ? (
        <MobileUploadModal
          {...phone}
          open={phoneOpen}
          onOpenChange={setPhoneOpen}
          uploadedDocs={card.uploads}
          totalCount={documents.filter((d) => d.required !== false).length || documents.length}
        />
      ) : null}
    </div>
  );
}

function TravelerDocuments({ memberId, schema, uploads, onUpload, traveler, setTraveler, passportMinMonths, passportValid }) {
  const edit = useTravelerFields({ setTraveler, requiresPassport: true });
  const { scan, loading: reading } = usePassportOCR();
  const passport = uploads[DOC_KEY_PASSPORT];
  const passportId = fileId(passport);
  // Coming back to a passport whose details are there must not undo what was corrected by hand
  const readId = useRef(traveler.passport_number ? passportId : null);

  // It can come from this page, the phone or the saved documents, so it is read from where it is kept
  useEffect(() => {
    if (!passportId || passportId === readId.current) return undefined;
    // This card shows one traveler; a late answer must not end up with the next one
    let here = true;
    const read = async () => {
      try {
        const res = await fetch(viewUrl(passport.file_url));
        if (!res.ok) throw new Error("We could not open the file. Please type the details below.");
        const blob = await res.blob();
        if (!here) return;
        const data = await scan(new File([blob], passport.filename || "passport.jpg", { type: blob.type }));
        if (!data || !here) return;
        readId.current = passportId;
        setTraveler((prev) => mapOcrToTraveler(data, prev));
        edit.handleOcrStatuses(data);
        const unsure = Object.values(buildFieldStatuses(data)).includes("needs_review");
        toast.success(unsure ? "Passport read. Please check the details marked “Please verify”." : "Passport read. Please check the details.");
      } catch (err) {
        if (!here) return;
        readId.current = passportId;
        toast.error(err.message || "We could not read this passport. Please type the details below.");
      }
    };
    read();
    return () => { here = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passportId]);

  return (
    <div className="px-4 sm:px-6 pb-6 pt-1 space-y-6">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {schema.documents.map((d) => (
          <DocumentTile key={d.doc_key} doc={d} value={uploads[d.doc_key]} camera={d.doc_key === DOC_KEY_PASSPORT} onUpload={(u) => onUpload(memberId, d, u)} />
        ))}
      </div>

      {reading ? (
        <div className="rounded-2xl bg-slate-50 border border-border px-4 py-5 flex items-center gap-3 text-sm font-medium text-ink" role="status" data-testid="scan-progress">
          <Loader2 className="w-5 h-5 animate-spin text-visa" aria-hidden="true" /> Reading the passport. This takes a few seconds.
        </div>
      ) : null}

      {passport && !reading ? (
        <section data-testid="passport-details">
          <h3 className="text-base font-semibold text-ink">Check the passport details</h3>
          <p className="text-sm text-ink-muted mt-1 mb-4">They have to be exactly as in the passport. We only accept Indian passports.</p>
          <div className="grid md:grid-cols-2 gap-x-5 gap-y-4">
            <NameAndBirth traveler={traveler} edit={edit} requiresPassport />
            <PassportFields traveler={traveler} edit={edit} passportMinMonths={passportMinMonths} passportValid={passportValid} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
