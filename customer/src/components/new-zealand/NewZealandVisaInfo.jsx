"use client";

import React, { useState } from "react";
import {
  Smartphone,
  Calendar,
  Clock,
  DoorClosed,
  Folder,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

export function NewZealandVisaInfo({
  guaranteeDate = "3 Nov 2026 at 12:50 PM",
}) {
  const [timelineOpen, setTimelineOpen] = useState(false);

  return (
    <div className="space-y-12">
      {/* 1. Visas for India's biggest travel brands */}
      <section>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-6">
          Visas for India's biggest travel brands
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <b>Coming Soon ...</b>
          {/* MakeMyTrip */}
          {/* <div className="h-16 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center px-4 hover:border-slate-300 transition">
            <div className="flex items-center gap-1.5 font-black text-slate-800 tracking-tight text-lg">
              <span className="text-slate-500 font-semibold text-xs uppercase tracking-wider mr-1">Partner</span>
              <span className="text-[#E5232A]">make</span>
              <span className="bg-[#E5232A] text-white px-1.5 py-0.5 rounded text-sm font-black">my</span>
              <span className="text-[#102B4E]">trip</span>
            </div>
          </div> */}

          {/* Air India Maharaja Club */}
          {/* <div className="h-16 rounded-2xl bg-[#FFFDF5] border border-[#F3E7C4] shadow-sm flex items-center justify-center px-4 hover:border-[#E2CE92] transition">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#8E1B1D] text-[#DEAE4B] font-serif font-black flex items-center justify-center text-xs">
                AI
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-black text-[#8E1B1D] tracking-wider uppercase leading-none">Air India</span>
                <span className="text-[9.5px] font-bold text-[#9D7628] uppercase tracking-widest mt-0.5">Maharaja Club</span>
              </div>
            </div>
          </div> */}

          {/* IndiGo BluChip */}
          {/* <div className="h-16 rounded-2xl bg-[#0F1B44] text-white shadow-sm flex items-center justify-center px-4 hover:bg-[#15255C] transition">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-blue-500/30 border border-blue-400 flex items-center justify-center text-[10px] font-bold text-blue-200">
                6E
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-black tracking-tight leading-none text-white">IndiGo</span>
                <span className="text-[10px] font-semibold tracking-wider text-blue-300 mt-0.5">BluChip</span>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* 2. New Zealand Visa Information (5-Item Metrics Grid) */}
      <section>
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            New Zealand Visa Information
          </h2>
          <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* 1. Visa Type */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">
                Visa Type:
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">
                E-Visa
              </div>
            </div>
          </div>

          {/* 2. Length of Stay */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-sky-100/70 text-sky-600 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">
                Length of Stay:
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-400">
                Upto 180 days
              </div>
            </div>
          </div>

          {/* 3. Validity */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">
                Validity:
              </div>
              <div className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-400">
                Upto 1 years
              </div>
            </div>
          </div>

          {/* 4. Entry */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-purple-100/70 text-purple-600 flex items-center justify-center shrink-0">
              <DoorClosed className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Entry:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-400">
                Single
              </div>
            </div>
          </div>

          {/* 5. Method */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-300 transition shadow-2xs col-span-2 sm:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-indigo-100/70 text-indigo-600 flex items-center justify-center shrink-0">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Method:</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5 underline decoration-slate-400">
                Paperless
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Get your Visa by (Timeline Trigger Card) */}
      <section className="relative pl-7">
        {/* Timeline vertical bar */}
        <div className="absolute left-2.5 top-2.5 bottom-0 w-[2px] bg-slate-200" />
        <div className="absolute left-1 top-2 w-3.5 h-3.5 rounded-full bg-[#585CE5] ring-4 ring-indigo-100" />

        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Get your Visa by
          </h3>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-base sm:text-lg font-bold text-slate-900">
                {guaranteeDate}
              </span>
            </div>

            <button
              onClick={() => setTimelineOpen(!timelineOpen)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#585CE5] hover:text-[#4548C9] transition cursor-pointer"
            >
              <span>{timelineOpen ? "Hide Timeline" : "View Timeline"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${timelineOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Expandable Step-by-Step Delivery Schedule */}
          {timelineOpen && (
            <div className="mt-5 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600 animate-in fade-in duration-200">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-slate-800">Day 1:</strong> Instant
                  upload of documents & automated passport OCR validation on
                  amaravisa.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-slate-800">Day 2 - 3:</strong>{" "}
                  Certified legal review & lodgement with Immigration New
                  Zealand (INZ).
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-slate-800">
                    Guaranteed by {guaranteeDate}:
                  </strong>{" "}
                  Official New Zealand Electronic Visa grant letter dispatched
                  directly to your email and document vault.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
