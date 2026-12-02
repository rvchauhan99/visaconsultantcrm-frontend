'use client';

import React from 'react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';

export function NewZealandProcessSteps() {
  const { processSteps } = NEW_ZEALAND_DATA;

  return (
    <section className="space-y-6">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          How New Zealand Visa Process Works
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Vertical Step Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-[2px] before:bg-slate-200">
        {/* Step 1 */}
        <div className="relative">
          {/* Timeline node */}
          <div className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-[#585CE5] ring-4 ring-indigo-100" />
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-slate-300 transition">
            <span className="text-xs font-bold text-[#585CE5] uppercase tracking-wider">Step 1</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 mb-2">
              Apply on amaravisa
            </h3>
            <p className="text-sm text-slate-600">
              Submit your documents on amaravisa — only pay government fee.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative">
          <div className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-[#585CE5] ring-4 ring-indigo-100" />
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-slate-300 transition">
            <span className="text-xs font-bold text-[#585CE5] uppercase tracking-wider">Step 2</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 mb-2">
              Your Documents Are Verified
            </h3>
            <p className="text-sm text-slate-600">
              amaravisa verifies your documents and submits to Immigration
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="relative">
          <div className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-[#585CE5] ring-4 ring-indigo-100" />
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-slate-300 transition">
            <span className="text-xs font-bold text-[#585CE5] uppercase tracking-wider">Step 3</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 mb-2">
              Your Visa Gets Processed
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              We work with Immigration to ensure you get your Visa on time.
            </p>

            {/* Inner Real-Time Audit Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#585CE5]" />
                  <span className="text-slate-800 font-medium">
                    Application has been sent to the immigration supervisor
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-500 text-xs">8 Jan, 5:45 AM</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px] uppercase tracking-wider">
                    ON TIME
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#585CE5]" />
                  <span className="text-slate-800 font-medium">
                    Application has been sent to internal intelligence
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-500 text-xs">8 Jan, 5:45 AM</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px] uppercase tracking-wider">
                    ON TIME
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="relative">
          <div className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-[#585CE5] ring-4 ring-indigo-100" />
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-slate-300 transition">
            <span className="text-xs font-bold text-[#585CE5] uppercase tracking-wider">Step 4</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 mb-4">
              Get Your Visa on <span className="text-[#585CE5]">03 Nov, 12:50 PM</span>
            </h3>

            {/* Outcome Guarantee Pill Cards */}
            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden text-xs sm:text-sm">
              {/* Outcome 1: Approved on time */}
              <div className="flex items-center justify-between p-3.5 bg-white">
                <span className="text-slate-700 font-medium">
                  Your visa is approved on time
                </span>
                <span className="px-4 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-semibold text-xs border border-emerald-200/60 shrink-0">
                  Pay amaravisa Fee
                </span>
              </div>

              {/* Outcome 2: Approved after promised time */}
              <div className="flex items-center justify-between p-3.5 bg-white">
                <span className="text-slate-700 font-medium">
                  Your visa is approved even one second after the promised time
                </span>
                <span className="px-4 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-semibold text-xs border border-amber-200/60 shrink-0">
                  amaravisa Fee Waived
                </span>
              </div>

              {/* Outcome 3: Rejected */}
              <div className="flex items-center justify-between p-3.5 bg-white">
                <span className="text-slate-700 font-medium">
                  Your visa is rejected
                </span>
                <span className="px-4 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-semibold text-xs border border-rose-200/60 shrink-0">
                  Government Fee Refunded
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
