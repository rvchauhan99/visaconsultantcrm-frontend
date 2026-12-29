"use client";

import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

const FIRST_VIEW = 8;

export default function AppointmentCenters({ centers }) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const q = query.trim().toLowerCase();
  const matches = q
    ? centers.filter((c) => `${c.name} ${c.state} ${c.address}`.toLowerCase().includes(q))
    : centers;
  const visible = q || showAll ? matches : matches.slice(0, FIRST_VIEW);

  return (
    <Section id="appointment-centers" title="Appointment centres in India" intro="Choose the centre closest to you when you apply.">
      <div className={cn(cardClass, "p-4 sm:p-6 space-y-4")}>
        {centers.length > FIRST_VIEW ? (
          <label className="relative block">
            <span className="sr-only">Search by city or state</span>
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city or state"
              data-testid="country-center-search"
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-visa focus:bg-white transition"
            />
          </label>
        ) : null}

        {visible.length ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visible.map((c, i) => (
              <li key={`${c.name}-${i}`} className="p-3.5 rounded-2xl border border-slate-200 flex items-start gap-3" data-testid="country-center">
                <span className="w-9 h-9 rounded-xl bg-indigo-50 text-visa flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-slate-900">{c.name}</span>
                  {c.state && c.state !== c.name ? <span className="block text-xs text-slate-500">{c.state}</span> : null}
                  {c.address ? <span className="block text-xs text-slate-500 mt-1 leading-relaxed">{c.address}</span> : null}
                  {c.note ? <span className="inline-block mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">{c.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-center text-sm text-slate-500">No centre found for &ldquo;{query}&rdquo;. Try a nearby city.</p>
        )}

        {!q && centers.length > FIRST_VIEW ? (
          <button type="button" onClick={() => setShowAll((v) => !v)} className="text-sm font-bold text-visa hover:text-visa-hover underline underline-offset-4 decoration-visa/40 cursor-pointer">
            {showAll ? "Show fewer centres" : `Show all ${centers.length} centres`}
          </button>
        ) : null}
      </div>
    </Section>
  );
}
