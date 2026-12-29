"use client";

import { useEffect, useRef } from "react";
import { Check, ChevronDown, Trash2 } from "lucide-react";
import { travelerLabel } from "@/lib/applyParty";
import { cn } from "@/lib/utils";

/** `first`: where the page starts when this step opens. */
export function StepHeading({ first, children }) {
  return (
    <h2 tabIndex={first ? -1 : undefined} data-apply-step-heading={first ? "" : undefined} className="text-lg font-semibold text-ink mb-3 outline-none">
      {children}
    </h2>
  );
}

/** One traveler of a form where everybody has a card and one is open. The children are the open card. */
export default function PartyCard({ member, index, open, ready, onOpen, onRemove, children }) {
  const ref = useRef(null);
  const wasOpen = useRef(open);
  const label = travelerLabel(member, index);

  // The card above closes at the same moment, so bring this one back into view
  useEffect(() => {
    if (open && !wasOpen.current) ref.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    wasOpen.current = open;
  }, [open]);

  return (
    <section
      ref={ref}
      className={cn("scroll-mt-24 rounded-3xl border bg-white transition-colors", open ? "border-navy/40 shadow-sm" : "border-border")}
      data-testid={`party-card-${index}`}
    >
      <div className="flex items-center gap-2 px-4 sm:px-6 py-4">
        <button
          type="button"
          onClick={open ? undefined : onOpen}
          aria-expanded={open}
          className={cn("flex-1 min-w-0 flex items-center gap-3 text-left", !open && "cursor-pointer")}
          data-testid={`party-select-${index}`}
        >
          <span
            className={cn("w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0", ready ? "bg-success border-success text-white" : "border-border text-ink-muted text-xs font-semibold")}
            aria-label={ready ? "Complete" : "Not complete yet"}
            role="img"
          >
            {ready ? <Check className="w-4 h-4" aria-hidden="true" /> : index + 1}
          </span>
          <span
            className="flex-1 truncate text-base font-semibold text-ink outline-none"
            tabIndex={open && index > 0 ? -1 : undefined}
            data-apply-step-heading={open && index > 0 ? "" : undefined}
          >
            {label}
          </span>
          {!open ? <ChevronDown className="w-5 h-5 text-ink-muted shrink-0" aria-hidden="true" /> : null}
        </button>
        {onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${label}`}
            data-testid={`party-remove-${index}`}
            className="p-2 rounded-full text-ink-muted hover:text-danger hover:bg-danger/10 transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {open ? children : null}
    </section>
  );
}
