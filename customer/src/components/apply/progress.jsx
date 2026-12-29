"use client";

import { Check, ClipboardList, CreditCard, FileText, ListChecks, User, UserRoundPen } from "lucide-react";
import { INR, cn } from "@/lib/utils";

const ICONS = { traveler: User, profile: UserRoundPen, details: ClipboardList, documents: FileText, review: ListChecks, payment: CreditCard };

export function ProgressBar({ percent, label }) {
  return (
    <div className="mb-5" data-testid="apply-progress">
      <div className="flex justify-between text-xs font-semibold text-ink-muted mb-1.5">
        <span className="lg:hidden">{label}</span>
        <span className="ml-auto">{percent}% completed</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Application progress">
        <div className="h-full rounded-full bg-gradient-to-r from-visa to-pink-500 transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

/** Steps and price beside the form on wide screens. */
export function StepSidebar({ steps, step, onStep, breakdown, readyText, points = [] }) {
  return (
    <aside className="hidden lg:block sticky top-24 space-y-4">
      <ol className="rounded-3xl border border-border bg-white p-3 space-y-1" data-testid="apply-steps">
        {steps.map((s, i) => {
          const Icon = ICONS[s.key] || FileText;
          const done = i < step;
          return (
            <li key={s.key}>
              <button
                type="button"
                disabled={!done}
                onClick={() => onStep(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={done ? `Go back to ${s.label}` : s.label}
                data-testid={`apply-step-${s.key}`}
                className={cn(
                  "w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-left transition-colors",
                  i === step ? "bg-navy/5 text-navy font-semibold" : done ? "text-ink hover:bg-slate-50 cursor-pointer" : "text-ink-muted",
                )}
              >
                <span className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0", i === step ? "bg-navy text-white" : "bg-slate-100")}>
                  {done ? <Check className="w-4 h-4 text-success" aria-hidden="true" /> : <Icon className="w-4 h-4" aria-hidden="true" />}
                </span>
                {s.label}
              </button>
            </li>
          );
        })}
      </ol>
      <dl className="rounded-3xl border border-border bg-white p-4 text-sm space-y-2" data-testid="apply-fee-card">
        <Row label="Government fee" value={breakdown.govtFee} />
        <Row label="Service fee" value={breakdown.serviceFee} />
        <Row label={`GST (${breakdown.gstPercent}%)`} value={breakdown.serviceGst} />
        <div className="flex justify-between gap-2 border-t border-border pt-2 font-semibold text-ink">
          <dt>Total{breakdown.headcount > 1 ? ` for ${breakdown.headcount}` : ""}</dt>
          <dd className="tabular-nums">{INR.format(breakdown.total)}</dd>
        </div>
        <p className="text-xs text-ink-muted">{readyText}</p>
      </dl>
      {points.length ? (
        <ul className="rounded-3xl border border-border bg-white p-4 text-sm text-ink space-y-2.5" data-testid="apply-points">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" /> {p}
            </li>
          ))}
        </ul>
      ) : null}
    </aside>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-2 text-ink-muted">
      <dt>{label}</dt>
      <dd className="tabular-nums">{INR.format(value)}</dd>
    </div>
  );
}
