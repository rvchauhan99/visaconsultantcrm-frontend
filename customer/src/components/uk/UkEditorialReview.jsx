'use client';

import React from 'react';
import { ShieldCheck, ExternalLink, BookOpen } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkEditorialReview() {
  const { editorialSources } = UK_DATA;

  return (
    <section id="uk-editorial-review" className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <h3 className="text-sm font-bold text-slate-900 tracking-tight">
          How We Reviewed This Page
        </h3>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed">
        All requirements, appointment slot guarantees, consular fees, and e-Visa regulations on this page are continuously updated and audited by amaravisa's legal and consular affairs team using official publications from the British Government and UK Visas and Immigration (UKVI).
      </p>

      {/* Official Sourcing Citations */}
      <div className="space-y-2 pt-2 border-t border-slate-200/80">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Official Citations & Statutory References:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {editorialSources.map((source, idx) => (
            <a
              key={idx}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#585CE5]/50 hover:shadow-xs transition flex items-center justify-between text-xs text-slate-800 font-semibold group"
            >
              <div className="flex items-center gap-2 line-clamp-1">
                <BookOpen className="w-3.5 h-3.5 text-[#585CE5] shrink-0" />
                <span className="group-hover:text-[#585CE5] transition">{source.title}</span>
              </div>
              <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#585CE5] shrink-0 ml-1" />
            </a>
          ))}
        </div>
      </div>

      <div className="text-[11px] text-slate-400 pt-2 flex items-center justify-between">
        <span>Last editorial audit: October 2026</span>
        <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
          UKVI Immigration Rules Appendix V
        </span>
      </div>
    </section>
  );
}
