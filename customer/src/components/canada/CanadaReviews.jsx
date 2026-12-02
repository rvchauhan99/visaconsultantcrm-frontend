'use client';

import React, { useState } from 'react';
import { Star, Check, Pin, ChevronDown, ChevronUp } from 'lucide-react';

export function CanadaReviews() {
  const [selectedKeyword, setSelectedKeyword] = useState('All');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [expandedReview, setExpandedReview] = useState(null);

  const keywords = [
    'Quick Decision',
    'Easy Application',
    'Customer Support',
    'Documentation',
    'On Time',
  ];

  const allReviews = [
    {
      id: 1,
      isPopular: true,
      avatar: 'M',
      avatarBg: 'bg-pink-500',
      name: 'M3hbbb',
      travelerType: 'Solo',
      platform: 'apple',
      rating: 5,
      date: '7 Apr, 2026',
      title: 'Excellent Visa Assitance',
      keywords: ['Customer Support', 'Documentation'],
      shortText: 'Honestly, had a really great experience working with Swati for my Canada visa application. The whole process can get pretty stressful, but she made it feel super smooth and manageable. She explained',
      fullText: 'Honestly, had a really great experience working with Swati for my Canada visa application. The whole process can get pretty stressful, but she made it feel super smooth and manageable. She explained every document requirement clearly, helped organize my ITR filings, and answered my queries even during late evenings. My passport arrived with a 10-year sticker without a single query from the High Commission!',
    },
    {
      id: 2,
      isPopular: false,
      avatar: 'GP',
      avatarBg: 'bg-emerald-500',
      name: 'garv pathak',
      travelerType: 'Family',
      platform: 'google',
      rating: 5,
      date: '30 Oct, 2025',
      title: 'Amazing experience with Canada visa process',
      keywords: ['Quick Decision', 'On Time'],
      shortText: 'was very professional, helpful, and always quick to respond. Everything was handled smoothly, and the attention to detail',
      fullText: 'was very professional, helpful, and always quick to respond. Everything was handled smoothly, and the attention to detail on the IMM 5257 schedule form was incredible. When IRCC asked for biometrics, the amaravisa team had already prepared all confirmation receipts. Stamped passports reached our doorstep right on the promised timeline.',
    },
    {
      id: 3,
      isPopular: false,
      avatar: 'RS',
      avatarBg: 'bg-indigo-500',
      name: 'rohit seth',
      travelerType: 'Solo',
      platform: 'apple',
      rating: 5,
      date: '12 Dec, 2025',
      title: 'Got my 10-year sticker visa without hassles',
      keywords: ['Easy Application', 'Documentation'],
      shortText: 'The VFS slot booking was what I was worried about the most. amaravisa secured an appointment in New Delhi in 4 days.',
      fullText: 'The VFS slot booking was what I was worried about the most. amaravisa secured an appointment in New Delhi in 4 days. Their automated checklist took away all guesswork from bank statement balance checks. Super transparent fees and top-tier support team.',
    },
    {
      id: 4,
      isPopular: false,
      avatar: 'AK',
      avatarBg: 'bg-amber-500',
      name: 'ananya kapoor',
      travelerType: 'Family',
      platform: 'google',
      rating: 5,
      date: '15 Jan, 2026',
      title: 'Saved our family holiday to Vancouver',
      keywords: ['On Time', 'Customer Support'],
      shortText: 'We had only 3 weeks before our planned departure. The amaravisa team guided us with the priority visa processing pipeline.',
      fullText: 'We had only 3 weeks before our planned departure. The amaravisa team guided us with the priority visa processing pipeline. They caught an error in my daughter’s previous travel history which could have caused a delay. Highly recommended!',
    },
  ];

  const visibleReviews = showAllReviews ? allReviews : allReviews.slice(0, 3);

  const toggleReadMore = (id) => {
    setExpandedReview(expandedReview === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Reviews
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
        <b>Coming Soon....</b>
      </div>

      {/* Reviews code commented out:
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
            <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">4.55</span>
            <div className="mt-2 inline-block px-3 py-1 rounded-full bg-[#585CE5] text-white text-xs font-bold shadow-sm">Very Good</div>
            <span className="text-xs text-slate-400 font-semibold mt-1">28 Reviews</span>
          </div>
          <div className="md:col-span-7 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Common Keywords Found in Reviews</h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {keywords.map((kw) => (
                <button key={kw} type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200 text-slate-700 bg-white">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{kw}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {visibleReviews.map((rev) => (
          <div key={rev.id} className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{rev.shortText}</p>
          </div>
        ))}
      </div>
      */}
    </div>
  );
}
