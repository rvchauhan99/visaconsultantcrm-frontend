'use client';

import React, { useState } from 'react';
import { BookOpen, History, ExternalLink } from 'lucide-react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';

export function NewZealandEditorialReview() {
  const [activeTab, setActiveTab] = useState('SOURCES');
  const { editorialSources } = NEW_ZEALAND_DATA;

  return (
    <section className="space-y-4">
      <div className="mb-2">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          How We Reviewed This Page
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Tabs: SOURCES | HISTORY */}
      <div className="flex border-b border-slate-200 gap-6 pt-2">
        <button
          onClick={() => setActiveTab('SOURCES')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition cursor-pointer relative ${
            activeTab === 'SOURCES'
              ? 'text-[#585CE5]'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>SOURCES</span>
          {activeTab === 'SOURCES' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#585CE5] rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('HISTORY')}
          className={`flex items-center gap-2 pb-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition cursor-pointer relative ${
            activeTab === 'HISTORY'
              ? 'text-[#585CE5]'
              : 'text-slate-400 hover:text-slate-700'
          }`}
        >
          <History className="w-4 h-4" />
          <span>HISTORY</span>
          {activeTab === 'HISTORY' && (
            <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#585CE5] rounded-full" />
          )}
        </button>
      </div>

      {/* Content */}
      {activeTab === 'SOURCES' ? (
        <div className="space-y-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed animate-in fade-in duration-200">
          <p>
            amaravisa has strict sourcing guidelines and relies on official government websites. We avoid using tertiary references. You can learn more about how we ensure our content is accurate and current by reading our{' '}
            <span className="text-[#585CE5] underline cursor-pointer">editorial policy</span>.
          </p>

          {/* Official Government Citation Links */}
          <div className="space-y-2.5 pt-2">
            {editorialSources.map((source, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-[#585CE5] text-xs mt-0.5">▶</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-700 font-medium">{source.name}</span>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#585CE5] hover:underline inline-flex items-center gap-1 font-mono text-xs"
                  >
                    <span>{source.url}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* History Log Tab */
        <div className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600 animate-in fade-in duration-200">
          <div className="flex items-start gap-3">
            <span className="font-bold text-slate-800 shrink-0">Oct 2026:</span>
            <span>Updated fee structure to reflect revised INZ international visitor levy and immigration processing schedules.</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="font-bold text-slate-800 shrink-0">Aug 2026:</span>
            <span>Verified 100% paperless e-visa grant requirements for Indian passport holders.</span>
          </div>
        </div>
      )}
    </section>
  );
}
