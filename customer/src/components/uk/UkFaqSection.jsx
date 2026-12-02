'use client';

import React, { useState } from 'react';
import { Search, Plus, Minus, HelpCircle, ChevronRight, Sparkles } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkFaqSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Accordion state: Categories can be expanded/collapsed with the + sign
  const [openCategories, setOpenCategories] = useState({
    'General Information': true,
    'Eligibility & Requirements': true,
  });

  // Accordion state for specific questions
  const [openQuestions, setOpenQuestions] = useState({
    'cat-0-0': true,
  });

  const categories = UK_DATA.faqCategories.map((catName) => ({
    id: catName,
    title: catName,
    items: UK_DATA.faqs
      .filter((f) => f.category === catName)
      .map((f) => ({ q: f.question, a: f.answer })),
  }));

  const toggleCategory = (catTitle) => {
    setOpenCategories((prev) => ({
      ...prev,
      [catTitle]: !prev[catTitle],
    }));
  };

  const toggleQuestion = (qKey) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [qKey]: !prev[qKey],
    }));
  };

  // Filter based on search query and category
  const filteredCategories = categories
    .filter((cat) => activeCategory === 'All' || cat.title === activeCategory)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <section id="uk-faq-section" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#585CE5]/10 text-[#585CE5]">
              <HelpCircle className="w-3 h-3 mr-1" />
              Frequently Asked Questions
            </span>
            <span className="text-xs text-slate-400">UKVI Guidelines & Policies</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions (UK Visa)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Instant answers covering appointments, requirements, fees, biometric slots, and digital e-Visas.
          </p>
        </div>
      </div>

      {/* Smart Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          suppressHydrationWarning={true}
          placeholder="Search any query (e.g. bank balance, appointment detector, VFS fees, e-Visa)..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#585CE5] focus:bg-white transition shadow-2xs"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeCategory === 'All'
              ? 'bg-[#585CE5] text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All Topics
        </button>
        {UK_DATA.faqCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-[#585CE5] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Combined Expandable Accordion Boxes with + sign */}
      <div className="space-y-4">
        {filteredCategories.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-3xl border border-slate-200">
            <p className="text-sm font-semibold text-slate-600">
              No matching answers found for "{searchQuery}".
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Ask our visa desk directly using the floating expert button below.
            </p>
          </div>
        ) : (
          filteredCategories.map((cat, catIdx) => {
            const isCatOpen = !!openCategories[cat.title];

            return (
              <div
                key={cat.id}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden transition-all duration-200"
              >
                {/* Category Header with + sign toggle */}
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.title)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left bg-slate-50/70 hover:bg-slate-100/70 transition border-b border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#585CE5] shadow-2xs">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {cat.title}
                      </h3>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {cat.items.length} {cat.items.length === 1 ? 'question' : 'questions'}
                      </span>
                    </div>
                  </div>

                  <div className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-2xs">
                    {isCatOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {/* Questions inside Category (shown if isCatOpen) */}
                {isCatOpen && (
                  <div className="divide-y divide-slate-100 p-2 sm:p-3 space-y-1">
                    {cat.items.map((item, qIdx) => {
                      const qKey = `cat-${catIdx}-${qIdx}`;
                      const isQOpen = !!openQuestions[qKey];

                      return (
                        <div
                          key={qKey}
                          className="rounded-2xl transition-colors hover:bg-slate-50/80 p-3 sm:p-3.5"
                        >
                          <button
                            type="button"
                            onClick={() => toggleQuestion(qKey)}
                            className="w-full flex items-start justify-between gap-3 text-left"
                          >
                            <span className="font-semibold text-slate-900 text-xs sm:text-sm leading-snug">
                              {item.q}
                            </span>
                            <span className="shrink-0 text-slate-400 mt-0.5">
                              {isQOpen ? (
                                <Minus className="w-4 h-4 text-[#585CE5]" />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                            </span>
                          </button>

                          {isQOpen && (
                            <p className="mt-2.5 text-xs text-slate-600 leading-relaxed pl-1 animate-in fade-in duration-200">
                              {item.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
