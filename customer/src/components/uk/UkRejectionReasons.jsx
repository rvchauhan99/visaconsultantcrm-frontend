'use client';

import React, { useState } from 'react';
import {
  FileX,
  CreditCard,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';

const REJECTION_FACTORS = [
  {
    id: 1,
    title: 'Expired or Short-Validity Passport',
    desc: 'Applying with a passport that has expired, is damaged, or has less than 6 months remaining validity from your intended departure date.',
    icon: FileX,
    stat: '18% of early refusals',
    mitigation: 'amaravisa biometric passport validation checks expiry, page count, and physical damage before embassy file dispatch.',
  },
  {
    id: 2,
    title: 'Insufficient or Unverified Funds',
    desc: 'Failing to demonstrate enough financial resources to support your UK trip, or presenting recent unexplained lump-sum deposits that trigger scrutiny under Appendix V.',
    icon: CreditCard,
    stat: '34% of consular refusals',
    mitigation: 'Our financial officers audit 6-month bank statements to ensure consistent cash flows and provide legitimate source-of-wealth declarations.',
  },
  {
    id: 3,
    title: 'Discrepancies in Previous Travel Disclosures',
    desc: 'Omitting past visa refusals (USA, Canada, Schengen, or previous UK visits) or inconsistent employment details matching global immigration shared databases.',
    icon: Scale,
    stat: '27% of UKVI 10-year bans',
    mitigation: 'Full forensic disclosure review ensuring 100% truthful, compliant cross-referencing against UKVI historical refusal records.',
  },
  {
    id: 4,
    title: 'Weak Home Ties & Vague Purpose of Visit',
    desc: 'Failure to convince the consular officer that you will leave the UK before visa expiry (e.g., lack of permanent job sanction, property, or clear day-to-day itinerary).',
    icon: AlertTriangle,
    stat: '21% of applicant traps',
    mitigation: 'We draft verified employer leave sanctions, cover letters, and certified day-wise travel itineraries aligned with UKVI requirements.',
  },
];

export function UkRejectionReasons() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="uk-rejection-reasons" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <ShieldAlert className="w-3.5 h-3.5" />
            Consular Risk Prevention
          </span>
          <span className="text-xs text-slate-400 font-medium">UKVI Appendix V</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          United Kingdom Visa Rejection Reasons
        </h2>

        {/* Purple Accent Underline */}
        <div className="w-12 h-1 bg-[#585CE5] rounded-full" />

        <p className="text-xs sm:text-sm text-slate-500 pt-1">
          Factors that can get your UK visa rejected & how amaravisa pre-screens every application to ensure 96.3% approval.
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-5 sm:p-7 space-y-4">
        <div className="divide-y divide-slate-100">
          {REJECTION_FACTORS.map((factor) => {
            const Icon = factor.icon;
            const isExpanded = expandedId === factor.id;

            return (
              <div
                key={factor.id}
                className="py-4 first:pt-0 last:pb-0 transition-colors"
              >
                <div
                  onClick={() => toggleExpand(factor.id)}
                  className="group flex items-start gap-4 cursor-pointer"
                >
                  {/* Clean Circular Outline Icon */}
                  <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center text-slate-700 group-hover:bg-[#585CE5]/10 group-hover:text-[#585CE5] group-hover:border-[#585CE5]/20 transition-all duration-200 shrink-0">
                    <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#585CE5] transition-colors">
                        {factor.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline-block text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                          {factor.stat}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#585CE5]' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {factor.desc}
                    </p>

                    {/* Expandable amaravisa Protection Drawer */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-out ${
                        isExpanded ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50/80 to-white border border-emerald-200/80 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-emerald-950 leading-relaxed">
                          <strong className="text-emerald-900 font-bold">
                            How amaravisa Protects You:
                          </strong>{' '}
                          {factor.mitigation}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Reassurance */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Zero Risk Guarantee:</strong> 100% government fee refund if rejected with our approved checklist.
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#585CE5] bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 shrink-0">
            96.3% First-Time Approval Rate
          </span>
        </div>
      </div>
    </section>
  );
}
