'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { EvaluationModal } from './CanadaModals';

export function CanadaApprovalAnalytics() {
  const [showEvaluation, setShowEvaluation] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Chances of approval for Canada
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        <p className="text-xs sm:text-sm text-slate-500 mt-2">
          This data was taken from the official Canada Home Office data of 2025.
        </p>
      </div>

      {/* Two Comparison Cards Side-by-Side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 1. amaravisa Stats Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm flex items-center justify-between overflow-hidden relative group hover:shadow-md transition">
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
          <div className="relative w-28 h-36 rounded-2xl border-2 border-slate-200/90 bg-white p-1 overflow-hidden shadow-sm select-none">
            <svg viewBox="0 0 100 130" className="w-full h-full overflow-hidden rounded-xl">
              <defs>
                {/* Main Blue Liquid Gradient */}
                <linearGradient id="blueLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="40%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#1E40AF" />
                </linearGradient>

                {/* Translucent Surface Crest Wave Gradient */}
                <linearGradient id="blueCrestGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
                </linearGradient>

                {/* Glass Sheen */}
                <linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="1">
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
              <path fill="url(#blueCrestGrad)">
                <animate
                  attributeName="d"
                  dur="3.2s"
                  repeatCount="indefinite"
                  values="
                    M 0 20 Q 30 32, 55 30 T 100 20 V 130 H 0 Z;
                    M 0 25 Q 25 18, 50 28 T 100 23 V 130 H 0 Z;
                    M 0 21 Q 35 26, 60 32 T 100 24 V 130 H 0 Z;
                    M 0 24 Q 25 34, 45 26 T 100 20 V 130 H 0 Z;
                    M 0 20 Q 30 32, 55 30 T 100 20 V 130 H 0 Z
                  "
                />
              </path>

              {/* Animated Wave Layer 2: Front Liquid Body (Deep Rich Blue) */}
              <path fill="url(#blueLiquidGrad)">
                <animate
                  attributeName="d"
                  dur="2.5s"
                  repeatCount="indefinite"
                  values="
                    M 0 23 Q 25 18, 50 28 T 100 22 V 130 H 0 Z;
                    M 0 20 Q 35 32, 60 26 T 100 24 V 130 H 0 Z;
                    M 0 24 Q 25 32, 50 24 T 100 20 V 130 H 0 Z;
                    M 0 22 Q 40 20, 65 30 T 100 25 V 130 H 0 Z;
                    M 0 23 Q 25 18, 50 28 T 100 22 V 130 H 0 Z
                  "
                />
              </path>

              {/* Animated Rising Bubbles */}
              <circle cx="28" cy="110" r="1.5" fill="#ffffff" opacity="0.4">
                <animate attributeName="cy" values="110; 35" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 0.6; 0" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="72" cy="115" r="2" fill="#ffffff" opacity="0.3">
                <animate attributeName="cy" values="115; 32" dur="2.4s" begin="0.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 0.5; 0" dur="2.4s" begin="0.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="48" cy="120" r="1.2" fill="#ffffff" opacity="0.5">
                <animate attributeName="cy" values="120; 38" dur="3.5s" begin="1.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 0.7; 0" dur="3.5s" begin="1.4s" repeatCount="indefinite" />
              </circle>

              {/* Centered Bold 96.3% Text */}
              <text
                x="50"
                y="74"
                textAnchor="middle"
                fill="#ffffff"
                fontWeight="800"
                fontSize="15"
                fontFamily="system-ui, -apple-system, sans-serif"
                style={{ filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.3))' }}
              >
                96.3%
              </text>

              {/* Glass Reflection Highlight */}
              <rect x="0" y="0" width="100" height="130" fill="url(#glassSheen)" pointerEvents="none" />
            </svg>
          </div>
        </div>

        {/* 2. Overall Industry Stats Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm flex items-center justify-between overflow-hidden relative group hover:shadow-md transition">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 text-base">Overall Stats</h4>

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
          <div className="relative w-28 h-36 rounded-2xl border-2 border-slate-200/90 bg-white p-1 overflow-hidden shadow-sm select-none">
            <svg viewBox="0 0 100 130" className="w-full h-full overflow-hidden rounded-xl">
              <defs>
                {/* Main Amber Liquid Gradient */}
                <linearGradient id="amberLiquidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="40%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>

                {/* Translucent Surface Crest Wave Gradient */}
                <linearGradient id="amberCrestGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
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

              {/* Animated Wave Layer 1: Back Wave (Translucent Golden Crest) */}
              <path fill="url(#amberCrestGrad)">
                <animate
                  attributeName="d"
                  dur="3.4s"
                  repeatCount="indefinite"
                  values="
                    M 0 58 Q 30 70, 55 68 T 100 58 V 130 H 0 Z;
                    M 0 63 Q 25 56, 50 66 T 100 61 V 130 H 0 Z;
                    M 0 59 Q 35 64, 60 70 T 100 62 V 130 H 0 Z;
                    M 0 62 Q 25 72, 45 64 T 100 58 V 130 H 0 Z;
                    M 0 58 Q 30 70, 55 68 T 100 58 V 130 H 0 Z
                  "
                />
              </path>

              {/* Animated Wave Layer 2: Front Liquid Body (Deep Amber Orange) */}
              <path fill="url(#amberLiquidGrad)">
                <animate
                  attributeName="d"
                  dur="2.7s"
                  repeatCount="indefinite"
                  values="
                    M 0 61 Q 25 56, 50 66 T 100 60 V 130 H 0 Z;
                    M 0 58 Q 35 70, 60 64 T 100 62 V 130 H 0 Z;
                    M 0 62 Q 25 70, 50 62 T 100 58 V 130 H 0 Z;
                    M 0 60 Q 40 58, 65 68 T 100 63 V 130 H 0 Z;
                    M 0 61 Q 25 56, 50 66 T 100 60 V 130 H 0 Z
                  "
                />
              </path>

              {/* Animated Rising Bubbles */}
              <circle cx="30" cy="115" r="1.5" fill="#ffffff" opacity="0.4">
                <animate attributeName="cy" values="115; 72" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 0.6; 0" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="70" cy="120" r="1.8" fill="#ffffff" opacity="0.3">
                <animate attributeName="cy" values="120; 68" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0; 0.5; 0" dur="2.2s" begin="0.6s" repeatCount="indefinite" />
              </circle>

              {/* Centered Bold 54% Text */}
              <text
                x="50"
                y="94"
                textAnchor="middle"
                fill="#ffffff"
                fontWeight="800"
                fontSize="15"
                fontFamily="system-ui, -apple-system, sans-serif"
                style={{ filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.3))' }}
              >
                54%
              </text>

              {/* Glass Reflection Highlight */}
              <rect x="0" y="0" width="100" height="130" fill="url(#glassSheen)" pointerEvents="none" />
            </svg>
          </div>
        </div>
      </div>

      {/* Evaluate Your Approval Chances Banner */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-md">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Evaluate Your Approval Chances
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            We provide an unbiased approval score based on data, helping you make an informed decision.
          </p>

          <button
            type="button"
            onClick={() => setShowEvaluation(true)}
            className="mt-2 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Start Evaluation Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 100% Transparency Radial Gauge */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <div className="relative w-36 h-20 flex items-end justify-center overflow-hidden">
            {/* SVG Arc Gauge */}
            <svg viewBox="0 0 100 50" className="w-36 h-18">
              {/* Background Arc with Dashed Ticks */}
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="2 3"
              />
              {/* Active Blue Arc */}
              <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="125"
                strokeDashoffset="0"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute bottom-0 flex flex-col items-center">
              <span className="text-lg font-black text-slate-900 tracking-tight leading-none">
                100%
              </span>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-600 mt-1">Transparency</span>
        </div>
      </div>

      <EvaluationModal
        isOpen={showEvaluation}
        onClose={() => setShowEvaluation(false)}
      />
    </div>
  );
}
