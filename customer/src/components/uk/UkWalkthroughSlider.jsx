'use client';

import React, { useState, useEffect, useRef } from 'react';
import { UK_DATA } from '@/data/destinations/uk';
import { Check, ChevronLeft, ChevronRight, Sparkles, Calendar, ShieldCheck, CheckCircle2, Search, ArrowRight } from 'lucide-react';

export function UkWalkthroughSlider({ onApply }) {
  const { walkthroughSteps } = UK_DATA;
  const [currentStep, setCurrentStep] = useState(0); // 0 to 4
  const [qCarouselIndex, setQCarouselIndex] = useState(0); // for Step 3 cards
  const [step1CheckedCount, setStep1CheckedCount] = useState(0); // for Step 1 staggered checks
  const [step4Detected, setStep4Detected] = useState(false); // for Step 4 radar lock
  const [step5Stamped, setStep5Stamped] = useState(false); // for Step 5 stamp animation
  const containerRef = useRef(null);

  // STEP 1 ANIMATION: Sequential staggered appearance of checklist marks
  useEffect(() => {
    if (currentStep === 0) {
      setStep1CheckedCount(0);
      const timers = [];
      for (let i = 1; i <= 5; i++) {
        timers.push(
          setTimeout(() => {
            setStep1CheckedCount(i);
          }, i * 350)
        );
      }
      return () => timers.forEach(clearTimeout);
    }
  }, [currentStep]);

  // STEP 3 ANIMATION: Auto-rotate question cards smoothly
  useEffect(() => {
    if (currentStep === 2) {
      const qInterval = setInterval(() => {
        setQCarouselIndex((prev) => (prev + 1) % 3);
      }, 2600);
      return () => clearInterval(qInterval);
    }
  }, [currentStep]);

  // STEP 4 ANIMATION: Radar scanner sweeps and locks onto Thursday 05
  useEffect(() => {
    if (currentStep === 3) {
      setStep4Detected(false);
      const timer = setTimeout(() => {
        setStep4Detected(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  // STEP 5 ANIMATION: Stamping slam effect on entry
  useEffect(() => {
    if (currentStep === 4) {
      setStep5Stamped(false);
      const timer = setTimeout(() => {
        setStep5Stamped(true);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < walkthroughSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else if (onApply) {
      onApply();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const stepData = walkthroughSteps[currentStep];

  // Calculate top ruler bead position (approx 16%, 33%, 50%, 67%, 84%)
  const beadPositions = [16, 33, 50, 67, 84];
  const beadLeft = beadPositions[currentStep] || 50;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          How to Get a UK Visa on amaravisa
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Walkthrough Card Container */}
      <div
        ref={containerRef}
        className="rounded-3xl border border-slate-200/90 bg-white shadow-sm overflow-hidden p-6 sm:p-8 flex flex-col justify-between min-h-[520px] relative transition-all"
      >
        {/* 1. TOP TICK-MARK RULER TRACK WITH SMOOTH SLIDING BEAD */}
        <div className="relative w-full py-4 mb-4 select-none">
          {/* Horizontal Axis Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-200 -translate-y-1/2" />

          {/* Tick Marks (37 tick marks) */}
          <div className="flex items-center justify-between w-full px-2">
            {Array.from({ length: 37 }).map((_, i) => (
              <div
                key={i}
                className={`w-px transition-colors ${
                  i % 4 === 0 ? 'h-4 bg-slate-400' : 'h-2 bg-slate-200'
                }`}
              />
            ))}
          </div>

          {/* Sliding Capsule Bead ("Step 1", "Step 2", etc.) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-700 ease-out z-10"
            style={{ left: `${beadLeft}%` }}
          >
            <div className="px-3.5 py-1 rounded-full bg-white border-2 border-[#585CE5] text-[#585CE5] text-[11px] font-black shadow-md shadow-indigo-500/20 whitespace-nowrap flex items-center gap-1.5 animate-in zoom-in-90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#585CE5] animate-ping" />
              <span>{stepData.badge}</span>
            </div>
          </div>
        </div>

        {/* 2. SLIDE CONTENT AREA WITH UNIQUE PER-STEP ANIMATIONS */}
        <div className="my-auto py-4 text-center space-y-6">
          
          {/* Step Title & Subtitle */}
          <div className="max-w-md mx-auto space-y-1.5 transition-all duration-300">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {stepData.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {stepData.subtitle}
            </p>
          </div>

          {/* ============================================================ */}
          {/* STEP 1: PERSONALIZED CHECKLIST - STAGGERED APPEARANCE       */}
          {/* ============================================================ */}
          {currentStep === 0 && (
            <div className="max-w-xs mx-auto rounded-3xl bg-slate-50/70 border border-slate-200/90 shadow-sm p-6 text-left space-y-3.5 select-none relative overflow-hidden">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center justify-between">
                <span>Required Documents</span>
                <span className="text-[#585CE5] font-mono">{step1CheckedCount}/5 verified</span>
              </div>

              {stepData.checklist.map((item, idx) => {
                const isChecked = idx < step1CheckedCount;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 transition-all duration-500 transform ${
                      isChecked
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-25 -translate-x-2'
                    }`}
                  >
                    {/* Checkmark Circle with Pop Animation */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isChecked
                          ? 'bg-emerald-500 text-white shadow-sm scale-100 ring-2 ring-emerald-200'
                          : 'bg-slate-200 text-transparent scale-90'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>

                    <span
                      className={`text-sm font-semibold transition-colors duration-300 ${
                        isChecked ? 'text-slate-900 font-bold' : 'text-slate-400'
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 2: OCR DOCUMENT EXTRACTION - LASER SCANNER LINE        */}
          {/* ============================================================ */}
          {currentStep === 1 && (
            <div className="max-w-xs mx-auto rounded-3xl bg-white border border-slate-200 shadow-md p-6 text-left relative overflow-hidden select-none">
              {/* Animated Laser Scanning Beam */}
              <div
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#585CE5] to-transparent shadow-[0_0_12px_#585CE5] z-30 pointer-events-none"
                style={{
                  animation: 'scannerMove 2.4s ease-in-out infinite alternate',
                }}
              />

              {/* Passport Header Preview */}
              <div className="flex items-start gap-4 mb-4 relative z-10">
                {/* Avatar with Facial Recognition Corner Brackets */}
                <div className="relative w-14 h-16 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-500 text-xs font-bold shrink-0 overflow-hidden">
                  <span className="text-2xl">👤</span>
                  {/* Glowing Face Mesh Box */}
                  <div className="absolute inset-1.5 border border-dashed border-[#585CE5] rounded-md animate-pulse opacity-75" />
                </div>

                <div className="space-y-1 text-xs flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-slate-400">PASSPORT NO</span>
                    <span className="text-[10px] font-mono font-bold text-slate-800">Z8472910</span>
                  </div>
                  <div className="font-extrabold text-slate-900 tracking-wider text-sm">JOHN DOE</div>
                  <div className="text-[11px] text-slate-500 font-medium">MALE · 06.01.2000</div>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 mt-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>OCR Verified 100%</span>
                  </div>
                </div>
              </div>

              {/* MRZ Machine Readable Code with Digital Glow */}
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-[9.5px] text-emerald-400 tracking-widest break-all space-y-1 relative z-10 shadow-inner">
                <div className="opacity-80">P&lt;INDDOE&lt;&lt;JOHN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
                <div className="text-cyan-300 font-bold">Z8472910&lt;4IND0001064M3001068&lt;&lt;&lt;&lt;&lt;</div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 3: SUBMIT APPLICATION FORM - 3D QUESTION CARDS         */}
          {/* ============================================================ */}
          {currentStep === 2 && (
            <div className="relative max-w-xl mx-auto py-2">
              <div className="flex items-center justify-center gap-3 sm:gap-4 px-2">
                {stepData.questions.map((q, idx) => {
                  const isCenter = idx === qCarouselIndex;

                  return (
                    <div
                      key={q.id}
                      onClick={() => setQCarouselIndex(idx)}
                      className={`w-[170px] sm:w-[200px] rounded-2xl bg-white border p-4 text-left transition-all duration-500 cursor-pointer select-none ${
                        isCenter
                          ? 'border-[#585CE5] shadow-xl scale-105 z-20 ring-2 ring-[#585CE5]/20 opacity-100'
                          : 'border-slate-200 shadow-2xs scale-90 z-10 opacity-50 blur-[0.5px]'
                      }`}
                    >
                      <span className="text-[10px] font-bold text-slate-400 block mb-1">
                        {q.label}
                      </span>
                      <p className="text-xs font-semibold text-slate-800 leading-snug min-h-[44px]">
                        {q.question}
                      </p>

                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          className={`w-full py-1.5 rounded-lg text-xs font-bold transition duration-200 ${
                            q.defaultAnswer === 'Yes' && isCenter
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          className={`w-full py-1.5 rounded-lg text-xs font-bold transition duration-200 ${
                            q.defaultAnswer === 'No' && isCenter
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          No
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Mini Pagination Indicators */}
              <div className="flex items-center justify-center gap-1.5 mt-4">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setQCarouselIndex(i)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      qCarouselIndex === i ? 'w-6 bg-[#585CE5]' : 'w-2 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 4: APPOINTMENT DETECTOR - RADAR SCANNING LOCK ON       */}
          {/* ============================================================ */}
          {currentStep === 3 && (
            <div className="max-w-md mx-auto rounded-3xl bg-white border border-slate-200 shadow-md p-6 text-left space-y-4 select-none">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#585CE5]" />
                  <span className="text-sm font-bold text-slate-900">March, 2025</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>Appointment Detector Active</span>
                </div>
              </div>

              {/* 7-day strip */}
              <div className="grid grid-cols-7 gap-2 text-center">
                {stepData.calendar.days.map((d, idx) => {
                  const isDetectedDay = d.date === '05';
                  return (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-2xl text-xs font-semibold flex flex-col items-center justify-center transition-all duration-500 ${
                        isDetectedDay && step4Detected
                          ? 'bg-[#585CE5] text-white shadow-lg ring-4 ring-[#585CE5]/25 scale-105'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="text-[10px] opacity-75">{d.dayName}</span>
                      <span className="text-sm font-bold mt-0.5">{d.date}</span>
                    </div>
                  );
                })}
              </div>

              {/* Detection Notification Banner */}
              <div
                className={`p-3 rounded-2xl border transition-all duration-500 flex items-center justify-center gap-2 text-xs font-bold ${
                  step4Detected
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 animate-in zoom-in-95'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {step4Detected ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>✓ Earliest Appointment Locked: Thursday, March 5th</span>
                  </>
                ) : (
                  <span className="animate-pulse">Scanning consular slot queues...</span>
                )}
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 5: OFFICIAL VISA APPROVED STAMP - SLAM IMPACT         */}
          {/* ============================================================ */}
          {currentStep === 4 && (
            <div className="py-4 flex flex-col items-center justify-center select-none">
              <div
                className={`transition-all duration-700 ease-out transform ${
                  step5Stamped
                    ? 'scale-100 rotate-[-8deg] opacity-100 drop-shadow-2xl'
                    : 'scale-150 rotate-[-25deg] opacity-0'
                }`}
              >
                {/* High-Fidelity Consular Stamp Graphic*/}
                <div className="relative w-44 h-44 rounded-full border-4 border-dashed border-[#585CE5] p-2 flex flex-col items-center justify-center bg-white shadow-xl">
                  {/* Inner Ring */}
                  <div className="w-full h-full rounded-full border-2 border-[#585CE5] flex flex-col items-center justify-center p-3 relative">
                    {/* Ring Stars */}
                    <div className="text-[10px] tracking-widest text-[#585CE5] font-black uppercase">
                      ★★★★★★★★
                    </div>
                    {/* Central Approved Box */}
                    <div className="my-1 px-3 py-1 border-2 border-[#585CE5] rounded-md text-base sm:text-lg font-black tracking-widest text-[#585CE5]">
                      APPROVED
                    </div>
                    <span className="text-[8.5px] font-bold text-[#585CE5] tracking-wider uppercase">
                      UKVI GRANTED
                    </span>
                    <div className="text-[10px] tracking-widest text-[#585CE5] font-black uppercase">
                      ★★★★★★★★
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`mt-4 text-center space-y-1 transition-opacity duration-700 delay-300 ${
                  step5Stamped ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Digital E-Visa Ready for Travel</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* 3. FOOTER NAVIGATION CONTROLS */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5">
            {walkthroughSteps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentStep(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentStep === i ? 'w-6 bg-[#585CE5]' : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
                aria-label={`Go to step ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <span>{currentStep === walkthroughSteps.length - 1 ? 'Start Application' : 'Next Step'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Embedded CSS Keyframes for scanner animation */}
      <style jsx>{`
        @keyframes scannerMove {
          0% {
            top: 10%;
          }
          100% {
            top: 85%;
          }
        }
      `}</style>
    </div>
  );
}
