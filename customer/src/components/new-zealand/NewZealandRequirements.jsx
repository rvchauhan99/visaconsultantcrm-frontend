'use client';

import React, { useState } from 'react';
import { Camera, FileText, Landmark, CreditCard, X, CheckCircle, Info } from 'lucide-react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';

const REQUIREMENT_DETAILS = {
  photo: {
    title: 'Passport Photograph Specifications',
    specs: [
      'Dimensions: 35mm wide by 45mm high (recent color photograph taken within last 6 months).',
      'Plain, light-colored or white background with no patterns, shadows, or filters.',
      'Neutral facial expression, eyes open and clearly visible, mouth closed.',
      'Head coverings permitted only for certified religious or medical reasons.',
      'amaravisa automated photo tool will automatically resize and crop to exact NZ standards.',
    ],
  },
  passport: {
    title: 'Passport Scan Requirements',
    specs: [
      'Valid Indian passport with minimum 6 months validity beyond your intended return date.',
      'At least 2 clean consecutive blank pages available.',
      'Clear color scans of the front bio-page (with photograph & signature) and back address page.',
      'All 4 corners of the passport booklet must be clearly visible with zero glare.',
    ],
  },
  'bank-statement': {
    title: 'Bank Statement & Proof of Funds',
    specs: [
      'Last 6 months original bank account statements stamped and signed by your bank branch.',
      'Minimum closing balance of at least NZD $1,000 (~₹52,000) per person per month of intended stay (or NZD $400/month if accommodation is prepaid).',
      'Regular salary credits or business revenue deposits visible.',
      'Fixed deposit certificates, mutual fund holding statements, and provident funds accepted as supplemental evidence.',
    ],
  },
  itr: {
    title: 'Income Tax Return (ITR) / Form 16',
    specs: [
      'ITR-V (Acknowledgement) for the last 2 consecutive financial assessment years.',
      'Form 16 / Certificate of Tax Deducted at Source from your employer if employed.',
      'GST returns or audited profit & loss statement if self-employed or business proprietor.',
      'Demonstrates stable socio-economic ties to India ensuring genuine temporary visitor intent.',
    ],
  },
};

export function NewZealandRequirements() {
  const [activeReqModal, setActiveReqModal] = useState(null);
  const { requirementsPills } = NEW_ZEALAND_DATA;

  const renderIcon = (id) => {
    switch (id) {
      case 'photo':
        return <Camera className="w-4 h-4 text-slate-700" />;
      case 'passport':
        return (
          <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="12" cy="10" r="3" />
            <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
          </svg>
        );
      case 'bank-statement':
        return <Landmark className="w-4 h-4 text-slate-700" />;
      case 'itr':
        return <FileText className="w-4 h-4 text-slate-700" />;
      default:
        return <FileText className="w-4 h-4 text-slate-700" />;
    }
  };

  return (
    <section id="nz-requirements-section" className="space-y-4">
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          New Zealand Visa Requirements
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Requirement Pills */}
      <div className="flex flex-wrap items-center gap-3">
        {requirementsPills.map((pill) => (
          <button
            key={pill.id}
            onClick={() => setActiveReqModal(pill.id)}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200/90 text-slate-900 font-semibold text-sm transition-all shadow-2xs hover:scale-102 active:scale-98 cursor-pointer"
          >
            {renderIcon(pill.id)}
            <span>{pill.label}</span>
          </button>
        ))}
      </div>

      {/* Detail Modal */}
      {activeReqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveReqModal(null)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {REQUIREMENT_DETAILS[activeReqModal]?.title}
              </h3>
            </div>

            <div className="space-y-3 my-4">
              {REQUIREMENT_DETAILS[activeReqModal]?.specs.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveReqModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
