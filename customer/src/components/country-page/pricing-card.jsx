"use client";

import Link from "next/link";
import { Check, ChevronDown, Landmark, MessageSquare, Minus, Percent, Phone, Plus, Shield, ShieldCheck, User, Zap } from "lucide-react";
import { SUPPORT, INR, cn, formatInDate, guaranteedByDate } from "@/lib/utils";
import { APPLY_MAX_TRAVELERS } from "@/lib/applyParty";
import { variantUnitTotal } from "@/lib/visa-variants";

export default function PricingCard({
  content,
  countryCode,
  groups,
  selected,
  onSelect,
  travelers,
  onTravelers,
  fees,
  onApply,
  applyLabel,
  docName,
}) {
  const group = groups.find((g) => g.options.some((o) => o.id === selected?.id)) || groups[0];
  // Same plan, different speeds: slowest (standard) first, like the design
  const speeds = [...(group?.options || [])].sort((a, b) => b.processing_time_days - a.processing_time_days);

  return (
    <aside className="w-full space-y-3.5" data-testid="country-pricing">
      {content.guarantee_title || content.guarantee_text ? (
        <div className="rounded-2xl bg-gradient-to-r from-slate-50 via-indigo-50/50 to-slate-50 border border-slate-200/90 p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-950 text-indigo-300 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 fill-current" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            {content.guarantee_title ? <div className="text-xs font-black text-slate-900">{content.guarantee_title}</div> : null}
            {content.guarantee_text ? <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{content.guarantee_text}</p> : null}
          </div>
        </div>
      ) : null}

      <div className="rounded-[26px] bg-[#EEF2FA] border border-[#D7E0F7] p-2.5 sm:p-3 shadow-md shadow-indigo-950/5">
        {speeds.length > 1 ? (
          <div className="flex items-stretch gap-1.5 mb-2.5 p-1 rounded-xl bg-[#E2E8F7] border border-[#CBD8F5]/80 overflow-x-auto [scrollbar-width:none]" role="group" aria-label="Delivery speed">
            {speeds.map((option, i) => {
              const active = option.id === selected?.id;
              const Icon = i === 0 ? ShieldCheck : Zap;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`speed-${option.id}`}
                  onClick={() => onSelect(option.id)}
                  className={cn(
                    "flex-1 min-w-fit h-10 rounded-lg px-2.5 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap",
                    active ? "bg-white text-indigo-900 shadow-sm" : "text-slate-600 hover:text-slate-900 hover:bg-white/40",
                  )}
                >
                  <Icon className={cn("w-3.5 h-3.5 shrink-0", i === 0 ? "text-visa" : "text-amber-500")} aria-hidden="true" />
                  <span suppressHydrationWarning>
                    {active ? `${docName === "visa" ? "Visa" : docName} by ` : ""}{formatInDate(guaranteedByDate(option.processing_time_days))}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 space-y-4">
          <div>
            <label htmlFor="country-plan" className="text-[11px] font-semibold text-slate-500 block mb-1">Validity</label>
            {groups.length > 1 ? (
              <div className="relative">
                <select
                  id="country-plan"
                  data-testid="country-plan"
                  value={group?.key || ""}
                  onChange={(e) => {
                    const next = groups.find((g) => g.key === e.target.value);
                    const pick = next?.options.find((o) => o.is_default) || next?.options[next.options.length - 1];
                    if (pick) onSelect(pick.id);
                  }}
                  className="w-full appearance-none bg-transparent pr-7 py-1 text-sm font-bold text-slate-900 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-visa rounded"
                >
                  {groups.map((g) => (
                    <option key={g.key} value={g.key}>
                      {g.label} ({g.options.length > 1 ? "from " : ""}{INR.format(Math.min(...g.options.map(variantUnitTotal)))})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              </div>
            ) : (
              <div className="text-sm font-bold text-slate-900 py-1">{group?.label || selected?.label}</div>
            )}
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <User className="w-4 h-4 text-slate-400" aria-hidden="true" /> Travellers
            </span>
            <TravellerCount value={travelers} onChange={onTravelers} />
          </div>

          <div className="h-px bg-slate-100" />

          <div className="space-y-2.5 text-sm">
            <FeeRow icon={Landmark} label="Government fees" amount={fees.govtFee} />
            <FeeRow icon={Check} label="amaravisa fees" amount={fees.serviceFee} />
            <FeeRow icon={Percent} label={`GST on service (${fees.gstPercent}%)`} amount={fees.serviceGst} />
          </div>

          <div className="h-px bg-slate-100" />

          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Total amount</span>
            <span className="text-xl font-black text-slate-900 tabular-nums" data-testid="detail-total-fee">{INR.format(fees.total)}</span>
          </div>

          <button
            type="button"
            onClick={onApply}
            data-testid="apply-now"
            className="w-full h-12 rounded-xl bg-visa hover:bg-visa-hover active:scale-[0.98] text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition cursor-pointer"
          >
            {applyLabel}
          </button>

          <FeeHistoryLink countryCode={countryCode} />
        </div>
      </div>

      <SupportRow />
    </aside>
  );
}

export function FeeHistoryLink({ countryCode }) {
  if (!countryCode) return null;
  return (
    <p className="text-xs text-center">
      <Link
        href={`/transparency/price-change-log?search=${encodeURIComponent(countryCode)}`}
        className="text-slate-500 hover:text-visa underline-offset-2 hover:underline"
        data-testid="visa-fee-history-link"
      >
        Fee change history
      </Link>
    </p>
  );
}

export function TravellerCount({ value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <StepButton label="Remove a traveller" icon={Minus} disabled={value <= 1} onClick={() => onChange(value - 1)} />
      <span className="w-5 text-center text-sm font-bold text-slate-900" data-testid="country-travelers" aria-live="polite">{value}</span>
      <StepButton label="Add a traveller" icon={Plus} disabled={value >= APPLY_MAX_TRAVELERS} onClick={() => onChange(value + 1)} />
    </div>
  );
}

export function SupportRow() {
  return (
    <div className="flex items-center justify-between gap-3 px-1">
      <div>
        <div className="text-xs font-bold text-slate-900">Have queries?</div>
        <p className="text-[11px] text-slate-500">Documents, process, price</p>
      </div>
      <div className="flex items-center gap-2">
        <a
          href={SUPPORT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-9 h-9 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center transition"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href={`tel:${SUPPORT.phone.replace(/[^+\d]/g, "")}`}
          className="px-3 py-2 rounded-full border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100 text-visa text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition"
        >
          <Phone className="w-3 h-3" aria-hidden="true" /> {SUPPORT.phone}
        </a>
      </div>
    </div>
  );
}

function StepButton({ label, icon: Icon, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="w-8 h-8 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition cursor-pointer"
      {...props}
    >
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
    </button>
  );
}

export function FeeRow({ icon: Icon, label, amount }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-slate-700 font-medium">
        <Icon className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" /> {label}
      </span>
      <span className="font-bold text-slate-900 tabular-nums">{INR.format(amount || 0)}</span>
    </div>
  );
}
