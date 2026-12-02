'use client';

import React, { useState } from 'react';
import { Star, CheckCircle, ThumbsUp, ShieldCheck } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkReviews() {
  const { reviewsData } = UK_DATA;
  const [selectedKeyword, setSelectedKeyword] = useState('All');

  const filteredReviews = selectedKeyword === 'All'
    ? reviewsData.reviews
    : reviewsData.reviews.filter((r) =>
        r.title.toLowerCase().includes(selectedKeyword.toLowerCase()) ||
        r.content.toLowerCase().includes(selectedKeyword.toLowerCase())
      );

  return (
    <section id="uk-reviews" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
              Verified Travellers
            </span>
            <span className="text-xs text-slate-400">89 Reviews</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Traveller Experiences with UK Visa
          </h2>
        </div>
      </div>

      {/* Laurel Banner Rating Box */}
      <div className="rounded-3xl bg-radial from-[#1E293B] to-[#0F172A] p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-700">
        <div className="flex items-center gap-5">
          {/* Laurel Wreath SVG Graphic */}
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-[#F59E0B]">
              {/* Left Leaf branch */}
              <path d="M48,15 C45,18 43,23 44,28 C41,27 38,28 36,31 C33,35 34,40 37,43 C34,43 31,45 30,49 C28,54 31,59 35,61 C32,62 30,65 30,69 C30,75 35,79 40,80 C37,82 36,86 38,90 C40,94 46,95 50,92 C48,90 47,88 47,85 C44,84 41,80 41,76 C41,72 44,69 46,67 C42,65 39,61 40,56 C41,52 44,49 47,48 C43,45 42,40 45,36 C47,33 50,32 52,33 C49,27 50,20 54,16 Z" />
              {/* Right Leaf branch */}
              <path d="M52,15 C55,18 57,23 56,28 C59,27 62,28 64,31 C67,35 66,40 63,43 C66,43 69,45 70,49 C72,54 69,59 65,61 C68,62 70,65 70,69 C70,75 65,79 60,80 C63,82 64,86 62,90 C60,94 54,95 50,92 C52,90 53,88 53,85 C56,84 59,80 59,76 C59,72 56,69 54,67 C58,65 61,61 60,56 C59,52 56,49 53,48 C57,45 58,40 55,36 C53,33 50,32 48,33 C51,27 50,20 46,16 Z" />
            </svg>
            <span className="absolute text-lg font-black text-white tracking-tight">
              {reviewsData.rating}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-amber-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs font-bold text-slate-300 ml-1">
                {reviewsData.rating} out of 5
              </span>
            </div>
            <div className="text-xl font-bold text-white">
              {reviewsData.ratingText}
            </div>
            <div className="text-xs text-slate-400">
              Based on {reviewsData.totalReviews} verified applicant ratings
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-300 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-2xl border border-white/10 flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Every review is verified against confirmed UKVI passport submissions.</span>
        </div>
      </div>

      {/* Keyword Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedKeyword('All')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
            selectedKeyword === 'All'
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All
        </button>
        {reviewsData.keywords.map((kw) => (
          <button
            key={kw}
            onClick={() => setSelectedKeyword(kw)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
              selectedKeyword === kw
                ? 'bg-[#585CE5] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {kw}
          </button>
        ))}
      </div>

      {/* Review Cards */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
        <b>Coming Soon....</b>
      </div>

      {/*
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between hover:border-slate-300 transition"
          >
            <div>
              Header with name and traveler type
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">{rev.author}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <span className="text-[11px] text-slate-400">{rev.date}</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {rev.travelerType}
                </span>
              </div>

              Stars
              <div className="flex items-center gap-1 text-amber-400 mb-2">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              Title & Body
              <h4 className="text-xs font-bold text-slate-900 mb-1.5">
                {rev.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                "{rev.content}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-600" />
                Verified Visa Granted
              </span>
              <button className="flex items-center gap-1 hover:text-slate-600 transition">
                <ThumbsUp className="w-3 h-3" />
                <span>Helpful</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      */}
    </section>
  );
}
