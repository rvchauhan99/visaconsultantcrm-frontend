"use client";

import { useState } from "react";
import { BookOpen, CheckCircle2, ChevronDown, ExternalLink, ShieldAlert, ShieldCheck, Star } from "lucide-react";
import { resolveFileUrl } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

export function RejectionReasons({ country, reasons }) {
  const [open, setOpen] = useState(null);
  return (
    <Section id="rejection-reasons" title={`Why ${country} visas get rejected`} intro="Common reasons, and what we check for you before filing.">
      <ul className={cn(cardClass, "px-5 sm:px-7 divide-y divide-slate-100")}>
        {reasons.map((r, i) => (
          <li key={`${r.title}-${i}`} className="py-5 flex items-start gap-4">
            <span className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/90 text-slate-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">{r.title}</h3>
              {r.description ? <p className="text-sm text-slate-600 mt-1 leading-relaxed">{r.description}</p> : null}
              {r.mitigation ? (
                <>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-visa cursor-pointer"
                  >
                    How we help <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", open === i && "rotate-180")} aria-hidden="true" />
                  </button>
                  {open === i ? (
                    <p className="mt-2 p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-start gap-2.5 text-sm text-emerald-950 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> {r.mitigation}
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Reviews({ country, docName, reviews }) {
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return (
    <Section
      id="reviews"
      title={`What travellers say about their ${country} ${docName}`}
      aside={
        <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900 whitespace-nowrap">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" /> {average.toFixed(1)}
          <span className="font-medium text-slate-500">({reviews.length})</span>
        </span>
      }
    >
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reviews.map((r, i) => (
          <li key={`${r.author}-${i}`} className={cn(cardClass, "p-5")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-slate-900">{r.author}</div>
                <div className="text-xs text-slate-500">{[r.traveler_type, r.date].filter(Boolean).join(" · ")}</div>
              </div>
              <span className="flex" role="img" aria-label={`${r.rating} out of 5`}>
                {Array.from({ length: r.rating }, (_, s) => <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
              </span>
            </div>
            {r.title ? <h3 className="text-sm font-bold text-slate-900 mt-3">{r.title}</h3> : null}
            <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{r.content}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Partners({ partners }) {
  return (
    <Section id="partners" title="Our partners">
      <ul className="flex flex-wrap gap-3">
        {partners.map((p, i) => (
          <li key={`${p.name}-${i}`} className="h-14 px-5 rounded-2xl border border-slate-200 bg-white flex items-center text-sm font-bold text-slate-700">
            {p.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={resolveFileUrl(p.image_url)} alt={p.name} loading="lazy" className="max-h-8 w-auto" />
            ) : p.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Sources({ sources, reviewedOn }) {
  return (
    <section id="sources" data-testid="country-sources" className="p-5 sm:p-6 rounded-3xl bg-slate-50 border border-slate-200/90 space-y-4">
      <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <ShieldCheck className="w-5 h-5 text-emerald-600" aria-hidden="true" /> Official sources
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {sources.map((s, i) => (
          <li key={`${s.url}-${i}`}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="h-full p-3 rounded-2xl bg-white border border-slate-200 hover:border-visa/50 transition flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
              <span className="flex items-center gap-2"><BookOpen className="w-3.5 h-3.5 text-visa shrink-0" aria-hidden="true" /> {s.title}</span>
              <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {reviewedOn ? <p className="text-xs text-slate-500">Last reviewed: {reviewedOn}</p> : null}
    </section>
  );
}
