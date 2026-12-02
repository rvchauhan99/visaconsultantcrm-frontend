'use client';

import React, { useState } from 'react';
import { Maximize2, Minimize2, Check } from 'lucide-react';

export function CanadaNearbyMap() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Nearby countries to Canada
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Interactive Google Map Container */}
      <div
        className={`relative rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-sm transition-all duration-300 ${
          isFullscreen ? 'fixed inset-4 z-50 h-auto' : 'h-80 sm:h-96 w-full'
        }`}
      >
        <iframe
          title="Map of Canada and nearby countries"
          src="https://maps.google.com/maps?q=Canada&t=&z=3&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Arrival Date Pin Badge */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-lg border border-slate-200 text-slate-900 text-xs font-extrabold">
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span>Visa by 22 Jan</span>
          </div>
        </div>

        {/* Fullscreen Toggle Control */}
        <div className="absolute top-3 right-3 z-30">
          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-md transition cursor-pointer"
            title={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
