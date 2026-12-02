'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { UkHero } from './UkHero';
import { UkPartners } from './UkPartners';
import { UkStickyCard } from './UkStickyCard';
import { UkVisaInfo } from './UkVisaInfo';
import { UkWalkthroughSlider } from './UkWalkthroughSlider';
import { UkRequirements } from './UkRequirements';
import { UkAppointmentCenters } from './UkAppointmentCenters';
import { UkApprovalAnalytics } from './UkApprovalAnalytics';
import { UkSimplifiedVisas } from './UkSimplifiedVisas';
import { UkPopularCities } from './UkPopularCities';
import { UkStatistics } from './UkStatistics';
import { UkRejectionReasons } from './UkRejectionReasons';
import { UkReviews } from './UkReviews';
import { UkGovernmentPartners } from './UkGovernmentPartners';
import { UkFaqSection } from './UkFaqSection';
import { UkNearbyMap } from './UkNearbyMap';
import { UkEditorialReview } from './UkEditorialReview';
import { UkFloatingExpert } from './UkFloatingExpert';

export function UkPageView() {
  const router = useRouter();

  const handleStartApplication = () => {
    router.push('/uk/apply');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20 selection:bg-[#585CE5] selection:text-white">
      {/* 1. Hero Section */}
      <UkHero guaranteeDate="24 Nov 2026" />

      {/* 2. Main Two-Column Container */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative">
          {/* Left Column (65% width) */}
          <div className="w-full lg:w-[65%] space-y-16">
            {/* Travel Brand Partners */}
            <UkPartners />

            {/* Quick Specs & Guaranteed Delivery Timeline */}
            <UkVisaInfo guaranteeDate="24 Nov 2026 at 07:23 pm" />

            {/* How to Get a UK Visa on amaravisa (Interactive Slides in Same Area) */}
            <UkWalkthroughSlider />

            {/* Required Documents with Employment Tabs */}
            <UkRequirements />

            {/* 19 Appointment Centers in India */}
            <UkAppointmentCenters />

            {/* Chances of Approval for United Kingdom (Liquid Beakers & Evaluation Quiz) */}
            <UkApprovalAnalytics />

            {/* Simplified Visas for 8 More Countries (Center focused & half-blur side cards) */}
            <UkSimplifiedVisas />

            {/* Popular UK Cities */}
            <UkPopularCities />

            {/* Statistics & 7-Day Turnaround Chart */}
            <UkStatistics />

            {/* Rejection Factors & Protections */}
            <UkRejectionReasons />

            {/* Reviews with Laurel Banner */}
            <UkReviews />

            {/* Global Government Partners */}
            <UkGovernmentPartners />

            {/* FAQ Hub with Smart AI Search & Expandable Category Accordions with '+' Sign */}
            <UkFaqSection />

            {/* Nearby European Destinations Map */}
            <UkNearbyMap />

            {/* Editorial Review & Official Citations */}
            <UkEditorialReview />
          </div>

          {/* Right Column (Sticky Application Card with TWO TABS: Standard & Express) */}
          <div className="w-full lg:w-[35%] lg:sticky lg:top-24">
            <UkStickyCard onStartApplication={handleStartApplication} />
          </div>
        </div>
      </div>

      {/* 3. Floating Bottom-Right Support Pill */}
      <UkFloatingExpert />

      {/* 4. Mobile Sticky Bottom Bar (Visible on mobile screens) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xl">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Visa by 24 Nov</span>
          </div>
          <span className="text-lg font-black text-slate-900 tracking-tight">
            ₹25,390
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
