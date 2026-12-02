'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  X,
  ShieldCheck,
  FileText,
  Headphones,
  Phone,
  Check
} from 'lucide-react';

// -------------------------------------------------------------
// Helper: 24-point Rosette / Scalloped Seal Badge Path
// -------------------------------------------------------------
function getRosettePath(cx, cy, rOuter, rInner, points = 24) {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = cx + r * Math.sin(angle);
    const y = cy - r * Math.cos(angle);
    d += (i === 0 ? 'M' : 'L') + ` ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + ' Z';
}

function ScallopedSealBadge({ mainText, subText = 'amaravisa PROTECT' }) {
  const path = getRosettePath(50, 50, 48, 43, 24);

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center select-none">
      <svg className="w-full h-full text-[#1E2B7B]" viewBox="0 0 100 100">
        <path d={path} fill="currentColor" />
        <circle cx="50" cy="50" r="38" fill="white" />
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="#1E2B7B"
          strokeWidth="1.2"
          strokeDasharray="2.5,2.5"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
        <span className="text-[7.5px] sm:text-[8.5px] font-black uppercase text-[#1E2B7B] tracking-tight leading-[1.1] max-w-[62px]">
          {mainText}
        </span>
        <span className="text-[5.5px] sm:text-[6.5px] font-bold uppercase text-[#1E2B7B]/80 tracking-wider mt-1">
          {subText}
        </span>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 5-Axis Spider / Radar Chart (Pentagon)
// -------------------------------------------------------------
function VisaRadarChart({ userScores, tiesLabel = 'CA Ties' }) {
  const center = 150;
  const maxRadius = 95;

  const axes = [
    { label: 'Finances', angle: -Math.PI / 2 },
    { label: 'Travel', angle: -Math.PI / 2 + (2 * Math.PI) / 5 },
    { label: 'Family', angle: -Math.PI / 2 + (4 * Math.PI) / 5 },
    { label: 'Employment', angle: -Math.PI / 2 + (6 * Math.PI) / 5 },
    { label: tiesLabel, angle: -Math.PI / 2 + (8 * Math.PI) / 5 },
  ];

  // Helper to compute (x, y) for an axis at a given fraction (0 to 1)
  const getPoint = (axisIndex, fraction) => {
    const angle = axes[axisIndex].angle;
    const r = maxRadius * Math.max(0.15, Math.min(1, fraction));
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Concentric pentagon grid rings (25%, 50%, 75%, 100%)
  const rings = [0.25, 0.5, 0.75, 1.0];

  // Typical approved applicant polygon (dashed gray line)
  const typicalScores = [0.75, 0.7, 0.65, 0.75, 0.7];
  const typicalPoints = axes
    .map((_, i) => {
      const pt = getPoint(i, typicalScores[i]);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  // User polygon (solid purple)
  const userFractions = [
    (userScores.finances || 50) / 100,
    (userScores.travel || 75) / 100,
    (userScores.family || 40) / 100,
    (userScores.employment || 85) / 100,
    (userScores.ties || 80) / 100,
  ];

  const userPoints = axes
    .map((_, i) => {
      const pt = getPoint(i, userFractions[i]);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px]">
        <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible">
          {/* Concentric pentagon grid rings */}
          {rings.map((ring, rIdx) => {
            const pts = axes
              .map((_, i) => {
                const pt = getPoint(i, ring);
                return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
              })
              .join(' ');
            return (
              <polygon
                key={rIdx}
                points={pts}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth={rIdx === rings.length - 1 ? '1.2' : '0.8'}
                strokeDasharray={rIdx === rings.length - 1 ? 'none' : '2,2'}
              />
            );
          })}

          {/* 5 Axis radial spokes */}
          {axes.map((_, i) => {
            const end = getPoint(i, 1.0);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={end.x}
                y2={end.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          })}

          {/* Typical Approved Applicant polygon (dashed gray) */}
          <polygon
            points={typicalPoints}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="3,3"
          />

          {/* User polygon (solid indigo with translucent fill) */}
          <polygon
            points={userPoints}
            fill="#585CE5"
            fillOpacity="0.2"
            stroke="#585CE5"
            strokeWidth="2"
          />

          {/* Vertex dots on user polygon */}
          {axes.map((_, i) => {
            const pt = getPoint(i, userFractions[i]);
            return (
              <circle
                key={`dot-${i}`}
                cx={pt.x}
                cy={pt.y}
                r="3.5"
                fill="#585CE5"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Outer Axis Text Labels */}
          {axes.map((axis, i) => {
            const labelPt = getPoint(i, 1.22);
            let textAnchor = 'middle';
            if (axis.angle > -Math.PI / 2 && axis.angle < Math.PI / 2) {
              textAnchor = 'start';
            } else if (axis.angle < -Math.PI / 2 || axis.angle > Math.PI / 2) {
              textAnchor = 'end';
            }
            return (
              <text
                key={`lbl-${i}`}
                x={labelPt.x}
                y={labelPt.y + (i === 0 ? -4 : i === 2 || i === 3 ? 10 : 3)}
                textAnchor={textAnchor}
                className="text-[11px] font-semibold fill-slate-600 select-none"
              >
                {axis.label}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Chart Legend*/}
      <div className="flex items-center gap-6 mt-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-4 h-1 bg-[#585CE5] rounded-full inline-block" />
          <span className="font-semibold text-slate-800">You</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <span className="w-5 h-0.5 border-b border-dashed border-slate-400 inline-block" />
          <span>Typical approved applicant</span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Normal Distribution Bell Curve Chart
// -------------------------------------------------------------
function BellCurveChart({ countryName = 'Canada' }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-gradient-to-tr from-white via-slate-50/60 to-indigo-50/40 p-6 sm:p-7 shadow-sm space-y-5">
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 tracking-tight">
        Where you land in the applicant pool
      </h3>

      <div className="relative w-full h-44 sm:h-52 select-none">
        <svg
          viewBox="0 0 400 190"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="bellCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Area under bell curve */}
          <path
            d="M 20 160 C 120 160, 160 30, 200 30 C 240 30, 280 160, 380 160 Z"
            fill="url(#bellCurveFill)"
          />

          {/* Bell curve line */}
          <path
            d="M 20 160 C 120 160, 160 30, 200 30 C 240 30, 280 160, 380 160"
            fill="none"
            stroke="#818CF8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Baseline axis */}
          <line x1="20" y1="160" x2="380" y2="160" stroke="#CBD5E1" strokeWidth="1" />

          {/* Threshold dashed vertical line: "What Canada asks for" */}
          <line
            x1="180"
            y1="38"
            x2="180"
            y2="160"
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="3,3"
          />
          <text
            x="180"
            y="26"
            textAnchor="middle"
            className="text-[10px] font-semibold fill-slate-500"
          >
            What {countryName} asks for
          </text>

          {/* "You" Marker on the curve around 75th percentile */}
          <circle cx="270" cy="58" r="5" fill="#585CE5" stroke="#FFFFFF" strokeWidth="2" />
          <g transform="translate(254, 28)">
            <rect width="32" height="18" rx="9" fill="#1E1B4B" />
            <text
              x="16"
              y="12.5"
              textAnchor="middle"
              className="text-[10px] font-bold fill-white"
            >
              You
            </text>
          </g>

          {/* X Axis Percentiles */}
          <text x="20" y="176" textAnchor="middle" className="text-[10px] fill-slate-400">
            0
          </text>
          <text x="110" y="176" textAnchor="middle" className="text-[10px] fill-slate-400">
            25
          </text>
          <text x="200" y="176" textAnchor="middle" className="text-[10px] fill-slate-400">
            50
          </text>
          <text x="290" y="176" textAnchor="middle" className="text-[10px] fill-slate-400">
            75
          </text>
          <text x="380" y="176" textAnchor="middle" className="text-[10px] fill-slate-400">
            100
          </text>
        </svg>
      </div>

      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">
        PERCENTILE OF APPLICANTS
      </p>

      {/* Top 38% pill callout*/}
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100/80 text-indigo-700 text-xs sm:text-sm font-semibold">
        <TrendingUp className="w-4 h-4 text-indigo-600 shrink-0" />
        <span>You land in the top 38% of the applicant pool.</span>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Main Visa Evaluation Report Component
// -------------------------------------------------------------
export function VisaEvaluationReport({
  country = 'canada', // 'canada' | 'uk'
  countryName = 'Canada',
  flag = '🇨🇦',
  validity = 'up to 10 years',
  guaranteeDate = '24th Jan',
  tiesLabel = 'CA Ties',
  scores = {
    finances: 50,
    travel: 80,
    family: 40,
    employment: 85,
    ties: 85,
  },
  onStartApplication,
  onEditAnswers,
}) {
  const router = useRouter();
  const [showFullReportModal, setShowFullReportModal] = useState(false);
  const [showStrengthenModal, setShowStrengthenModal] = useState(false);
  const [showCallbackModal, setShowCallbackModal] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const handleStart = () => {
    if (onStartApplication) {
      onStartApplication();
    } else {
      router.push(`/${country}`);
    }
  };

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (callbackPhone.trim().length >= 10) {
      setCallbackSubmitted(true);
      setTimeout(() => {
        setCallbackSubmitted(false);
        setShowCallbackModal(false);
        setCallbackPhone('');
      }, 2500);
    }
  };

  // Dynamic checklist mapping based on applicant answers / scores
  const checklistItems = [
    {
      key: 'finances',
      label: 'Finances',
      score: scores.finances ?? 50,
      meets: (scores.finances ?? 50) >= 70,
      status: (scores.finances ?? 50) >= 70 ? 'Meets Requirement' : 'WORTH STRENGTHENING',
      action: (scores.finances ?? 50) < 70 ? 'Add this' : null,
    },
    {
      key: 'travel',
      label: 'Travel',
      score: scores.travel ?? 80,
      meets: (scores.travel ?? 80) >= 60,
      status: (scores.travel ?? 80) >= 60 ? 'Meets Requirement' : 'Below Minimum',
    },
    {
      key: 'family',
      label: 'Family',
      score: scores.family ?? 40,
      meets: (scores.family ?? 40) >= 60,
      status: (scores.family ?? 40) >= 60 ? 'Meets Requirement' : 'Below Minimum',
    },
    {
      key: 'employment',
      label: 'Employment',
      score: scores.employment ?? 85,
      meets: (scores.employment ?? 85) >= 60,
      status: (scores.employment ?? 85) >= 60 ? 'Meets Requirement' : 'Below Minimum',
    },
    {
      key: 'ties',
      label: tiesLabel,
      score: scores.ties ?? 85,
      meets: (scores.ties ?? 85) >= 60,
      status: (scores.ties ?? 85) >= 60 ? 'Meets Requirement' : 'Below Minimum',
    },
  ];

  return (
    <div className="w-full bg-white text-slate-900 font-sans pb-32 select-none">
      {/* ---------------- 1. TOP HERO SECTION --------------- */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-8 sm:pt-12 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Pre-Approved Headline & CTA */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-serif font-bold text-slate-900 tracking-tight leading-[1.12]">
              You're pre-approved for a {countryName} visa for {validity}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              We checked everything you shared against the government's criteria. Your profile clears most of it.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleStart}
                className="px-9 py-4 rounded-full bg-black hover:bg-slate-900 text-white font-bold text-base shadow-xl active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Start application</span>
                <span className="text-lg">→</span>
              </button>
            </div>
          </div>

          {/* Right Column: Strong where it counts & Radar Chart */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border-l-4 border-l-[#585CE5] border-y border-r border-slate-100 shadow-xl shadow-slate-100/80 space-y-4">
            <div>
              <span className="text-xs font-black text-[#585CE5] uppercase tracking-wider block mb-1">
                STRONG WHERE IT COUNTS
              </span>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                You clear every check {countryName} asks for. Some signals still land under what approved applicants usually show, those are the ones worth strengthening.
              </p>
            </div>

            <div className="pt-2">
              <VisaRadarChart userScores={scores} tiesLabel={tiesLabel} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 2. GUARANTEE / PROMISE SECTION --------------- */}
      <section className="w-full bg-[#EEF1FB] py-12 sm:py-16 my-8">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Promise Card 1 */}
            <div className="flex items-start gap-5">
              <ScallopedSealBadge mainText="ELIGIBILITY VERIFIED" />
              {/* Vertical blue accent line*/}
              <div className="w-[1.5px] self-stretch bg-[#4F46E5]/25 rounded-full my-1 shrink-0" />
              <div className="space-y-2 text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  OUR PROMISE
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                  Your profile is a strong match
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Your profile clears every check we run against {countryName}'s current rules. Nothing needs fixing before we send it.
                </p>
              </div>
            </div>

            {/* Promise Card 2 */}
            <div className="flex items-start gap-5">
              <ScallopedSealBadge mainText="GUARANTEED FEE REFUND" />
              {/* Vertical blue accent line*/}
              <div className="w-[1.5px] self-stretch bg-[#4F46E5]/25 rounded-full my-1 shrink-0" />
              <div className="space-y-2 text-left">
                <span className="text-xs font-bold tracking-wider text-[#585CE5]">
                  <span className="lowercase">amaravisa</span> <span className="uppercase">PROTECT UNLOCKED</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 leading-snug">
                  Visa fees back if {countryName} says no.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our fee and the government fee, both refunded in full if your visa is not approved.
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                  <span>Read more:</span>
                  <strong className="text-slate-800 font-serif font-bold tracking-tight">
                    The Economic Times
                  </strong>
                  <span className="text-slate-400">|</span>
                  <strong className="text-slate-800 font-sans font-black italic tracking-wide">
                    mint
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 3. "WHERE YOU STAND" SECTION --------------- */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 text-center">
        <div className="max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-serif font-bold text-slate-900 tracking-tight">
            Where you stand
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Built from 1.2 million visa decisions. Every number below sets what you told us against what the consulate actually asks for.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-left">
          {/* Left Column: What We Checked (5 items) */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-4">
              WHAT WE CHECKED
            </span>

            <div className="space-y-4">
              {checklistItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between py-2.5 border-b border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    {item.meets ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50 shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs shrink-0 border border-amber-200">
                        !
                      </div>
                    )}
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {item.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {item.action ? (
                      <>
                        <span className="px-2.5 py-1 rounded-md bg-[#FEF3C7] text-[#D97706] text-[10px] font-bold tracking-wide">
                          {item.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowStrengthenModal(true)}
                          className="px-3.5 py-1.5 rounded-full bg-black hover:bg-slate-800 text-white text-xs font-semibold shadow-xs flex items-center gap-1 cursor-pointer transition active:scale-95"
                        >
                          <span>{item.action}</span>
                          <span>→</span>
                        </button>
                      </>
                    ) : (
                      <span
                        className={`text-xs font-medium ${
                          item.meets ? 'text-slate-500' : 'text-amber-700 font-semibold'
                        }`}
                      >
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Normal Distribution Bell Curve */}
          <div className="lg:col-span-6">
            <BellCurveChart countryName={countryName} />
          </div>
        </div>

        {/* Bottom Actions: View eligibility report & Edit answers */}
        <div className="mt-12 flex flex-col items-center space-y-3">
          <button
            type="button"
            onClick={() => setShowFullReportModal(true)}
            className="px-8 py-3.5 rounded-full border border-slate-900 text-slate-900 font-semibold text-sm hover:bg-slate-50 active:scale-98 transition shadow-xs cursor-pointer"
          >
            View eligibility report
          </button>

          <button
            type="button"
            onClick={onEditAnswers}
            className="text-xs font-medium text-slate-500 underline hover:text-slate-900 transition cursor-pointer"
          >
            Edit answers
          </button>
        </div>
      </section>

      {/* ---------------- 4. FLOATING BOTTOM DOCK --------------- */}
      <div className="fixed bottom-5 inset-x-0 z-40 px-4 flex items-center justify-center pointer-events-none">
        <div className="pointer-events-auto flex items-center flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
          {/* Left Pill: Flag + Country + Guarantee Date + Start application */}
          <div className="flex items-center gap-3 sm:gap-4 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 shadow-2xl">
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg">{flag}</span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] sm:text-[11px] font-black uppercase text-slate-900 tracking-wider">
                  {countryName.toUpperCase()}
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600">
                  Get {countryName} visa by {guaranteeDate}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleStart}
              className="ml-1 sm:ml-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-black hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-md active:scale-95 transition flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>Start application</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Right Pill: Expert Callback Trigger */}
          <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-full px-4 py-2.5 shadow-2xl">
            <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100/80 flex items-center justify-center text-[#585CE5] shrink-0">
              <Headphones className="w-4 h-4" />
            </div>

            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-slate-900 leading-tight">
                Talk to our {countryName} visa expert
              </span>
              <span className="text-[11px] text-slate-500 leading-tight">
                Get a call back from an expert
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowCallbackModal(true)}
              className="ml-2 px-4 py-1.5 rounded-full bg-[#585CE5] hover:bg-[#484CD6] text-white text-xs font-bold shadow-xs transition active:scale-95 cursor-pointer"
            >
              Call me
            </button>
          </div>
        </div>
      </div>

      {/* ---------------- 5. FULL REPORT MODAL --------------- */}
      {showFullReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 space-y-6">
            <button
              type="button"
              onClick={() => setShowFullReportModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#585CE5]">
              <FileText className="w-6 h-6" />
              <h3 className="text-xl font-bold text-slate-900">
                {countryName} Visa Eligibility Report
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Based on official 2026 consular benchmark adjudication data, your profile meets standard visitor visa requirements across Employment, International Travel compliance, and Home Country Ties.
            </p>

            <div className="space-y-2.5 pt-1 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="font-bold text-slate-800">1. Employment &amp; Ties to India</span>
                <p className="text-slate-600">Your profile demonstrates verified occupation incentives that validate a prompt return upon conclusion of travel.</p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="font-bold text-slate-800">2. Immigration &amp; Travel History</span>
                <p className="text-slate-600">Travel history aligns with genuine tourist and family visitor intent benchmarks.</p>
              </div>

              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-indigo-900 space-y-1">
                <span className="font-bold">Recommended Next Action:</span>
                <p>Proceed with application filing. Our dedicated visa specialist will review all uploaded bank records and documents prior to embassy submission.</p>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowFullReportModal(false)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleStart}
                className="px-6 py-2.5 rounded-full bg-[#585CE5] hover:bg-[#474bc9] text-white text-xs font-bold transition shadow-sm cursor-pointer"
              >
                Start Application Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- 6. "ADD THIS" MODAL FOR FINANCES ---------------- */}
      {showStrengthenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative animate-in zoom-in-95 duration-200 space-y-5">
            <button
              type="button"
              onClick={() => setShowStrengthenModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-amber-600">
              <ShieldCheck className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">
                Strengthen Your Financial Profile
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Consulates assess proof of liquid funds to ensure travelers can comfortably afford accommodation, domestic transit, and emergencies without public funds.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-amber-900">
                <strong>Recommended Supplementary Documents:</strong>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-700">
                  <li>Last 6 months bank statement with official bank stamp &amp; QR</li>
                  <li>Fixed Deposit (FD) certificates or mutual fund summary</li>
                  <li>Latest 2 years Income Tax Returns (ITR-V)</li>
                  <li>Optional: Sponsorship affidavit if family member is co-funding</li>
                </ul>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowStrengthenModal(false)}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition cursor-pointer"
              >
                Got it
              </button>
              <button
                type="button"
                onClick={handleStart}
                className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold transition shadow-sm cursor-pointer"
              >
                Start Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- 7. EXPERT CALLBACK MODAL ---------------- */}
      {showCallbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setShowCallbackModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!callbackSubmitted ? (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center mb-2">
                  <Phone className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Talk to our {countryName} Visa Expert
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter your mobile number. A senior {countryName} visa specialist will call you within 15 minutes.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      suppressHydrationWarning={true}
                      className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#585CE5] focus:ring-1 focus:ring-[#585CE5] transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white text-xs font-bold shadow-md transition active:scale-95 cursor-pointer"
                >
                  Request Callback
                </button>
              </form>
            ) : (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Request Received!
                </h3>
                <p className="text-xs text-slate-500">
                  Our {countryName} Visa Specialist is calling you at <strong className="text-slate-800">+91 {callbackPhone}</strong> shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
