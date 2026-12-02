'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkGovernmentPartners() {
  const { governmentPartners } = UK_DATA;

  return (
    <section id="uk-government-partners" className="space-y-4 scroll-mt-24">
      <div className="flex items-center gap-2 mb-1">
        <ShieldCheck className="w-4 h-4 text-[#585CE5]" />
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Trusted Global Visa Infrastructure
        </span>
      </div>

      <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80">
        <div className="text-xs text-slate-500 mb-4 font-medium">
          Official partnerships and verified compliance protocols across international consulates:
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {governmentPartners.map((gov) => (
            <div
              key={gov.name}
              className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col items-center text-center hover:border-slate-300 transition"
            >
              {/* Flag Badge Graphic */}
              <div
                className="w-10 h-7 rounded-md border border-slate-200 mb-2 flex items-center justify-center font-bold text-[10px] text-white shadow-2xs overflow-hidden relative"
                style={{ backgroundColor: gov.flagBg }}
              >
                {gov.code}
              </div>
              <span className="text-xs font-bold text-slate-900 leading-tight">
                {gov.name}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">Partner</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
