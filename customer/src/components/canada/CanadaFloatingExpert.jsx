'use client';

import React, { useState } from 'react';
import { Headphones } from 'lucide-react';
import { ExpertCallbackModal } from './CanadaModals';

export function CanadaFloatingExpert() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Mobile View: Compact circular Headphone icon above sticky bottom bar */}
      <button
        type="button"
        onClick={() => setShowModal(true)}
        aria-label="Talk to our Canada visa expert"
        className="sm:hidden fixed bottom-20 right-4 z-50 w-12 h-12 rounded-full bg-[#585CE5] hover:bg-[#484CD6] text-white shadow-xl shadow-indigo-500/30 border-2 border-white flex items-center justify-center active:scale-95 transition-all cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-300"
      >
        <Headphones className="w-5 h-5" />
      </button>

      {/* Desktop / Tablet View: Full Floating Expert Pill */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-center gap-3.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xl hover:shadow-indigo-500/15 transition-all duration-300">
          {/* Headset Icon */}
          <div className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-100/80 flex items-center justify-center text-[#585CE5] shrink-0">
            <Headphones className="w-4 h-4" />
          </div>

          {/* Text Content */}
          <div className="text-left">
            <h5 className="text-xs font-bold text-slate-900 leading-tight">
              Talk to our Canada visa expert
            </h5>
            <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
              Get a call back from an expert
            </p>
          </div>

          {/* Call Me Button */}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-full bg-[#585CE5] hover:bg-[#484CD6] text-white text-xs font-bold shadow-md shadow-indigo-500/25 transition hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          >
            Call me
          </button>
        </div>
      </div>

      <ExpertCallbackModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
