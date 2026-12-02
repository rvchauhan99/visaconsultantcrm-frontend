'use client';

import React, { useState } from 'react';
import { Search, Plus, Minus, HelpCircle } from 'lucide-react';

export function CanadaFaqSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  // State for which category accordion is open (e.g. { 'General Information': true })
  const [openCategories, setOpenCategories] = useState({
    'General Information': true,
  });
  // State for which specific question is open
  const [openQuestions, setOpenQuestions] = useState({
    'cat-0-0': true,
  });

  const categories = [
    {
      id: 'General Information',
      title: 'General Information',
      items: [
        {
          q: 'Do Indians need a visa to travel to Canada?',
          a: 'Yes, Indian citizens need a valid Temporary Resident Visa (Visitor Visa) to enter Canada for tourism, business visits, or family transit. The visa is stamped as a physical sticker in your original Indian passport, typically granted for multiple entries valid up to 10 years or until passport expiry.',
        },
        {
          q: 'What is the validity and length of stay on a Canada tourist visa?',
          a: 'A Canada visitor sticker visa is usually issued with multiple-entry validity matching your passport expiry date (up to 10 years). On each entry, immigration officials at the port of entry typically authorize a maximum stay of up to 180 days (6 months).',
        },
        {
          q: 'Can I apply for a Canada visa online through amaravisa?',
          a: 'Yes. amaravisa offers a 100% digital initial filing process. You upload your passport and financial records to our secure portal, where our IRCC-certified specialists verify every form. We book your VFS Global biometric appointment and guide your passport submission end-to-end.',
        },
      ],
    },
    {
      id: 'Eligibility & Requirements',
      title: 'Eligibility & Requirements',
      items: [
        {
          q: 'What are the document requirements for a Canada visitor visa?',
          a: 'You need an Indian passport with at least 6 months validity and 2 blank pages, Aadhar card, last 3 months salary slips or business proof, 6 months bank statements with adequate liquid balance, and ITR filings for the last 2 assessment years.',
        },
        {
          q: 'What is the recommended bank balance for a Canada tourist visa?',
          a: 'IRCC recommends maintaining sufficient funds to cover all living, travel, and accommodation expenses during your trip. For an individual traveling for 2-3 weeks, an unencumbered balance of ₹3,00,000 to ₹5,00,000 INR (or CAD $4,000 to $6,000 equivalent) is typically advisable.',
        },
        {
          q: 'Is biometric submission mandatory for all Indian travelers?',
          a: 'Yes, IRCC mandates biometric data (digital fingerprints and facial photograph) for Indian applicants aged 14 to 79. Biometrics are valid for 10 years, so if you provided them for a prior Canadian visa within the last 10 years, you may be exempt.',
        },
      ],
    },
    {
      id: 'Application Process',
      title: 'Application Process',
      items: [
        {
          q: 'How does amaravisa schedule my VFS biometrics slot?',
          a: 'Once your IRCC application forms (IMM 5257 and IMM 5645) are submitted and the Biometric Instruction Letter (BIL) is generated, our dedicated operations team immediately books your biometric appointment at your nearest VFS Global visa application centre.',
        },
        {
          q: 'What is the processing time for a Canada tourist visa in India?',
          a: 'Current IRCC processing averages approximately 96 days from biometric submission. amaravisa tracks your application live and keeps you updated at every stage until your stamped passport is safely dispatched.',
        },
      ],
    },
    {
      id: 'Entry & Exit Regulations',
      title: 'Entry & Exit Regulations',
      items: [
        {
          q: 'What questions will Canada Border Services Agency (CBSA) ask upon arrival?',
          a: 'CBSA border officers at Canadian airports will ask for your return flight ticket, hotel/accommodation confirmation or host invitation letter, and proof of funds. amaravisa provides a pre-departure travel kit with complete immigration clearance guidelines.',
        },
        {
          q: 'Can I transit through Canada to the USA without a visa?',
          a: 'Indian passport holders generally require a Canadian Transit Visa to pass through Canadian airports unless traveling on specific eligible airlines under the Transit Without Visa (TWOV) program with a valid US visa.',
        },
      ],
    },
    {
      id: 'Visa Extension & Overstays',
      title: 'Visa Extension & Overstays',
      items: [
        {
          q: 'Can I extend my 180-day stay while inside Canada?',
          a: 'Yes, you can apply online for a Visitor Record extension to IRCC at least 30 days before your authorized 180-day stay expires, demonstrating continued financial self-sufficiency and genuine reasons for extension.',
        },
        {
          q: 'What happens if someone overstays their visa in Canada?',
          a: 'Overstaying in Canada violates the Immigration and Refugee Protection Act (IRPA) and can lead to immediate deportation, an exclusion order, and an entry ban ranging from 1 to 5 years.',
        },
      ],
    },
    {
      id: 'Refunds, Rejections & Reapplications',
      title: 'Refunds, Rejections & Reapplications',
      items: [
        {
          q: 'What is amaravisa\'s on-time guarantee policy?',
          a: 'amaravisa provides an industry-leading on-time guarantee. If your application filing milestones are not met according to our scheduled delivery commitment due to an internal delay on our end, our service fee is 100% refunded.',
        },
        {
          q: 'If my Canada visa was previously rejected, can I reapply through amaravisa?',
          a: 'Yes. Our senior immigration counselors conduct a detailed review of your IRCC refusal letter, address the officer’s specific refusal points, and file a reinforced fresh application with enhanced documentation.',
        },
      ],
    },
  ];

  const toggleCategory = (catId) => {
    setOpenCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const toggleQuestion = (key) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectPill = (catName) => {
    setActiveCategory(catName);
    if (catName !== 'All') {
      setOpenCategories((prev) => ({
        ...prev,
        [catName]: true,
      }));
    }
  };

  // Filter categories and questions
  const filteredCategories = categories
    .filter((cat) => activeCategory === 'All' || cat.id === activeCategory)
    .map((cat) => {
      if (!searchQuery.trim()) return cat;
      const matchingItems = cat.items.filter(
        (item) =>
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, items: matchingItems };
    })
    .filter((cat) => cat.items.length > 0);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Smart Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Smart AI; Ask me anything..."
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-[#585CE5]/20 focus:border-[#585CE5] transition shadow-inner"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700"
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 pt-1">
        {['All', ...categories.map((c) => c.id)].map((catName) => {
          const isSelected = activeCategory === catName;
          return (
            <button
              key={catName}
              type="button"
              onClick={() => handleSelectPill(catName)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                isSelected
                  ? 'border-[#585CE5] bg-indigo-50 text-[#585CE5]'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {catName}
            </button>
          );
        })}
      </div>

      {/* Combined Category Accordion List*/}
      <div className="divide-y divide-slate-200/90 border-t border-b border-slate-200/90 pt-1">
        {filteredCategories.map((cat, catIdx) => {
          const isCatOpen = isSearching || !!openCategories[cat.id];

          return (
            <div key={cat.id} className="transition-colors">
              {/* Category Header Row with + / - Sign */}
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className="w-full py-5 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
              >
                <h3 className="text-lg sm:text-[19px] font-semibold text-[#585CE5] group-hover:text-[#474bc9] transition-colors">
                  {cat.title}
                </h3>
                <span className="p-1 rounded-full text-slate-700 group-hover:text-[#585CE5] transition-colors shrink-0">
                  {isCatOpen ? (
                    <Minus className="w-5 h-5 text-[#585CE5]" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </span>
              </button>

              {/* Expanded Category Questions */}
              {isCatOpen && (
                <div className="pb-5 pt-1 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="divide-y divide-slate-100 bg-slate-50/60 rounded-2xl p-4 sm:p-5 border border-slate-200/60 space-y-1">
                    {cat.items.map((item, itemIdx) => {
                      const itemKey = `cat-${catIdx}-${itemIdx}`;
                      const isItemOpen = !!openQuestions[itemKey];

                      return (
                        <div key={itemIdx} className="py-3 first:pt-0 last:pb-0">
                          <button
                            type="button"
                            onClick={() => toggleQuestion(itemKey)}
                            className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                          >
                            <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#585CE5] transition leading-snug">
                              {item.q}
                            </span>
                            <span className="p-0.5 text-slate-400 group-hover:text-slate-700 transition shrink-0 mt-0.5">
                              {isItemOpen ? (
                                <Minus className="w-4 h-4 text-[#585CE5]" />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                            </span>
                          </button>

                          {isItemOpen && (
                            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6 animate-in slide-in-from-top-1 duration-150">
                              {item.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
