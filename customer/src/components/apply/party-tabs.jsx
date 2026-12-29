"use client";

import { cn } from "@/lib/utils";
import { memberDisplayName } from "@/lib/applyParty";

export default function PartyTravelerTabs({ party, activeIndex, onSelectTraveler, testIdPrefix = "party-tab", sticky = false }) {
  if (!party || party.length <= 1) return null;
  return (
    <div
      role="tablist"
      aria-label="Travelers in this application"
      className={cn(
        "flex gap-2 overflow-x-auto mb-4 pb-1",
        sticky && "sticky top-16 z-10 -mx-1 px-1 py-2 bg-[var(--glass)]/95 backdrop-blur-sm"
      )}
      data-testid={`${testIdPrefix}-list`}
    >
      {party.map((m, i) => {
        const selected = i === activeIndex;
        const label = memberDisplayName(m, i);
        return (
          <button
            key={m.id || i}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-label={`Select traveler ${label}`}
            tabIndex={0}
            onClick={() => onSelectTraveler(i)}
            data-testid={`${testIdPrefix}-${i}`}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors",
              selected
                ? "bg-navy text-white border-navy"
                : "bg-white/70 text-ink-muted border-border hover:border-navy/40 hover:text-navy"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
