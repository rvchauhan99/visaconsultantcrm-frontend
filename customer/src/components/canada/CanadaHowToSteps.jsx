'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

export function CanadaHowToSteps() {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    {
      id: 1,
      badge: 'Step 1',
      title: 'Get a Personalized Checklist',
      subtitle: 'Answer a few questions and get the exact document list needed for your application.',
      checklist: [
        'Passport',
        'Aadhar Card',
        'Personal ITRs',
        'Bank Statements',
        'Pay Slips'
      ]
    },
    {
      id: 2,
      badge: 'Step 2',
      title: 'Expert Verification & Form Filing',
      subtitle: 'Our IRCC-trained experts audit your paperwork and file official forms IMM 5257 & IMM 5645.',
      checklist: [
        '100% Error-Free Form IMM 5257 Verification',
        'Financial Sufficiency Calculation',
        'Personalized Travel Itinerary & Cover Letter',
        'VFS Appointment Slot Confirmation'
      ]
    },
    {
      id: 3,
      badge: 'Step 3',
      title: 'Biometrics & Passport Stamping',
      subtitle: 'Visit VFS Global for finger-scanning and receive your stamped passport securely at your home.',
      checklist: [
        'Hassle-free Biometrics at nearest VFS center',
        'Real-time IRCC Tracking Updates',
        'Pre-vetted High Commission Approval',
        '10-Year Multiple Entry Visa Sticker Delivered'
      ]
    }
  ];

  const current = steps.find(s => s.id === currentStep) || steps[0];

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleNext = () => {
    if (currentStep < steps.length) setCurrentStep(currentStep + 1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          How to Get a Canada Visa on amaravisa
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Container Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between min-h-[440px] space-y-8">
        {/* Top Interactive Ruler / Slider */}
        <div className="w-full relative px-4">
          {/* Ticks Line */}
          <div className="relative h-12 flex items-center justify-between">
            {/* Horizontal Track Line with Tick Pattern */}
            <div className="absolute inset-x-0 h-1 bg-slate-100 rounded-full flex items-center justify-between px-2">
              {Array.from({ length: 41 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-0.5 ${i % 5 === 0 ? 'h-3 bg-slate-300' : 'h-1.5 bg-slate-200'}`} 
                />
              ))}
            </div>

            {/* Step 1 Pin */}
            <div 
              onClick={() => setCurrentStep(1)} 
              className="relative z-10 cursor-pointer flex flex-col items-center"
              style={{ left: '10%' }}
            >
              <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                currentStep === 1 
                  ? 'bg-slate-800 border-white ring-4 ring-slate-200 scale-125' 
                  : 'bg-slate-300 border-white hover:bg-slate-400'
              }`} />
              {currentStep === 1 && (
                <span className="absolute top-6 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold border border-slate-200 shadow-sm animate-in fade-in duration-200 whitespace-nowrap">
                  Step 1
                </span>
              )}
            </div>

            {/* Step 2 Pin */}
            <div 
              onClick={() => setCurrentStep(2)} 
              className="relative z-10 cursor-pointer flex flex-col items-center"
              style={{ left: '50%' }}
            >
              <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                currentStep === 2 
                  ? 'bg-slate-800 border-white ring-4 ring-slate-200 scale-125' 
                  : 'bg-slate-300 border-white hover:bg-slate-400'
              }`} />
              {currentStep === 2 && (
                <span className="absolute top-6 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold border border-slate-200 shadow-sm animate-in fade-in duration-200 whitespace-nowrap">
                  Step 2
                </span>
              )}
            </div>

            {/* Step 3 Pin */}
            <div 
              onClick={() => setCurrentStep(3)} 
              className="relative z-10 cursor-pointer flex flex-col items-center"
              style={{ left: '85%' }}
            >
              <div className={`w-4 h-4 rounded-full border-2 transition-all ${
                currentStep === 3 
                  ? 'bg-slate-800 border-white ring-4 ring-slate-200 scale-125' 
                  : 'bg-slate-300 border-white hover:bg-slate-400'
              }`} />
              {currentStep === 3 && (
                <span className="absolute top-6 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[11px] font-bold border border-slate-200 shadow-sm animate-in fade-in duration-200 whitespace-nowrap">
                  Step 3
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center Content with Smooth Transition */}
        <div key={current.id} className="text-center space-y-4 max-w-lg mx-auto py-2 animate-in fade-in duration-300">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {current.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            {current.subtitle}
          </p>

          {/* Inner Checklist Card */}
          <div className="mt-6 inline-block text-left p-4 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-100 shadow-sm w-full sm:w-auto sm:min-w-[280px] max-w-full">
            <div className="space-y-3">
              {current.checklist.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition ${
              currentStep === 1
                ? 'text-slate-300 bg-slate-100/60 cursor-not-allowed'
                : 'text-slate-700 bg-slate-100 hover:bg-slate-200 active:scale-95 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentStep === steps.length}
            className={`inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold transition ${
              currentStep === steps.length
                ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
                : 'text-white bg-slate-900 hover:bg-black active:scale-95 shadow-md cursor-pointer'
            }`}
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
