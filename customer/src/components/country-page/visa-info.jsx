"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, ChevronDown, Clock, DoorClosed, Smartphone } from "lucide-react";
import { cn, formatValidity, formatVisaType, guaranteedByDateTime } from "@/lib/utils";
import { entryTypeLabel } from "@/lib/visa-variants";
import { IconTile, Section } from "./primitives";

export default function VisaInfo({ product, selected, docName, deliveryText, categoryLabel, stats, timeline }) {
  const [open, setOpen] = useState(false);
  const country = product.country_name;
  const stay = selected?.max_stay_days ?? product.max_stay_days;
  const entry = selected?.entry_type ?? product.entry_type;
  const specs = [
    { label: "Type", value: formatVisaType(product), icon: Smartphone, tone: "bg-blue-100/80 text-blue-600" },
    stay ? { label: "Length of stay", value: `${stay} days`, icon: Calendar, tone: "bg-purple-100/80 text-purple-600" } : null,
    // An arrival card belongs to one trip; it has no period in which it can be used
    product.apply_flow === "arrival_card"
      ? { label: "Needed for", value: "Every trip", icon: Clock, tone: "bg-amber-100/80 text-amber-600" }
      : { label: "Validity", value: formatValidity(selected?.validity_days ?? product.validity_days), icon: Clock, tone: "bg-amber-100/80 text-amber-600" },
    entry ? { label: "Entry", value: entryTypeLabel(entry), icon: DoorClosed, tone: "bg-emerald-100/80 text-emerald-600" } : null,
  ].filter(Boolean);
  const hasTimeline = timeline.length > 0;

  return (
    <Section
      id="visa-info"
      title={`${country} ${docName} information`}
      aside={categoryLabel ? (
        <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 whitespace-nowrap">{categoryLabel}</span>
      ) : null}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {specs.map((s) => (
          <div key={s.label} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start gap-3">
            <IconTile icon={s.icon} className={s.tone} />
            <div>
              <div className="text-xs text-slate-500 font-medium">{s.label}</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden">
        <button
          type="button"
          disabled={!hasTimeline}
          aria-expanded={hasTimeline ? open : undefined}
          onClick={() => setOpen((v) => !v)}
          data-testid="country-timeline-toggle"
          className={cn("w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left", hasTimeline && "cursor-pointer hover:bg-slate-50 transition")}
        >
          <span className="flex items-center gap-3">
            <IconTile icon={CheckCircle2} className="bg-emerald-50 border border-emerald-200 text-emerald-600" />
            <span>
              <span className="block text-xs text-slate-500 font-medium">If you apply today</span>
              <span className="block text-sm sm:text-base font-bold text-slate-900">
                {deliveryText || (
                  <>
                    Estimated {docName} by{" "}
                    <span className="text-visa" suppressHydrationWarning>
                      {guaranteedByDateTime(selected?.processing_time_days ?? product.processing_time_days)}
                    </span>
                  </>
                )}
              </span>
            </span>
          </span>
          {hasTimeline ? (
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="hidden sm:inline">{open ? "Hide timeline" : "View timeline"}</span>
              <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", open && "rotate-180")} aria-hidden="true" />
            </span>
          ) : null}
        </button>
        {hasTimeline && open ? (
          <ol className="border-t border-slate-100 p-5 bg-slate-50/70 space-y-4" data-testid="country-timeline">
            {timeline.map((t, i) => (
              <li key={`${t.title}-${i}`} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-visa text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                <span className="text-sm">
                  <span className="font-bold text-slate-900">{t.title}</span>
                  {t.description ? <span className="block text-slate-500 mt-0.5">{t.description}</span> : null}
                </span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      <Stats stats={stats} />
    </Section>
  );
}

export function Stats({ stats }) {
  if (!stats.length) return null;
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3" data-testid="country-stats">
      {stats.map((s, i) => (
        <div key={`${s.label}-${i}`} className="rounded-2xl border border-slate-200/90 bg-white p-4 flex flex-col-reverse">
          <dt className="text-xs text-slate-500 mt-1">{s.label}</dt>
          <dd className="text-2xl font-black text-slate-900 tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
