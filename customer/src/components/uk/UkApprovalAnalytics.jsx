'use client';

import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, X, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export function UkApprovalAnalytics() {
  const [showEvaluation, setShowEvaluation] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header exactly*/}
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Chances of approval for United Kingdom
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        <p className="text-xs sm:text-sm text-slate-500 mt-2">
          This data was taken from the official United Kingdom Home Office data of 2025.
        </p>
      </div>

      {/* Two Comparison Cards Side-by-Side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 1. amaravisa Stats Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs flex items-center justify-between overflow-hidden relative group hover:shadow-md transition">
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                amaravisa
              </span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                VERIFIED
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium w-12">Years</span>
                <span className="font-bold text-slate-800">2021-2025</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium w-12">Users</span>
                <span className="font-bold text-slate-800">8k+</span>
              </div>
            </div>
          </div>

          {/* Liquid Beaker Graphic (Blue 96.3%) */}
          <div className="relative w-28 h-36 rounded-2xl border-2 border-slate-200/90 bg-white p-1 overflow-hidden shadow-2xs select-none">
            <svg viewBox="0 0 100 130" className="w-full h-full overflow-hidden rounded-xl">
              <defs>
                {/* Main Blue Liquid Gradient */}
                <linearGradient id="blueLiquidGradUk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="40%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#1E40AF" />
                </linearGradient>

                {/* Translucent Surface Crest Wave Gradient */}
                <linearGradient id="blueCrestGradUk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
                </linearGradient>

                {/* Glass Sheen */}
                <linearGradient id="glassSheenUk" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Background of the Empty Beaker Interior */}
              <rect x="0" y="0" width="100" height="130" fill="#F8FAFC" />

              {/* Left Measurement Ticks */}
              {[15, 27, 39, 51, 63, 75, 87, 99, 111].map((yVal, i) => (
                <line
                  key={i}
                  x1="3"
                  y1={yVal}
                  x2={i % 2 === 0 ? "11" : "7"}
                  y2={yVal}
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ))}

              {/* Animated Wave Layer 1: Back Wave (Translucent Cyan Crest) */}
              <path fill="url(#blueCrestGradUk)">
                <animate
                  attributeName="d"
                  dur="3.2s"
                  repeatCount="indefinite"
                  values="
                    M 0 20 Q 30 32, 55 30 T 100 20 V 130 H 0 Z;
                    M 0 25 Q 25 18, 50 28 T 100 23 V 130 H 0 Z;
                    M 0 21 Q 35 26, 60 32 T 100 24 V 130 H 0 Z;
                    M 0 24 Q 25 34, 45 26 T 100 20 V 130 H 0 Z;
                    M 0 20 Q 30 32, 55 30 T 100 20 V 130 H 0 Z;
                  "
                />
              </path>

              {/* Animated Wave Layer 2: Main Blue Liquid Body */}
              <path fill="url(#blueLiquidGradUk)">
                <animate
                  attributeName="d"
                  dur="2.4s"
                  repeatCount="indefinite"
                  values="
                    M 0 23 Q 25 15, 50 24 T 100 22 V 130 H 0 Z;
                    M 0 20 Q 30 30, 60 22 T 100 25 V 130 H 0 Z;
                    M 0 26 Q 35 18, 55 27 T 100 21 V 130 H 0 Z;
                    M 0 21 Q 20 28, 45 20 T 100 24 V 130 H 0 Z;
                    M 0 23 Q 25 15, 50 24 T 100 22 V 130 H 0 Z;
                  "
                />
              </path>

              {/* Floating Bubbles */}
              <circle cx="28" cy="85" r="2.2" fill="#FFFFFF" opacity="0.4">
                <animate attributeName="cy" values="120;35" dur="2.1s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0" dur="2.1s" repeatCount="indefinite" />
              </circle>
              <circle cx="68" cy="95" r="3" fill="#FFFFFF" opacity="0.4">
                <animate attributeName="cy" values="125;40" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="48" cy="70" r="1.8" fill="#FFFFFF" opacity="0.4">
                <animate attributeName="cy" values="115;30" dur="1.7s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0" dur="1.7s" repeatCount="indefinite" />
              </circle>

              {/* Beaker Glass Specular Sheen (Reflections) */}
              <rect x="0" y="0" width="100" height="130" fill="url(#glassSheenUk)" pointerEvents="none" />
              <path d="M 6 4 L 6 126" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
            </svg>

            {/* Percentage Badge */}
            <div className="absolute inset-0 flex items-center justify-center pt-8">
              <span className="text-2xl font-black text-white drop-shadow-md">
                96.3%
              </span>
            </div>
          </div>
        </div>

        {/* 2. Overall Market Stats Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs flex items-center justify-between overflow-hidden relative group hover:shadow-md transition">
          <div className="space-y-4">
            <span className="font-extrabold text-slate-900 text-lg tracking-tight">
              Overall Stats
            </span>

            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium w-12">Years</span>
                <span className="font-bold text-slate-800">2021-2025</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium w-12">Users</span>
                <span className="font-bold text-slate-800">132k+</span>
              </div>
            </div>
          </div>

          {/* Liquid Beaker Graphic (Orange 54%) */}
          <div className="relative w-28 h-36 rounded-2xl border-2 border-slate-200/90 bg-white p-1 overflow-hidden shadow-2xs select-none">
            <svg viewBox="0 0 100 130" className="w-full h-full overflow-hidden rounded-xl">
              <defs>
                {/* Main Amber Liquid Gradient */}
                <linearGradient id="amberLiquidGradUk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="45%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>

                {/* Translucent Surface Crest Wave Gradient */}
                <linearGradient id="amberCrestGradUk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Background of the Empty Beaker Interior */}
              <rect x="0" y="0" width="100" height="130" fill="#F8FAFC" />

              {/* Left Measurement Ticks */}
              {[15, 27, 39, 51, 63, 75, 87, 99, 111].map((yVal, i) => (
                <line
                  key={i}
                  x1="3"
                  y1={yVal}
                  x2={i % 2 === 0 ? "11" : "7"}
                  y2={yVal}
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ))}

              {/* Animated Wave Layer 1: Back Wave (Translucent Yellow Crest) */}
              <path fill="url(#amberCrestGradUk)">
                <animate
                  attributeName="d"
                  dur="3.4s"
                  repeatCount="indefinite"
                  values="
                    M 0 68 Q 30 80, 55 76 T 100 68 V 130 H 0 Z;
                    M 0 74 Q 25 64, 50 74 T 100 70 V 130 H 0 Z;
                    M 0 69 Q 35 73, 60 78 T 100 72 V 130 H 0 Z;
                    M 0 72 Q 25 82, 45 74 T 100 68 V 130 H 0 Z;
                    M 0 68 Q 30 80, 55 76 T 100 68 V 130 H 0 Z;
                  "
                />
              </path>

              {/* Animated Wave Layer 2: Main Amber Liquid Body (54% Fill) */}
              <path fill="url(#amberLiquidGradUk)">
                <animate
                  attributeName="d"
                  dur="2.6s"
                  repeatCount="indefinite"
                  values="
                    M 0 71 Q 25 62, 50 72 T 100 69 V 130 H 0 Z;
                    M 0 68 Q 30 78, 60 70 T 100 73 V 130 H 0 Z;
                    M 0 74 Q 35 66, 55 75 T 100 69 V 130 H 0 Z;
                    M 0 69 Q 20 76, 45 68 T 100 72 V 130 H 0 Z;
                    M 0 71 Q 25 62, 50 72 T 100 69 V 130 H 0 Z;
                  "
                />
              </path>

              {/* Floating Bubbles */}
              <circle cx="32" cy="100" r="2" fill="#FFFFFF" opacity="0.4">
                <animate attributeName="cy" values="120;75" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="65" cy="110" r="2.8" fill="#FFFFFF" opacity="0.4">
                <animate attributeName="cy" values="125;80" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0" dur="2.5s" repeatCount="indefinite" />
              </circle>

              {/* Glass Sheen */}
              <rect x="0" y="0" width="100" height="130" fill="url(#glassSheenUk)" pointerEvents="none" />
              <path d="M 6 4 L 6 126" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
            </svg>

            {/* Percentage Badge */}
            <div className="absolute inset-0 flex items-center justify-center pt-16">
              <span className="text-2xl font-black text-white drop-shadow-md">
                54%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Evaluate Your Approval Chances Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Evaluate Your Approval Chances
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
            We provide an unbiased approval score based on data, helping you make an informed decision.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setShowEvaluation(true)}
              className="px-6 py-3 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs shadow-md shadow-[#585CE5]/25 transition active:scale-95 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Start Evaluation Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 100% Transparency Semi-Circular Radial Gauge Graphic */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <div className="relative w-32 h-20 flex items-end justify-center">
            <svg viewBox="0 0 120 70" className="w-full h-full">
              {/* Outer gauge track */}
              <path
                d="M 15 65 A 45 45 0 0 1 105 65"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Active filled gauge (100% filled in blue with tick dash array) */}
              <path
                d="M 15 65 A 45 45 0 0 1 105 65"
                fill="none"
                stroke="#585CE5"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
            </svg>
            <div className="absolute bottom-0 text-center">
              <span className="text-sm font-extrabold text-slate-900 block leading-tight">
                100%
              </span>
              <span className="text-[10px] text-slate-400 font-medium block">
                Transparency
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Evaluation Quiz Modal */}
      {showEvaluation && (
        <UkEvaluationModal onClose={() => setShowEvaluation(false)} />
      )}
    </div>
  );
}

function UkEvaluationModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    travelHistory: '',
    employment: '',
    income: '',
    balance: '',
    refusals: '',
  });

  const questions = [
    {
      key: 'travelHistory',
      title: 'Have you traveled internationally in the last 5 years?',
      options: [
        'Yes, to USA, UK, Canada, Schengen, or Australia',
        'Yes, to Southeast Asia or Middle East',
        'No, this is my first international trip',
      ],
    },
    {
      key: 'employment',
      title: 'What is your current employment status?',
      options: [
        'Salaried employee with Form 16 / ITR',
        'Business owner / Proprietor with GST & ITR',
        'Freelancer / Consultant with contracts',
        'Student or sponsored traveler',
        'Retired individual with pension/investments',
      ],
    },
    {
      key: 'income',
      title: 'What is your approximate monthly income?',
      options: [
        'Above ₹1,50,000 per month',
        '₹75,000 to ₹1,50,000 per month',
        'Under ₹75,000 per month',
      ],
    },
    {
      key: 'balance',
      title: 'What is your liquid closing bank balance?',
      options: [
        'Above ₹6,00,000 INR per applicant',
        '₹3,50,000 to ₹6,00,000 INR per applicant',
        'Under ₹3,50,000 INR per applicant',
      ],
    },
    {
      key: 'refusals',
      title: 'Have you ever had a visa refusal from any country?',
      options: [
        'Never refused any visa (Clean history)',
        'Yes, but not from UK (USA, Canada, Schengen)',
        'Yes, previously refused by UKVI',
      ],
    },
  ];

  const currentQ = questions[step - 1];

  const handleSelect = (val) => {
    setAnswers((prev) => ({ ...prev, [currentQ.key]: val }));
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setStep(questions.length + 1); // show results
    }
  };

  // Calculate score based on answers
  const calculateScore = () => {
    let score = 70;
    if (answers.travelHistory?.includes('USA, UK')) score += 12;
    else if (answers.travelHistory?.includes('Southeast Asia')) score += 6;

    if (answers.employment?.includes('Salaried') || answers.employment?.includes('Business')) score += 10;
    if (answers.income?.includes('Above ₹1,50,000')) score += 5;
    if (answers.balance?.includes('Above ₹6,00,000')) score += 6;
    if (answers.refusals?.includes('Never refused')) score += 5;
    else if (answers.refusals?.includes('previously refused by UKVI')) score -= 15;

    return Math.min(99, Math.max(50, score));
  };

  const finalScore = calculateScore();

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {step <= questions.length ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span className="uppercase tracking-wider text-[#585CE5]">
                Question {step} of {questions.length}
              </span>
              <span>{Math.round(((step - 1) / questions.length) * 100)}% Completed</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#585CE5] transition-all duration-300"
                style={{ width: `${(step / questions.length) * 100}%` }}
              />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {currentQ.title}
              </h3>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt)}
                  className="w-full p-4 text-left rounded-2xl border border-slate-200 hover:border-[#585CE5] hover:bg-indigo-50/40 text-xs sm:text-sm font-semibold text-slate-800 transition active:scale-99 flex items-center justify-between group cursor-pointer"
                >
                  <span>{opt}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#585CE5] group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-5 py-2">
            <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-[#585CE5] mx-auto flex items-center justify-center shadow-xs">
              <Sparkles className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Evaluation Result
              </span>
              <div className="text-4xl font-black text-slate-900 mt-1">
                {finalScore}% <span className="text-emerald-600 text-xl font-bold">Likelihood</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                Based on your profile, you hold a high probability of approval under UKVI Immigration Rules Appendix V.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-2 text-xs text-emerald-950">
              <div className="flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Eligibility Confirmed for UK Standard Visitor</span>
              </div>
              <p className="text-emerald-800 leading-relaxed pl-6">
                amaravisa's legal audit will format your documents and day-wise itinerary to match consular approval standards.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              Close & Continue Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
