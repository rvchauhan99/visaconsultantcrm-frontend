'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { NewZealandHero } from './NewZealandHero';
import { NewZealandStickyCard } from './NewZealandStickyCard';
import { NewZealandVisaInfo } from './NewZealandVisaInfo';
import { NewZealandRequirements } from './NewZealandRequirements';
import { NewZealandPartners } from './NewZealandPartners';
import { NewZealandProcessSteps } from './NewZealandProcessSteps';
import { NewZealandApprovalGauge } from './NewZealandApprovalGauge';
import { NewZealandStatisticsChart } from './NewZealandStatisticsChart';
import { NewZealandRejectionReasons } from './NewZealandRejectionReasons';
import { NewZealandFaqSection } from './NewZealandFaqSection';
import { NewZealandReviews } from './NewZealandReviews';
import { NewZealandNearbyMap } from './NewZealandNearbyMap';
import { NewZealandEditorialReview } from './NewZealandEditorialReview';
import { NewZealandFloatingExpert } from './NewZealandFloatingExpert';

export function NewZealandPageView() {
  const router = useRouter();

  const handleStartApplication = () => {
    router.push('/new-zealand/apply');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20 selection:bg-[#585CE5] selection:text-white">
      {/* 1. Hero Section */}
      <NewZealandHero guaranteeDate="03 Nov 2026" />

      {/* 2. Main Two-Column Container */}
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative">
          {/* Left Column (65% width) */}
          <div className="w-full lg:w-[65%] space-y-16">
            {/* Social Proof + 5-Metric Specs + Guaranteed Date Timeline */}
            <NewZealandVisaInfo guaranteeDate="3 Nov 2026 at 12:50 PM" />

            {/* Required Documents (Pills: Photo, Passport, Bank Statement, ITR) */}
            <NewZealandRequirements />

            {/* Partners We Work With (IATA, Tourism NZ, Air NZ) */}
            <NewZealandPartners />

            {/* How New Zealand Visa Process Works (4-Step Timeline with Sub-Events & Guarantees) */}
            <NewZealandProcessSteps />

            {/* Want to know if your Visa will be approved? (100% Radial Gauge + 6-Question Quiz) */}
            <NewZealandApprovalGauge />

            {/* Statistics on New Zealand Visa (Turnaround Graph + Rating) */}
            <NewZealandStatisticsChart />

            {/* Rejection Factors & amaravisa Mitigations */}
            <NewZealandRejectionReasons />

            {/* FAQs with Smart AI Search & Category Filter Pills */}
            <NewZealandFaqSection />

            {/* Customer Reviews & Laurel Rating Banner */}
            <NewZealandReviews />

            {/* Nearby Countries / Map of New Zealand */}
            <NewZealandNearbyMap />

            {/* How We Reviewed This Page (Official INZ Sourcing Citations) */}
            <NewZealandEditorialReview />
          </div>

          {/* Right Column (Sticky Application Card ~35% width) */}
          <div className="w-full lg:w-[35%] lg:sticky lg:top-24">
            <NewZealandStickyCard onStartApplication={handleStartApplication} />
          </div>
        </div>
      </div>

      {/* 3. Floating Bottom-Right Expert Pill */}
      <NewZealandFloatingExpert />

      {/* 4. Mobile Sticky Bottom Bar (Visible on mobile screens) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between shadow-2xl">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Visa by 03 Nov</span>
          </div>
          <span className="text-lg font-black text-slate-900 tracking-tight">
            ₹24,550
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
