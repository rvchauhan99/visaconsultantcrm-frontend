'use client';

import React, { useState } from 'react';
import { ChevronDown, ShieldAlert, AlertTriangle, Wallet, BookX, CheckCircle } from 'lucide-react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';

const REASON_MITIGATIONS = {
  'expired-passport': {
    title: 'How amaravisa Prevents This',
    solution: 'Our automated OCR scanner reads your passport expiry date immediately on upload. If your passport expires within 6 months of your planned return date, you will be alerted prior to payment.',
  },
  'insufficient-funds': {
    title: 'How amaravisa Prevents This',
    solution: 'Our documentation team reviews your 6 months bank statement closing balance and salary credits. If funds are below NZD $1,000/month, we advise on adding verified liquid deposits or sponsor affidavits.',
  },
  'criminal-record': {
    title: 'How amaravisa Prevents This',
    solution: 'We guide you on character clearance protocols and statutory police declarations required under INZ sections to prevent immediate automated denial.',
  },
  'previous-violations': {
    title: 'How amaravisa Prevents This',
    solution: 'If you have past visa refusals for Australia, UK, or Canada, our visa specialists prepare a structured letter of explanation detailing your revised circumstances and clean travel compliance.',
  },
};

export function NewZealandRejectionReasons() {
  const [expandedReason, setExpandedReason] = useState(null);
  const { rejectionReasons } = NEW_ZEALAND_DATA;

  const getIcon = (id) => {
    switch (id) {
      case 'expired-passport':
        return <BookX className="w-5 h-5 text-slate-700" />;
      case 'insufficient-funds':
        return <Wallet className="w-5 h-5 text-slate-700" />;
      case 'criminal-record':
        return <ShieldAlert className="w-5 h-5 text-slate-700" />;
      case 'previous-violations':
        return <AlertTriangle className="w-5 h-5 text-slate-700" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-slate-700" />;
    }
  };

  return (
    <section className="space-y-4">
      <div className="mb-2">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          New Zealand Visa Rejection Reasons
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      <p className="text-sm text-slate-600 mb-6 font-medium">
        Factors that can get your visa rejected
      </p>

      {/* 4 Warning Items */}
      <div className="rounded-3xl border border-slate-200/90 bg-white divide-y divide-slate-100 shadow-xs overflow-hidden">
        {rejectionReasons.map((reason) => {
          const isExpanded = expandedReason === reason.id;
          return (
            <div key={reason.id} className="p-6 transition hover:bg-slate-50/50">
              <div
                onClick={() => setExpandedReason(isExpanded ? null : reason.id)}
                className="flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                    {getIcon(reason.id)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>

                <button
                  className="p-1 text-slate-400 hover:text-slate-700 transition shrink-0"
                  aria-label="Toggle details"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expandable amaravisa Mitigation Advice */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 pl-14 animate-in fade-in duration-200">
                  <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-4 text-xs sm:text-sm text-slate-700 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-[#585CE5]">
                      <CheckCircle className="w-4 h-4" />
                      <span>{REASON_MITIGATIONS[reason.id]?.title}</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {REASON_MITIGATIONS[reason.id]?.solution}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
