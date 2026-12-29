"use client";

import { useState } from "react";
import { BookUser, ChevronRight, CircleUserRound, FileText, Hotel, Phone, Plane } from "lucide-react";
import { cn } from "@/lib/utils";
import { DocumentDialog } from "./documents-section";
import { IconTile, Section } from "./primitives";

const REQUIREMENT_ICONS = { passport: BookUser, photo: CircleUserRound, flight: Plane, hotel: Hotel, contact: Phone, document: FileText };

/** What happens after applying, and the few documents it takes. Many documents have their own section. */
export default function Process({ timeline, documents, note }) {
  const [openDoc, setOpenDoc] = useState(null);
  const title = documents.length ? (timeline.length ? "Process and documents" : "Required documents") : "What’s the process?";
  // Stages with an explanation need room; names alone read best as one line
  const explained = timeline.some((t) => t.description);

  return (
    <Section id="process" title={title} intro={note}>
      {timeline.length && explained ? (
        <ol className={cn("grid gap-3 sm:grid-cols-2", timeline.length % 3 === 0 && "xl:grid-cols-3")} data-testid="country-timeline">
          {timeline.map((t, i) => (
            <li key={`${t.title}-${i}`} className="rounded-3xl border border-slate-200 bg-white p-5">
              <span className="w-9 h-9 rounded-full bg-indigo-50 text-visa text-sm font-bold flex items-center justify-center">{i + 1}</span>
              <h3 className={cn("text-base font-semibold mt-3", i === timeline.length - 1 ? "text-visa" : "text-slate-900")}>{t.title}</h3>
              {t.description ? <p className="text-sm text-slate-500 leading-relaxed mt-1">{t.description}</p> : null}
            </li>
          ))}
        </ol>
      ) : null}
      {timeline.length && !explained ? (
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium text-slate-900" data-testid="country-timeline">
          {timeline.map((t, i) => (
            <li key={`${t.title}-${i}`} className="flex items-center gap-2">
              <span className={cn(i === timeline.length - 1 && "text-emerald-700 font-semibold")}>{t.title}</span>
              {i < timeline.length - 1 ? <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" /> : null}
            </li>
          ))}
        </ol>
      ) : null}

      {documents.length ? (
        <ul className={cn("grid gap-4", documents.length > 1 && "sm:grid-cols-2")}>
          {documents.map((doc) => (
            <li key={doc.doc_key}>
              <button
                type="button"
                onClick={() => setOpenDoc(doc)}
                data-testid={`country-doc-${doc.doc_key}`}
                className="w-full h-full rounded-3xl border border-slate-200 bg-white p-4 flex items-center gap-4 text-left hover:border-visa/60 hover:shadow-md transition cursor-pointer"
              >
                <DocumentPicture docKey={doc.doc_key} />
                <span className="min-w-0">
                  <span className="block text-base font-semibold text-slate-900">{doc.name}{doc.required ? "" : " (optional)"}</span>
                  {doc.description ? <span className="block text-sm text-slate-500 leading-snug mt-1 line-clamp-3">{doc.description}</span> : null}
                  <span className="block text-xs font-semibold text-visa mt-1.5">View details</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <DocumentDialog doc={openDoc} onClose={() => setOpenDoc(null)} />
    </Section>
  );
}

export function DocumentPicture({ docKey }) {
  if (/passport/.test(docKey)) {
    return (
      <span className="w-[72px] h-[92px] rounded-lg bg-[#141b3d] text-amber-300 flex flex-col items-center justify-center gap-1.5 shrink-0" aria-hidden="true">
        <span className="text-[7px] font-bold tracking-[0.2em]">PASSPORT</span>
        <BookUser className="w-7 h-7" strokeWidth={1.5} />
        <span className="w-8 h-px bg-amber-300/60" />
      </span>
    );
  }
  if (/photo/.test(docKey)) {
    return (
      <span className="w-[72px] h-[92px] rounded-lg bg-slate-200 text-slate-500 flex items-end justify-center overflow-hidden shrink-0" aria-hidden="true">
        <svg viewBox="0 0 72 92" className="w-full h-full" fill="currentColor"><circle cx="36" cy="38" r="15" /><path d="M8 92c0-20 13-30 28-30s28 10 28 30z" /></svg>
      </span>
    );
  }
  return (
    <span className="w-[72px] h-[92px] rounded-lg bg-indigo-50 text-visa flex items-center justify-center shrink-0" aria-hidden="true">
      <FileText className="w-8 h-8" strokeWidth={1.5} />
    </span>
  );
}

/** Things to have ready that are not uploaded, like a flight number. */
export function Requirements({ title, items }) {
  return (
    <Section id="requirements" title={title}>
      <ul className={cn("grid gap-4", items.length > 1 && "sm:grid-cols-2", items.length % 3 === 0 && "xl:grid-cols-3")}>
        {items.map((r, i) => (
          <li key={`${r.title}-${i}`} className="rounded-3xl bg-slate-100/80 p-5">
            <IconTile icon={REQUIREMENT_ICONS[r.icon] || FileText} className="bg-indigo-100 text-visa" />
            <h3 className="text-base font-semibold text-slate-900 mt-4">{r.title}</h3>
            {r.description ? <p className="text-sm text-slate-600 leading-relaxed mt-1">{r.description}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
