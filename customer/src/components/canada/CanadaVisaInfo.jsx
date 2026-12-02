'use client';

import React, { useState } from 'react';
import { Target, Calendar, Clock, DoorOpen, ShieldCheck, Eye, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export function CanadaVisaInfo({ guaranteeDate = '22 Jan 2027 at 12:29 AM' }) {
  const [timelineOpen, setTimelineOpen] = useState(false);

  return (
    <div className="space-y-12">
      {/* 1. Brand Trust / Social Proof */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Visas for India's biggest travel brands
        </h2>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
          <b>Coming Soon....</b>
          {/* MakeMyTrip */}
          {/* <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:border-slate-200 transition">
            <span className="text-xs font-bold text-slate-500 uppercase">Partner</span>
            <div className="flex items-center">
              <span className="px-2 py-0.5 rounded-lg bg-[#E53935] text-white font-extrabold text-sm tracking-tight">
                make
              </span>
              <span className="font-extrabold text-slate-900 text-sm tracking-tight ml-1">
                my trip
              </span>
            </div>
          </div> */}

          {/* Air India Maharaja Club */}
          {/* <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-amber-50/50 border border-amber-100 shadow-sm hover:border-amber-200 transition">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-serif font-black">
              AI
            </div>
            <div>
              <span className="block text-[11px] font-bold text-amber-900 uppercase tracking-wider font-serif">
                AIR INDIA
              </span>
              <span className="block text-[10px] tracking-widest text-amber-700 font-semibold uppercase">
                MAHARAJA CLUB
              </span>
            </div>
          </div> */}

          {/* IndiGo BluChip */}
          {/* <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#001B44] text-white shadow-sm hover:opacity-95 transition">
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center text-[9px] font-black">
              6E
            </div>
            <div>
              <span className="block text-[11px] font-bold tracking-tight">IndiGo</span>
              <span className="block text-[9px] text-sky-300 font-semibold tracking-wider uppercase">
                BluChip
              </span>
            </div>
          </div> */}
        </div>
      </div>

      {/* 2. Canada Visa Information (Quick Specs) */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Canada Visa Information
          </h2>
          <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        </div>

        {/* 4 Metric Cards (2x2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 1. Visa Type */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Visa Type:</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">Sticker</p>
            </div>
          </div>

          {/* 2. Length of Stay */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Length of Stay:</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-300 underline-offset-4">
                180 days
              </p>
            </div>
          </div>

          {/* 3. Validity */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Validity:</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">Same as Passport Expiry</p>
            </div>
          </div>

          {/* 4. Entry */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <DoorOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Entry:</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-300 underline-offset-4">
                Multiple
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Get your Visa by & Timeline */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-3 h-3 rounded-full bg-[#585CE5]" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Get your Visa by
          </h2>
        </div>

        {/* Timeline Container Card */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-indigo-50 text-[#585CE5] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-900 text-base sm:text-lg">
                {guaranteeDate}
              </span>
            </div>

            <button
              onClick={() => setTimelineOpen(!timelineOpen)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#585CE5] hover:text-[#484CD6] cursor-pointer transition self-start sm:self-auto"
            >
              <Eye className="w-4 h-4" />
              <span>View Timeline</span>
              {timelineOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Collapsible Timeline Details */}
          {timelineOpen && (
            <div className="pt-4 border-t border-slate-100 space-y-4 animate-in slide-in-from-top-2 duration-200">
              <p className="text-xs text-slate-500">
                Official Canadian IRCC application process timeline based on verified biometric slots.
              </p>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
                {[
                  {
                    step: 'Step 1: Document Upload & Verification',
                    time: 'Day 1',
                    desc: 'You submit scanned passport and financial documents. amaravisa\'s IRCC experts verify every detail.',
                    done: true,
                  },
                  {
                    step: 'Step 2: Biometrics Slot at VFS Global',
                    time: 'Day 3 - 7',
                    desc: 'We secure your biometric appointment at your nearest VFS center (Delhi, Mumbai, Bengaluru, etc.).',
                    done: true,
                  },
                  {
                    step: 'Step 3: High Commission Review & Processing',
                    time: '~90 Days',
                    desc: 'Embassy of Canada (IRCC) conducts security verification, financial audit, and background checks.',
                    done: true,
                  },
                  {
                    step: 'Step 4: Visa Stamped & Doorstep Courier Delivery',
                    time: '22 Jan 2027',
                    desc: 'Original passport stamped with 10-year multiple-entry sticker delivered via secure courier.',
                    done: true,
                    highlight: true,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="relative group">
                    <div className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${
                      item.highlight ? 'bg-[#585CE5] ring-4 ring-indigo-100' : 'bg-emerald-500'
                    }`} />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.step}</h4>
                      <span className="text-xs font-semibold text-slate-500 px-2 py-0.5 bg-slate-100 rounded-md self-start sm:self-auto">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
