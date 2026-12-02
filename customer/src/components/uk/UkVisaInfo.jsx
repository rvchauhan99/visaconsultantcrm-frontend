'use client';

import React, { useState } from 'react';
import { Smartphone, Calendar, Clock, DoorClosed, ChevronDown, CheckCircle2, ShieldCheck, Sparkles, Building2, UserCheck } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkVisaInfo({ guaranteeDate = '24 Nov 2026 at 07:23 pm' }) {
  const [timelineOpen, setTimelineOpen] = useState(false);

  return (
    <div className="space-y-10">
      {/* UK Visa Information Header & 4 Metrics */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E8F0FE] text-[#1A73E8]">
                Official UKVI Category
              </span>
              <span className="text-xs text-slate-400">Standard Visitor</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              UK Visa Information
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Guaranteed Timeline</span>
          </div>
        </div>

        {/* 4 Quick Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* 1. Type: Appointment */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Type:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">Appointment</div>
            </div>
          </div>

          {/* 2. Length of Stay: 180 days */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-purple-100/80 text-purple-600 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Length of Stay:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">180 days</div>
            </div>
          </div>

          {/* 3. Validity: 180 days */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Validity:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">180 days</div>
            </div>
          </div>

          {/* 4. Entry: Multiple */}
          <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
              <DoorClosed className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Entry:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">Multiple</div>
            </div>
          </div>
        </div>

        {/* Guaranteed Date & Expandable Schedule Breakdown */}
        <div className="mt-5 border border-slate-200 rounded-2xl bg-white shadow-xs overflow-hidden">
          <div
            onClick={() => setTimelineOpen(!timelineOpen)}
            className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Get your UK Visa on time</div>
                <div className="text-sm sm:text-base font-bold text-slate-900">
                  Visa guaranteed by <span className="text-[#585CE5]">{guaranteeDate}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600 hidden sm:inline">
                {timelineOpen ? 'Hide schedule' : 'View timeline breakdown'}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                  timelineOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
          </div>

          {timelineOpen && (
            <div className="border-t border-slate-100 p-5 bg-slate-50/70 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                amaravisa Guaranteed Milestone Timeline
              </div>

              <div className="space-y-3 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
                <div className="flex items-start gap-3 relative">
                  <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                    1
                  </div>
                  <div className="text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Day 1: Form & Document Audit</span>
                    <p className="text-slate-500 mt-0.5">Application audited against UKVI caseworker guidelines within 2 hours.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 relative">
                  <div className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                    2
                  </div>
                  <div className="text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Within 7 Days: Appointment Detector</span>
                    <p className="text-slate-500 mt-0.5">Automated bot secures biometric appointment slot in your preferred city.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 relative">
                  <div className="w-7 h-7 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                    3
                  </div>
                  <div className="text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Biometrics at VFS Global</span>
                    <p className="text-slate-500 mt-0.5">Submit digital fingerprints and facial scan with our dedicated appointment kit.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 relative">
                  <div className="w-7 h-7 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                    4
                  </div>
                  <div className="text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Decision & E-Visa Delivery</span>
                    <p className="text-slate-500 mt-0.5">Standard processing delivers in ~3 weeks; Express Priority delivers in 5 working days.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
