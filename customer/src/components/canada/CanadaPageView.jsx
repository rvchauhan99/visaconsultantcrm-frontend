'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CanadaHero } from './CanadaHero';
import { CanadaStickyCard } from './CanadaStickyCard';
import { CanadaVisaInfo } from './CanadaVisaInfo';
import { CanadaHowToSteps } from './CanadaHowToSteps';
import { CanadaDocumentsRequired } from './CanadaDocumentsRequired';
import { CanadaApprovalAnalytics } from './CanadaApprovalAnalytics';
import { CanadaVisaUnlocks } from './CanadaVisaUnlocks';
import { CanadaStatisticsChart } from './CanadaStatisticsChart';
import { CanadaRejectionReasons } from './CanadaRejectionReasons';
import { CanadaReviews } from './CanadaReviews';
import { CanadaFaqSection } from './CanadaFaqSection';
import { CanadaNearbyMap } from './CanadaNearbyMap';
import { CanadaEditorialReview } from './CanadaEditorialReview';
import { CanadaFloatingExpert } from './CanadaFloatingExpert';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export function CanadaPageView() {
  const router = useRouter();

  const handleStartApplication = () => {
    // Navigate to application or open modal
    router.push('/canada/apply');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-24 lg:pb-20 overflow-x-clip selection:bg-[#585CE5] selection:text-white">
      {/* 1. Hero Section */}
      <CanadaHero guaranteeDate="22 Jan 2027" />

      {/* 2. Main Two-Column Container */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative">
          {/* Left Column (65% width) */}
          <div className="w-full lg:w-[65%] min-w-0 space-y-12 sm:space-y-16">
            {/* Social Proof + Quick Specs + Timeline */}
            <CanadaVisaInfo guaranteeDate="22 Jan 2027 at 12:29 AM" />

            {/* How to Get a Canada Visa on amaravisa (Interactive Steps with Ruler) */}
            <CanadaHowToSteps />

            {/* Required Documents (Employment Category Tabs) */}
            <CanadaDocumentsRequired />

            {/* Chances of Approval (Liquid Beakers 96.3% vs 54% + Score Calculator) */}
            <CanadaApprovalAnalytics />

            {/* Visas Unlocked by Canada Visa */}
            <CanadaVisaUnlocks />

            {/* Statistics on Canada Visa (Interactive Graph & Turnaround Benchmark) */}
            <CanadaStatisticsChart />

            {/* Canada Visa Rejection Reasons (4 Warning Tiles) */}
            <CanadaRejectionReasons />

            {/* Reviews & Keywords Filter */}
            <CanadaReviews />

            {/* FAQ Hub with Smart AI Search & Category Filters */}
            <CanadaFaqSection />

            {/* Nearby Countries to Canada (Map View) */}
            <CanadaNearbyMap />

            {/* How We Reviewed This Page (Sources & History) */}
            <CanadaEditorialReview />
          </div>

          {/* Right Column (Sticky Application Card ~35% width) */}
          <div className="w-full lg:w-[35%] min-w-0 lg:sticky lg:top-24">
            <CanadaStickyCard onStartApplication={handleStartApplication} />
          </div>
        </div>
      </div>

      {/* 3. Floating Bottom-Right Expert Pill */}
      <CanadaFloatingExpert />

      {/* 4. Mobile Sticky Bottom Bar (Visible on mobile only) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xl">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Visa by 22 Jan</span>
          </div>
          <span className="text-lg font-black text-slate-900 tracking-tight">
            ₹21,700
          </span>
        </div>

        <button
          onClick={handleStartApplication}
          className="px-6 py-2.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs shadow-md transition active:scale-95 flex items-center gap-1.5"
        >
          <span>Start Application</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
