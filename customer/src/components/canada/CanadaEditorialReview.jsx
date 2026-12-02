'use client';

import React, { useState } from 'react';
import { BookOpen, History, Play, ExternalLink } from 'lucide-react';

export function CanadaEditorialReview() {
  const [activeTab, setActiveTab] = useState('SOURCES');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          How We Reviewed This Page
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Container Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        {/* Tab Buttons */}
        <div className="flex items-center gap-6 border-b border-slate-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('SOURCES')}
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase transition relative pb-3 cursor-pointer ${
              activeTab === 'SOURCES'
                ? 'text-[#585CE5]'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>SOURCES</span>
            {activeTab === 'SOURCES' && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#585CE5] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('HISTORY')}
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase transition relative pb-3 cursor-pointer ${
              activeTab === 'HISTORY'
                ? 'text-[#585CE5]'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <History className="w-4 h-4" />
            <span>HISTORY</span>
            {activeTab === 'HISTORY' && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#585CE5] rounded-full" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'SOURCES' ? (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              amaravisa has strict sourcing guidelines and relies on official government websites. We avoid using tertiary references. You can learn more about how we ensure our content is accurate and current by reading our{' '}
              <span className="text-[#585CE5] font-semibold underline underline-offset-4 cursor-pointer hover:text-indigo-700">
                editorial policy
              </span>
              .
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="https://www.canada.ca/en.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 hover:text-[#585CE5] transition group"
              >
                <Play className="w-3.5 h-3.5 fill-[#585CE5] text-[#585CE5] shrink-0" />
                <span>Government of Canada. (Web).</span>
                <span className="text-[#585CE5] underline group-hover:underline-offset-4">
                  https://www.canada.ca/en.html
                </span>
                <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition" />
              </a>

              <a
                href="https://travel.destinationcanada.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 hover:text-[#585CE5] transition group"
              >
                <Play className="w-3.5 h-3.5 fill-[#585CE5] text-[#585CE5] shrink-0" />
                <span>Destination Canada. (Web).</span>
                <span className="text-[#585CE5] underline group-hover:underline-offset-4">
                  https://travel.destinationcanada.com/
                </span>
                <ExternalLink className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition" />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs sm:text-sm text-slate-600">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-indigo-600 font-bold shrink-0">Oct 2026:</span>
              <p>Updated biometric scheduling guidelines and IRCC average turnaround calculation.</p>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-indigo-600 font-bold shrink-0">Aug 2026:</span>
              <p>Recalibrated official processing benchmarks to 96 days based on Canadian High Commission data.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
