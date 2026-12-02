'use client';

import React, { useState } from 'react';

export function NewZealandStatisticsChart() {
  const [activeTab, setActiveTab] = useState('PROCESSING_TIME');

  return (
    <section className="space-y-4">
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Statistics on New Zealand Visa
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      <div className="rounded-3xl border border-slate-200/90 bg-white shadow-xs overflow-hidden">
        {/* Tabs: VISA PROCESSING TIME | APPROVAL RATING */}
        <div className="flex border-b border-slate-100 px-6 pt-4 gap-6">
          <button
            onClick={() => setActiveTab('PROCESSING_TIME')}
            className={`pb-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition cursor-pointer relative ${
              activeTab === 'PROCESSING_TIME'
                ? 'text-[#585CE5]'
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <span>VISA PROCESSING TIME</span>
            {activeTab === 'PROCESSING_TIME' && (
              <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#585CE5] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('APPROVAL_RATING')}
            className={`pb-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition cursor-pointer relative ${
              activeTab === 'APPROVAL_RATING'
                ? 'text-[#585CE5]'
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <span>APPROVAL RATING</span>
            {activeTab === 'APPROVAL_RATING' && (
              <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#585CE5] rounded-full" />
            )}
          </button>
        </div>

        {/* Content Body */}
        {activeTab === 'PROCESSING_TIME' ? (
          <div className="p-6 sm:p-8 flex flex-col md:flex-row items-stretch gap-8">
            {/* Left Side: Summary Note */}
            <div className="w-full md:w-[35%] flex flex-col justify-between space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">What is this?</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  This shows the average time a visa decision took to be delivered on
                </p>
                <div className="text-sm font-bold text-slate-800 mt-2">
                  Tuesday, 3 November
                </div>
              </div>

              {/* Blue Duration Pill */}
              <div className="mt-4 p-3.5 rounded-2xl bg-[#585CE5]/10 border border-[#585CE5]/20 text-[#585CE5] font-black text-sm sm:text-base text-center">
                13 Days 2 Hrs 15 Mins
              </div>
            </div>

            {/* Right Side: Dashed Curve Chart */}
            <div className="w-full md:w-[65%] flex flex-col">
              <div className="relative h-56 w-full flex">
                {/* Y-Axis Grid Lines & Labels */}
                <div className="flex-1 relative flex flex-col justify-between border-b border-slate-200">
                  {/* Grid Lines */}
                  <div className="border-b border-dashed border-slate-200 w-full" />
                  <div className="border-b border-dashed border-slate-200 w-full" />
                  <div className="border-b border-dashed border-slate-200 w-full" />
                  <div className="border-b border-dashed border-slate-200 w-full" />
                  <div className="w-full" />

                  {/* SVG Dashed Curved Path */}
                  <svg
                    className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
                    viewBox="0 0 500 200"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 10,65 C 50,75 80,40 120,38 C 160,36 190,75 230,70 C 270,30 300,25 350,25 C 400,25 430,70 490,60"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2.5"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Y-Axis Legend Labels */}
                <div className="w-12 shrink-0 flex flex-col justify-between items-end pl-2 text-[11px] text-slate-400 font-medium">
                  <span>340 hr</span>
                  <span>255 hr</span>
                  <span>170 hr</span>
                  <span>85 hr</span>
                  <span>0 hr</span>
                </div>
              </div>

              {/* X-Axis Days */}
              <div className="flex justify-between pr-12 pt-3 text-xs text-slate-500 font-semibold">
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
              </div>
            </div>
          </div>
        ) : (
          /* Approval Rating Tab */
          <div className="p-8 text-center space-y-4 animate-in fade-in duration-200">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <span>Verified Immigration Track Record</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              98.2% Approval Rate
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Over <strong>6,400+ Indian travelers</strong> received their New Zealand E-Visas with zero delays through amaravisa's automated pre-verification screening.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
