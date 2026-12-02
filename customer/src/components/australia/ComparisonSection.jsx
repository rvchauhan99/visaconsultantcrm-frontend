'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

export default function ComparisonSection() {
  const features = [
    "Real-time tracking of your visa",
    "Precise ETA, no guesswork",
    "Transparent pricing; no hidden fees",
    "100% digital process"
  ];

  return (
    <section className="max-w-[1000px] mx-auto my-10 sm:my-20 px-3.5 sm:px-6">
      <h2 
        className="text-center font-serif text-2xl sm:text-3xl lg:text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold text-[#111827] tracking-tight mb-6 sm:mb-9"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          letterSpacing: '-0.02em'
        }}
      >
        Visa application made simple and reliable
      </h2>

      {/* Comparison Container */}
      <div className="bg-[#f1f5f9] rounded-2xl sm:rounded-3xl p-2.5 sm:p-8 w-full max-w-[860px] mx-auto border border-slate-200/70 shadow-xs sm:shadow-sm">
        <div className="grid grid-cols-[1.5fr_1.1fr_0.9fr] sm:grid-cols-[1.4fr_1fr_1fr] w-full max-w-[820px] mx-auto items-center">
          {/* Header Row: Empty Cell */}
          <div className="p-2 sm:p-5" />
          
          {/* amaravisa Elevated Header */}
          <div className="bg-white rounded-t-xl sm:rounded-t-2xl py-3 px-1.5 sm:py-6 sm:px-5 text-center flex items-center justify-center gap-1 sm:gap-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.03)] border-t border-x border-slate-100">
            <span className="text-[13px] sm:text-[20px] font-extrabold text-slate-950 tracking-tight">
              amaravisa
            </span>
            <span className="text-xs sm:text-[18px]">✈️</span>
          </div>

          {/* Others Header */}
          <div className="text-center text-xs sm:text-base font-semibold text-slate-500 py-2 sm:py-4 px-1 sm:px-5">
            Others
          </div>

          {/* Feature Rows */}
          {features.map((feature, idx) => {
            const isLast = idx === features.length - 1;
            return (
              <React.Fragment key={idx}>
                {/* Feature Name */}
                <div 
                  className={`py-3 sm:py-5 pr-2 pl-1 sm:px-5 text-[12px] sm:text-[15.5px] font-medium text-slate-800 leading-snug flex items-center ${
                    idx > 0 ? 'border-t border-slate-200/80' : ''
                  }`}
                >
                  {feature}
                </div>

                {/* amaravisa Cell (Elevated White Column) */}
                <div 
                  className={`bg-white py-3 sm:py-5 px-1 sm:px-5 flex items-center justify-center border-x border-slate-100 ${
                    idx > 0 ? 'border-t border-slate-100' : ''
                  } ${
                    isLast ? 'rounded-b-xl sm:rounded-b-2xl border-b shadow-[0_12px_24px_rgba(0,0,0,0.06)]' : ''
                  }`}
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#16a34a] text-white flex items-center justify-center shadow-xs sm:shadow-[0_2px_6px_rgba(22,163,74,0.3)]">
                    <Check className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" strokeWidth={3} />
                  </div>
                </div>

                {/* Others Cell */}
                <div 
                  className={`py-3 sm:py-5 px-1 sm:px-5 flex items-center justify-center ${
                    idx > 0 ? 'border-t border-slate-200/80' : ''
                  }`}
                >
                  <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-[#fee2e2] text-[#ef4444] flex items-center justify-center">
                    <X className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
