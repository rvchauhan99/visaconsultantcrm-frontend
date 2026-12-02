"use client";

import React, { useState } from "react";
import { Star, CheckCircle, Apple } from "lucide-react";
import { NEW_ZEALAND_DATA } from "@/data/destinations/new-zealand";

export function NewZealandReviews() {
  const { reviewsData } = NEW_ZEALAND_DATA;
  const [selectedTag, setSelectedTag] = useState(null);
  const [expandedReviews, setExpandedReviews] = useState({});

  const toggleExpand = (id) => {
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="space-y-8">
      <div className="mb-2">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Reviews
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* 1. Laurel Wreath Rating Banner & Common Keywords */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
        <b>Coming Soon...</b>
        {/* Laurel Wreath Emblem */}
        {/* <div className="flex flex-col items-center shrink-0">
          <div className="relative flex items-center justify-center"> */}
        {/* Laurel Wreath SVG */}
        {/* <svg className="w-32 h-24 text-amber-400" viewBox="0 0 160 120" fill="currentColor"> */}
        {/* Left branch */}
        {/* <path d="M45 100 C30 85 20 60 25 35 C28 45 35 55 42 62 C32 40 40 22 55 12 C52 25 56 38 65 48 C60 30 72 18 85 10 C80 24 86 36 95 45 C75 75 60 90 45 100 Z" opacity="0.85" /> */}
        {/* Right branch */}
        {/* <path d="M115 100 C130 85 140 60 135 35 C132 45 125 55 118 62 C128 40 120 22 105 12 C108 25 104 38 95 48 C100 30 88 18 75 10 C80 24 74 36 65 45 C85 75 100 90 115 100 Z" opacity="0.85" /> */}
        {/* </svg> */}

        {/* Score in Center */}
        {/* <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {reviewsData.overallRating}
              </span>
            </div>
          </div> */}

        {/* <div className="mt-1 px-3.5 py-1 rounded-full bg-[#585CE5] text-white text-xs font-bold shadow-xs">
            {reviewsData.ratingText}
          </div>
          <span className="text-xs text-slate-500 font-medium mt-1.5">
            {reviewsData.totalReviews} Reviews
          </span> */}
        {/* </div> */}

        {/* Common Keywords Found in Reviews */}
        {/* <div className="flex-1 w-full space-y-3">
          <h4 className="text-sm font-bold text-slate-900 text-center md:text-left">
            Common Keywords Found in Reviews
          </h4>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            {reviewsData.commonKeywords.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>{tag}</span>
              </button>
            ))}
          </div>
        </div> */}
      </div>

      {/* 2. Review Cards */}
      {/* <div className="space-y-4">
        {reviewsData.reviews.map((rev) => {
          const isExpanded = expandedReviews[rev.id];
          return (
            <div
              key={rev.id}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs hover:border-slate-300 transition"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3"> */}
      {/* User Avatar */}
      {/* <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
                    {rev.author.substring(0, 2).toUpperCase()}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm sm:text-base">
                        {rev.author}
                      </span>
                      {rev.popular && (
                        <span className="text-[10px] font-bold text-[#585CE5] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                          📌 Popular Review
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span>{rev.travelerType}</span>
                    </div>
                  </div>
                </div> */}

      {/* Platform Badge (Apple / Google) */}
      {/* <div className="text-slate-400">
                  {rev.platform === 'apple' ? (
                    <Apple className="w-5 h-5 text-slate-700 fill-slate-700" />
                  ) : (
                    <svg className="w-4.5 h-4.5 text-slate-600" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.24 10.285V13.4h6.887C18.2 16.27 15.65 18 12.24 18c-3.32 0-6-2.68-6-6s2.68-6 6-6c1.47 0 2.82.54 3.86 1.43l2.36-2.36C16.89 3.56 14.7 3 12.24 3 7.27 3 3.24 7.03 3.24 12s4.03 9 9 9c5.2 0 8.64-3.66 8.64-8.8 0-.61-.06-1.2-.17-1.76l-8.47-.155z" />
                    </svg>
                  )}
                </div>
              </div> */}

      {/* Star Rating & Date */}
      {/* <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-slate-400 font-medium">{rev.date}</span>
              </div> */}

      {/* Review Title & Body */}
      {/* <h5 className="font-bold text-slate-900 text-sm mb-1">{rev.title}</h5>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isExpanded ? rev.body : `${rev.body.substring(0, 140)}...`}
                <button
                  onClick={() => toggleExpand(rev.id)}
                  className="ml-1.5 text-xs font-semibold text-[#585CE5] hover:underline cursor-pointer"
                >
                  {isExpanded ? 'Show Less' : 'Read More'}
                </button>
              </p>
            </div>
          );
        })}
      </div> */}
    </section>
  );
}
