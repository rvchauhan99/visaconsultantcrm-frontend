'use client';

import React from 'react';

export default function VisaProcessSection({ onCheckEligibility, deliveryDate = '8th Jan, 4:14 pm', submissionDate = '24th Nov, 4:38 pm' }) {
  return (
    <section 
      id="visa-process" 
      className="max-w-[1440px] mx-auto my-8 sm:my-14 lg:my-20 px-4 sm:px-6 lg:px-9"
    >
      {/* Section Heading */}
      <h2 
        className="text-center lg:text-left text-3xl sm:text-4xl lg:text-[clamp(2rem,4.2vw,3.6rem)] font-semibold text-[#111827] tracking-tight mb-8 sm:mb-12 lg:mb-6 pl-0 lg:pl-1"
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
      >
        The visa process
      </h2>

      {/* Desktop Process Track Graphic - 100% UNTOUCHED (lg:flex) */}
      <div className="hidden lg:flex w-full relative justify-center py-2.5">
        <img
          src="/images/visa_process_roadmap.png"
          alt="The visa process: 1. Provide documents, 2. amaravisa thoroughly review everything, 3. Submit application to embassy, 4. Visa delivered on time"
          className="w-full max-w-[1360px] min-w-[920px] h-auto block object-contain"
        />
      </div>

      {/* Mobile Vertical Alternating Timeline (< lg)*/}
      <div className="block lg:hidden w-full max-w-[390px] mx-auto py-2 px-2">
        {/* Step 1: Provide documents (Left) */}
        <div className="relative flex items-start pb-8">
          {/* Continuous vertical line from Node 1 down to bottom of Step 1 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[18px] bottom-0 w-[3px] bg-[#4a44f2]" />

          {/* Node 1 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[18px] -translate-y-1/2 z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-[#4a44f2] ring-4 ring-white shadow-xs" />
          </div>

          {/* Left Column (Content) */}
          <div className="w-1/2 pr-6 text-left">
            <span className="text-xl sm:text-2xl font-bold text-[#111827] block leading-none">
              1
            </span>
            <h3 className="text-[15px] sm:text-base font-bold text-[#111827] mt-1.5 leading-snug">
              Provide documents
            </h3>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5 leading-normal">
              to submit application
            </p>
            <p className="text-xs text-gray-400 font-medium mt-1">
              {submissionDate}
            </p>
          </div>

          {/* Right Column (Empty) */}
          <div className="w-1/2 pl-6" />
        </div>

        {/* Step 2: amaravisa thoroughly reviews everything (Right) */}
        <div className="relative flex items-start pb-8">
          {/* Continuous vertical line passing through Step 2 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-[#4a44f2]" />

          {/* Node 2 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[18px] -translate-y-1/2 z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-[#4a44f2] ring-4 ring-white shadow-xs" />
          </div>

          {/* Left Column (Empty) */}
          <div className="w-1/2 pr-6" />

          {/* Right Column (Content) */}
          <div className="w-1/2 pl-6 text-left">
            <span className="text-xl sm:text-2xl font-bold text-[#111827] block leading-none">
              2
            </span>
            <h3 className="text-[15px] sm:text-base font-bold text-[#111827] mt-1.5 leading-snug">
              amaravisa thoroughly reviews everything
            </h3>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5 leading-normal">
              No scope for error.
            </p>
          </div>
        </div>

        {/* Step 3: We submit application to the embassy (Left) */}
        <div className="relative flex items-start pb-8">
          {/* Continuous vertical line passing through Step 3 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-[#4a44f2]" />

          {/* Node 3 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[18px] -translate-y-1/2 z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-[#4a44f2] ring-4 ring-white shadow-xs" />
          </div>

          {/* Left Column (Content) */}
          <div className="w-1/2 pr-6 text-left">
            <span className="text-xl sm:text-2xl font-bold text-[#111827] block leading-none">
              3
            </span>
            <h3 className="text-[15px] sm:text-base font-bold text-[#111827] mt-1.5 leading-snug">
              We submit application to the embassy
            </h3>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5 leading-normal">
              We follow up to provide constant updates
            </p>
          </div>

          {/* Right Column (Empty) */}
          <div className="w-1/2 pl-6" />
        </div>

        {/* Step 4: Visa delivered on time (Right) */}
        <div className="relative flex items-start">
          {/* Continuous vertical line entering Step 4 and terminating at Node 4 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[18px] w-[3px] bg-[#4a44f2]" />

          {/* Node 4 (End of Timeline) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[18px] -translate-y-1/2 z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-[#4a44f2] ring-4 ring-white shadow-xs" />
          </div>

          {/* Left Column (Empty) */}
          <div className="w-1/2 pr-6" />

          {/* Right Column (Content) */}
          <div className="w-1/2 pl-6 text-left">
            <span className="text-xl sm:text-2xl font-bold text-[#111827] block leading-none">
              4
            </span>
            <h3 className="text-[15px] sm:text-base font-bold text-[#111827] mt-1.5 leading-snug">
              Visa delivered on time
            </h3>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5 leading-normal">
              or before time!
            </p>
            <p className="text-xs text-gray-400 font-medium mt-1">
              {deliveryDate}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
