"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { INR, cn } from "@/lib/utils";
import { entryTypeLabel, variantUnitTotal } from "@/lib/visa-variants";
import { Section } from "./primitives";

const FIRST_VIEW = 2;
const inDays = (n) => (n === 1 ? "1 day" : `${n} days`);

/** Every plan on sale as a card, always the live ones. The same plan at another speed is a choice inside its card. */
export default function Plans({ product, groups, selected, onSelect, docName, readyText, label }) {
  const [showAll, setShowAll] = useState(false);
  const arrivalCard = product.apply_flow === "arrival_card";
  // The chosen plan can come from a link, so it is never behind "more options"
  const isChosen = (g) => g.options.some((o) => o.id === selected?.id);
  const visible = showAll ? groups : groups.filter((g, i) => i < FIRST_VIEW || isChosen(g));
  const more = groups.length - visible.length;

  return (
    <Section
      id="plans"
      title={docName === "visa" ? "All visa types offered" : `Your ${docName}`}
      aside={label ? <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-visa whitespace-nowrap">{label}</span> : null}
    >
      <ul className="space-y-3">
        {visible.map((group) => {
          const chosen = isChosen(group);
          // Slowest first: that is the standard price
          const speeds = [...group.options].sort((a, b) => b.processing_time_days - a.processing_time_days);
          const current = speeds.find((o) => o.id === selected?.id) || speeds.find((o) => o.is_default) || speeds[0];
          const facts = [
            // An arrival card belongs to one trip; it has no period in which it can be used
            !arrivalCard && group.validity_days ? ["Valid for", inDays(group.validity_days)] : null,
            group.max_stay_days ? ["Maximum stay of", inDays(group.max_stay_days)] : null,
            ["Entry", entryTypeLabel(group.entry_type)],
          ].filter(Boolean);
          return (
            <li
              key={group.key}
              data-testid={`plan-${group.key}`}
              className={cn("rounded-3xl border-2 bg-white p-4 sm:p-5 transition", chosen ? "border-indigo-300 shadow-sm" : "border-slate-200 hover:border-slate-300")}
            >
              <button type="button" aria-pressed={chosen} onClick={() => onSelect(current.id)} className="w-full flex items-start gap-3.5 text-left cursor-pointer">
                <span className={cn("w-6 h-6 rounded-full flex items-center justify-center shrink-0", chosen ? "bg-visa text-white" : "border-2 border-slate-300")}>
                  {chosen ? <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" /> : null}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="flex items-start justify-between gap-3 text-base font-semibold text-slate-900">
                    <span>{group.label}</span>
                    <span className="tabular-nums">{INR.format(variantUnitTotal(current))}</span>
                  </span>
                  <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                    {facts.map(([name, value]) => <span key={name}>{name} <strong className="font-semibold text-slate-900">{value}</strong></span>)}
                  </span>
                </span>
              </button>
              <div className="mt-3 pl-[38px] flex flex-wrap gap-2.5">
                {speeds.length > 1 ? speeds.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={o.id === selected?.id}
                    data-testid={`speed-${o.id}`}
                    onClick={() => onSelect(o.id)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2 text-left text-sm transition cursor-pointer",
                      o.id === selected?.id ? "border-indigo-400 bg-indigo-50" : "border-slate-200 hover:border-slate-300",
                    )}
                  >
                    <span className="block text-visa">In about <strong>{inDays(o.processing_time_days)}</strong></span>
                    <span className="block font-semibold text-slate-900 tabular-nums">{INR.format(variantUnitTotal(o))}</span>
                  </button>
                )) : (
                  <span className="rounded-xl bg-indigo-50 px-3.5 py-2 text-sm text-visa">
                    {readyText || <>Visa in about <strong>{inDays(current.processing_time_days)}</strong></>}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {more > 0 ? (
        <button type="button" onClick={() => setShowAll(true)} data-testid="plans-more" className="inline-flex items-center gap-1.5 text-sm font-semibold text-visa hover:text-visa-hover cursor-pointer">
          View {more} more option{more === 1 ? "" : "s"} <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </button>
      ) : null}
    </Section>
  );
}
