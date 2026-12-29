"use client";

import { useState } from "react";
import { Eye, FileText, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { resolveFileUrl } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

const FIRST_VIEW = 9;

/** Always the live document list from the product master. */
export default function DocumentsSection({ documents, note }) {
  const [showAll, setShowAll] = useState(false);
  const [openDoc, setOpenDoc] = useState(null);
  // Some documents are only for certain applicants, like students or business owners
  const byProfile = documents.some((d) => d.applies_to_label);
  const required = documents.filter((d) => d.required && !d.applies_to_label).length;
  // What everyone needs comes first, then what depends on the applicant
  const ordered = byProfile ? [...documents].sort((a, b) => Boolean(a.applies_to_label) - Boolean(b.applies_to_label)) : documents;
  const visible = showAll ? ordered : ordered.slice(0, FIRST_VIEW);

  return (
    <Section id="documents" title="What documents do you need?">
      <div className={cn(cardClass, "p-4 sm:p-6 space-y-5")}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">Documents</h3>
          <span className="text-xs font-semibold text-slate-500 px-2.5 py-0.5 rounded-full border border-slate-200">{required} {byProfile ? "for everyone" : "required"}</span>
        </div>

        {byProfile ? (
          <p className="text-sm text-slate-600">
            You only need the documents that match you. Answer a few quick questions in the application to get your own list.
          </p>
        ) : null}

        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {visible.map((doc) => (
            <li key={doc.doc_key}>
              <button
                type="button"
                onClick={() => setOpenDoc(doc)}
                data-testid={`country-doc-${doc.doc_key}`}
                className="group w-full h-full text-left p-4 rounded-xl bg-white border border-slate-200/80 hover:border-visa/60 hover:shadow-lg transition flex flex-col justify-between cursor-pointer"
              >
                <span className="block w-full">
                  <span className="flex items-start justify-between gap-2 mb-2.5">
                    <span className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 group-hover:text-visa flex items-center justify-center transition">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                        doc.required ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-500 border-slate-200",
                      )}
                    >
                      {doc.required ? (doc.applies_to_label ? "If it applies" : "Required") : "Optional"}
                    </span>
                  </span>
                  <span className="block text-sm font-bold text-slate-900 group-hover:text-visa transition">{doc.name}</span>
                  {doc.applies_to_label ? <span className="block text-xs font-semibold text-visa mt-1">{doc.applies_to_label}</span> : null}
                  {doc.description ? <span className="block text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{doc.description}</span> : null}
                </span>
                <span className="mt-3.5 pt-2.5 w-full border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-visa transition">
                  View details <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        {documents.length > FIRST_VIEW ? (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            data-testid="country-docs-toggle"
            className="text-sm font-bold text-visa hover:text-visa-hover underline underline-offset-4 decoration-visa/40 cursor-pointer"
          >
            {showAll ? "Show fewer documents" : `Show all ${documents.length} documents`}
          </button>
        ) : null}

        {note ? (
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-visa shrink-0" aria-hidden="true" />
            <p>{note}</p>
          </div>
        ) : null}
      </div>

      <DocumentDialog doc={openDoc} onClose={() => setOpenDoc(null)} />
    </Section>
  );
}

export function DocumentDialog({ doc, onClose }) {
  return (
    <Dialog open={Boolean(doc)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="p-6">
        <DialogTitle className="font-sans text-lg font-bold text-slate-900 pr-8">{doc?.name}</DialogTitle>
        <DialogDescription className="text-sm text-slate-600 leading-relaxed mt-2">
          {doc?.description || "Upload a clear, complete copy."}
        </DialogDescription>
        <dl className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm space-y-2">
          <Spec label="Needed" value={doc?.required ? "Required" : "Optional"} />
          <Spec label="For" value={doc?.applies_to_label} />
          <Spec label="File types" value={(doc?.formats || []).join(", ").toUpperCase()} />
          <Spec label="Maximum size" value={doc?.max_size_mb ? `${doc.max_size_mb} MB` : ""} />
        </dl>
        {doc?.sample_file_url ? (
          <a href={resolveFileUrl(doc.sample_file_url)} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-sm font-bold text-visa underline">
            View a sample
          </a>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function Spec({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold text-slate-900 text-right">{value}</dd>
    </div>
  );
}
