'use client';

import React, { useState } from 'react';
import { AlertCircle, FileX, WalletCards, ShieldAlert, Ban, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export function CanadaRejectionReasons() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const reasons = [
    {
      icon: FileX,
      title: 'Expired Passport',
      subtitle: 'Applying with a passport that has expired or expires within 6 months',
      prevention: 'amaravisa\'s automated OCR inspects your passport expiry date immediately upon upload. If your validity is under 6 months, we alert you before fees are paid to IRCC.',
    },
    {
      icon: WalletCards,
      title: 'Insufficient Funds',
      subtitle: 'Failing to demonstrate enough financial resources to support your stay.',
      prevention: 'Our financial officers review your 6-month bank statements to ensure your liquid balance meets IRCC’s per-diem thresholds and help compile family sponsorship affidavits if needed.',
    },
    {
      icon: Ban,
      title: 'Criminal Record',
      subtitle: 'Having a criminal history that disqualifies you from obtaining a visa.',
      prevention: 'We guide you on Canadian Rehabilitation and Police Clearance Certificate (PCC) documentation required to resolve prior infractions.',
    },
    {
      icon: AlertCircle,
      title: 'Previous Visa Violations',
      subtitle: 'Having overstayed or violated the terms of a previous visa.',
      prevention: 'We conduct a comprehensive background review to present mitigating factors and demonstrate strong ties to your home country (employment, family, assets).',
    },
  ];

  const toggleExpand = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Canada Visa Rejection Reasons
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        <p className="text-xs sm:text-sm text-slate-500 mt-2">
          Factors that can get your visa rejected
        </p>
      </div>

      {/* Main Container Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm divide-y divide-slate-100">
        {reasons.map((item, idx) => {
          const Icon = item.icon;
          const isExpanded = expandedIndex === idx;

          return (
            <div key={idx} className="py-5 first:pt-0 last:pb-0">
              <div 
                onClick={() => toggleExpand(idx)}
                className="flex items-start justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 group-hover:bg-rose-50 group-hover:text-rose-600 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#585CE5] transition">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="p-1 rounded-full text-slate-400 group-hover:text-slate-600 transition"
                  aria-label="Expand prevention advice"
                >
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Expandable Prevention Box */}
              {isExpanded && (
                <div className="mt-3 ml-14 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/70 text-xs text-slate-700 space-y-1.5 animate-in slide-in-from-top-1 duration-200">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>How amaravisa Prevents This:</span>
                  </div>
                  <p className="leading-relaxed pl-5">
                    {item.prevention}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
