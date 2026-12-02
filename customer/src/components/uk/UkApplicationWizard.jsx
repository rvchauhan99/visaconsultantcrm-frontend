'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowLeft, Check, X, ShieldCheck, Phone } from 'lucide-react';
import { UkFloatingExpert } from './UkFloatingExpert';
import { VisaEvaluationReport } from '../common/VisaEvaluationReport';
import { EmbassyKnockLoader } from '../common/EmbassyKnockLoader';

const UkCheckoutWizard = dynamic(
  () => import('./UkCheckoutWizard').then((m) => m.UkCheckoutWizard),
  { ssr: false }
);

// -------------------------------------------------------------
// Evaluating Process Loader (Between Advisor preference and Gaps screen)
// -------------------------------------------------------------
function EvaluatingProcessLoader({ onComplete }) {
  const steps = [
    'Analyzing your profile against 2026 UKVI guidelines...',
    'Cross-checking financial maintenance benchmarks...',
    'Evaluating UK ties & travel compliance score...',
    'Benchmarking against 100,000+ UK visa outcomes...',
    'Generating your personalized eligibility report...',
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600);

    const finishTimeout = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2800);

    return () => {
      clearInterval(textInterval);
      clearTimeout(finishTimeout);
    };
  }, [onComplete, steps.length]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 select-none">
      <div className="flex flex-col items-center max-w-md mx-auto text-center space-y-6">
        {/* Pulsing circular radar scanner */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-indigo-200"
            animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border border-indigo-400"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#585CE5] to-[#EC4899] flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white">
            <ShieldCheck className="w-6 h-6 stroke-[2]" />
          </div>
        </div>

        {/* Dynamic Process Status Text */}
        <div className="h-14 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentTextIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="text-lg sm:text-xl font-serif text-slate-800 tracking-tight"
            >
              {steps[currentTextIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Subtle scanning bar */}
        <div className="w-56 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B] rounded-full"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Radar Chart for Profile Evaluation
// -------------------------------------------------------------
function UkRiskRadarChart() {
  const center = 120;
  const radius = 75;
  const axes = [
    { label: 'Finances', angle: -90, xOff: 0, yOff: -14 },
    { label: 'Travel', angle: -18, xOff: 24, yOff: -3 },
    { label: 'Family', angle: 54, xOff: 20, yOff: 14 },
    { label: 'Previous rejection', angle: 126, xOff: -42, yOff: 14 },
    { label: 'UK ties', angle: 198, xOff: -26, yOff: -3 },
  ];

  const getCoord = (angleDeg, r) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const levels = [1.0, 0.66, 0.33];

  // Benchmark: Typical approved applicant (wide dotted polygon)
  const benchmarkValues = [0.85, 0.9, 0.85, 0.9, 0.85];
  const benchmarkPoints = axes
    .map((axis, i) => {
      const pt = getCoord(axis.angle, radius * benchmarkValues[i]);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  // User Profile: Has gaps in Finances, Travel, UK ties, Previous rejection
  const userValues = [0.45, 0.35, 0.45, 0.85, 0.28];
  const userCoords = axes.map((axis, i) => getCoord(axis.angle, radius * userValues[i]));
  const userPoints = userCoords.map((pt) => `${pt.x},${pt.y}`).join(' ');

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
        <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible">
          {/* Background Concentric Pentagons */}
          {levels.map((lvl, idx) => {
            const pts = axes
              .map((axis) => {
                const pt = getCoord(axis.angle, radius * lvl);
                return `${pt.x},${pt.y}`;
              })
              .join(' ');
            return (
              <polygon
                key={idx}
                points={pts}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray={idx === 0 ? undefined : '2 2'}
              />
            );
          })}

          {/* Radial axis lines */}
          {axes.map((axis, i) => {
            const outer = getCoord(axis.angle, radius);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          })}

          {/* Typical Approved Applicant (Dotted Gray Polygon) */}
          <polygon
            points={benchmarkPoints}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* User Profile (Red Line with soft Red Fill & Dots) */}
          <polygon
            points={userPoints}
            fill="rgba(239, 68, 68, 0.14)"
            stroke="#EF4444"
            strokeWidth="1.8"
          />
          {userCoords.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill="#EF4444"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          ))}

          {/* Axis Labels */}
          {axes.map((axis, i) => {
            const labelPt = getCoord(axis.angle, radius);
            return (
              <text
                key={i}
                x={labelPt.x + axis.xOff}
                y={labelPt.y + axis.yOff}
                textAnchor="middle"
                className="text-[9.5px] fill-slate-500 font-medium select-none"
              >
                {axis.label}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Legend below*/}
      <div className="flex items-center gap-6 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-5 h-0.5 bg-red-500 rounded-full inline-block" />
          <span className="font-semibold text-slate-700">You</span>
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
// Information Modal for "Why we ask & how it impacts your visa"
// -------------------------------------------------------------
function WhyWeAskModal({ type, onClose }) {
  const contentMap = {
    travel: {
      title: 'Previous Travel History',
      description:
        'UK Visas and Immigration (UKVI) considers past international travel as proof that you are a genuine visitor who respects immigration rules. Having prior visas to countries like the US, UK, Canada, or Schengen zone significantly strengthens your approval odds.',
    },
    refusal: {
      title: 'Prior Visa Decisions',
      description:
        'Under UK immigration rules, you must disclose any past visa refusals for any country. Full transparency is essential — failure to disclose past refusals is considered deception under UKVI rules and can lead to a 10-year ban.',
    },
    funds: {
      title: 'Financial Capacity',
      description:
        'You must prove you can support yourself throughout your stay in the UK without public funds. UKVI verifies closing bank balances, regular income, and source of funds.',
    },
    sponsor: {
      title: 'Trip Sponsorship & Third-Party Funding',
      description:
        'If another individual or organization is paying for your trip, UKVI assesses their relationship with you, their financial stability, and source of funds to ensure the sponsorship is legitimate.',
    },
    sponsor_income: {
      title: 'Sponsor Monthly Income',
      description:
        'UKVI expects your sponsor to demonstrate sufficient regular disposable income and savings so funding your travel expenses does not cause them financial hardship.',
    },
    relatives: {
      title: 'Family Members in the UK',
      description:
        'Having family or relatives in the UK is a standard assessment factor. UKVI checks their legal status in the UK and whether you will be staying with them during your visit.',
    },
    employment: {
      title: 'Employment & Occupation Ties',
      description:
        'Your employment status demonstrates ongoing commitments in India. An active job, business, university course, or pension indicates you have strong incentives to return to India after your holiday.',
    },
    annual_income: {
      title: 'Annual Income Verification',
      description:
        'Your annual income demonstrates financial stability and confirms that the anticipated trip expenses represent a reasonable and proportionate expenditure compared to your regular earnings.',
    },
    ties: {
      title: 'Ties to India (Intent to Return)',
      description:
        'UK Standard Visitor visa rules require proving you have genuine social, economic, or familial ties to your home country that will compel you to return home before your authorized stay concludes.',
    },
    advisor: {
      title: 'Expert Guidance Channel',
      description:
        'We pair you with a certified UK visa specialist. Choose your preferred communication channel for document verification, mock interview prep, and submission tracking.',
    },
  };

  const info = contentMap[type] || contentMap.travel;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative animate-in zoom-in-95 duration-200 border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-[#2563EB] mb-3">
          <ShieldCheck className="w-5 h-5 fill-[#2563EB] text-white" />
          <h3 className="font-bold text-slate-900 text-base">{info.title}</h3>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{info.description}</p>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Main UK Application Wizard Component
// -------------------------------------------------------------
export function UkApplicationWizard() {
  const router = useRouter();

  // Screen 1 Loader state
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic Navigation State Machine with History Stack
  const [currentStep, setCurrentStep] = useState('q1_travel');
  const [history, setHistory] = useState(['q1_travel']);
  const [slideDirection, setSlideDirection] = useState('forward');

  // Answers State
  const [travelHistory, setTravelHistory] = useState([]); // Q1
  const [visaRefusal, setVisaRefusal] = useState(null); // Q2: 'yes' | 'no'
  const [bankBalance, setBankBalance] = useState(null); // Q3: 'under_6l' | 'over_6l'
  const [isSomeoneFunding, setIsSomeoneFunding] = useState(null); // Q4: 'yes' | 'no'
  const [sponsorIncome, setSponsorIncome] = useState(null); // Q5 Yes version
  const [hasRelativesInUk, setHasRelativesInUk] = useState(null); // Q5 No version: 'yes' | 'no'
  const [employmentStatus, setEmploymentStatus] = useState(null); // Q6
  const [annualIncome, setAnnualIncome] = useState(null); // Q7 for Employed/Self-Employed
  const [tiesToIndia, setTiesToIndia] = useState([]); // Ties to India
  const [advisorPreference, setAdvisorPreference] = useState([]); // Q8 Advisor preference

  // Modal State
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoType, setInfoType] = useState('travel');

  // Dismiss initial loader after 1.8 seconds (or jump straight to checkout if step=checkout in URL)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('step') === 'checkout') {
        setCurrentStep('checkout');
        setIsLoading(false);
        return;
      }
    }
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Progress Bar width mapping directly to all
  const getProgressWidth = () => {
    switch (currentStep) {
      case 'q1_travel':
        return '14%';
      case 'q2_refusal':
        return '25%';
      case 'q3_funds':
        return '38%';
      case 'q4_sponsor':
        return '46%';
      case 'q5_income':
      case 'q5_relatives':
        return '55%';
      case 'q6_employment':
        return '66%';
      case 'q7_annual_income':
        return '72%';
      case 'q8_ties':
        return '80%';
      case 'q9_advisor':
        return '90%';
      case 'evaluating':
        return '96%';
      case 'gaps_result':
        return '100%';
      default:
        return '14%';
    }
  };

  // Helper to transition to next step
  const navigateTo = (nextStepKey) => {
    setSlideDirection('forward');
    setHistory((prev) => [...prev, nextStepKey]);
    setCurrentStep(nextStepKey);
  };

  // Helper to go back to previous question using history stack
  const handlePrevStep = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const prevStep = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setSlideDirection('backward');
      setCurrentStep(prevStep);
    }
  };

  const openInfo = (type) => {
    setInfoType(type);
    setShowInfoModal(true);
  };

  // -------------------------------------------------------------
  // Question Handlers
  // -------------------------------------------------------------

  // Q1: Travel history multi-select
  const toggleTravelOption = (optionId) => {
    if (optionId === 'first_trip') {
      if (travelHistory.includes('first_trip')) {
        setTravelHistory([]);
      } else {
        setTravelHistory(['first_trip']);
      }
    } else {
      setTravelHistory((prev) => {
        const withoutFirstTrip = prev.filter((item) => item !== 'first_trip');
        if (withoutFirstTrip.includes(optionId)) {
          return withoutFirstTrip.filter((item) => item !== optionId);
        } else {
          return [...withoutFirstTrip, optionId];
        }
      });
    }
  };

  const handleContinueQ1 = () => {
    if (travelHistory.length > 0) {
      navigateTo('q2_refusal');
    }
  };

  // Q2: Visa refusal selection
  const handleAnswerQ2 = (answer) => {
    setVisaRefusal(answer);
    setTimeout(() => {
      navigateTo('q3_funds');
    }, 240);
  };

  // Q3: Bank balance selection -> Question 4
  const handleAnswerQ3 = (answer) => {
    setBankBalance(answer);
    setTimeout(() => {
      navigateTo('q4_sponsor');
    }, 240);
  };

  // Q4: Is someone else funding your trip?
  const handleAnswerQ4 = (answer) => {
    setIsSomeoneFunding(answer);
    setTimeout(() => {
      if (answer === 'yes') {
        navigateTo('q5_income');
      } else {
        navigateTo('q5_relatives');
      }
    }, 240);
  };

  // Q5 Yes Version: Sponsor Monthly Income
  const handleAnswerQ5Income = (answer) => {
    setSponsorIncome(answer);
    setTimeout(() => {
      navigateTo('q5_relatives');
    }, 240);
  };

  // Q5 No Version: Do you have any relatives in the UK? -> Q6 Employment
  const handleAnswerQ5Relatives = (answer) => {
    setHasRelativesInUk(answer);
    setTimeout(() => {
      navigateTo('q6_employment');
    }, 240);
  };

  // Q6: Employment Status
  // Rule: If self employed or employed -> Q7 Annual Income
  // Else (Student, Unemployed, Retired, Homemaker) -> Q8 Ties to India
  const handleAnswerQ6Employment = (statusId) => {
    setEmploymentStatus(statusId);
    setTimeout(() => {
      if (statusId === 'self_employed' || statusId === 'employed') {
        navigateTo('q7_annual_income');
      } else {
        navigateTo('q8_ties');
      }
    }, 240);
  };

  // Q7 (for Employed/Self-Employed): Annual Income
  // After answering, next question is Ties to India
  const handleAnswerQ7AnnualIncome = (incomeId) => {
    setAnnualIncome(incomeId);
    setTimeout(() => {
      navigateTo('q8_ties');
    }, 240);
  };

  // Q8: What ties you back to India? (Multi-select)
  // After answering, next question is Advisor preference
  const toggleTiesOption = (tieId) => {
    if (tieId === 'no_close_ties') {
      if (tiesToIndia.includes('no_close_ties')) {
        setTiesToIndia([]);
      } else {
        setTiesToIndia(['no_close_ties']);
      }
    } else {
      setTiesToIndia((prev) => {
        const withoutNoTies = prev.filter((item) => item !== 'no_close_ties');
        if (withoutNoTies.includes(tieId)) {
          return withoutNoTies.filter((item) => item !== tieId);
        } else {
          return [...withoutNoTies, tieId];
        }
      });
    }
  };

  const handleContinueQ8Ties = () => {
    if (tiesToIndia.length > 0) {
      navigateTo('q9_advisor');
    }
  };

  // Q9: Advisor Connection Preference
  const toggleAdvisorOption = (prefId) => {
    setAdvisorPreference((prev) => {
      if (prev.includes(prefId)) {
        return prev.filter((item) => item !== prefId);
      } else {
        return [...prev, prefId];
      }
    });
  };

  const handleContinueQ9Advisor = () => {
    if (advisorPreference.length > 0) {
      // Transition to evaluating process loader
      navigateTo('evaluating');
    }
  };

  // Loader complete -> show 3 profile gaps
  const handleEvaluationComplete = () => {
    navigateTo('gaps_result');
  };

  // Render initial Loading Screen
  if (isLoading) {
    return <EmbassyKnockLoader />;
  }

  // Render Evaluating Process Loader Screen
  if (currentStep === 'evaluating') {
    return <EvaluatingProcessLoader onComplete={handleEvaluationComplete} />;
  }

  // Render Full Evaluation Report Screen
  if (currentStep === 'gaps_result') {
    const scores = {
      finances: bankBalance === 'over_6l' ? 85 : 48,
      travel: travelHistory.length > 0 && !travelHistory.includes('first_trip') ? 85 : 45,
      family: hasRelativesInUk === 'yes' ? 80 : 40,
      employment: employmentStatus === 'employed' || employmentStatus === 'self_employed' ? 88 : 55,
      ties: tiesToIndia.length > 0 && !tiesToIndia.includes('no_close_ties') ? 85 : 50,
    };

    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        {/* Top Header*/}
        <header className="w-full pt-4 sm:pt-6 pb-2 border-b border-slate-100">
          <div className="w-full px-6 sm:px-12 flex items-center justify-between">
            <Link href="/uk" className="flex items-center gap-1.5 group cursor-pointer">
              <span className="text-[21px] sm:text-[23px] font-black tracking-tight text-[#0F172A]">
                amaravisa
              </span>
              <div className="flex items-center text-[#5B61F6] ml-1 mr-1.5 -mt-2">
                <span className="w-4 sm:w-5 h-[1.5px] bg-[#5B61F6] inline-block" />
                <svg className="w-2.5 h-2.5 -ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="flex flex-col text-[7.5px] sm:text-[8px] font-bold text-[#5B61F6] leading-[1.05] uppercase tracking-wider">
                <span>VISAS ON</span>
                <span>TIME</span>
              </div>
            </Link>
          </div>
        </header>

        {/* Full 4-Section Evaluation Webpage */}
        <VisaEvaluationReport
          country="uk"
          countryName="UK"
          flag="🇬🇧"
          validity="up to 6 months"
          guaranteeDate="22nd Jan"
          tiesLabel="UK Ties"
          scores={scores}
          onStartApplication={() => {
            import('@/lib/api/applications').then(({ applicationsApi }) => {
              applicationsApi.saveDraft({
                visa_product_id: '285c0990-da0a-435a-9da0-fdf2dcb1f180',
                country_code: 'GB',
                travelers_count: 1,
                answers: {
                  employmentStatus,
                  bankBalance,
                  isSomeoneFunding,
                },
              }).then((res) => {
                if (res?.id && typeof window !== 'undefined') {
                  sessionStorage.setItem('uk_draft_id', res.id);
                }
              }).catch(() => {});
            });
            setCurrentStep('checkout');
          }}
          onEditAnswers={() => {
            setCurrentStep('q1_travel');
            setHistory(['q1_travel']);
          }}
        />
      </div>
    );
  }

  // Render UK Post-Evaluation Application & Checkout Wizard (Matches Video Recording 2026-10-29 173013.mp4)
  if (currentStep === 'checkout') {
    return (
      <UkCheckoutWizard
        initialEmployment={employmentStatus || 'Self-Employed Professional'}
        initialBankBalance={bankBalance || 'over_6l'}
        initialFunding={isSomeoneFunding || 'no'}
        onBackToReport={() => setCurrentStep('gaps_result')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between select-none relative font-sans">
      {/* ---------------- TOP HEADER --------------- */}
      <header className="w-full pt-4 sm:pt-6 pb-2">
        <div className="w-full px-6 sm:px-12 flex items-center justify-between">
          {/* amaravisa Logo (instead of amaravisa as requested by user) */}
          <Link href="/uk" className="flex items-center gap-1.5 group cursor-pointer">
            <span className="text-[21px] sm:text-[23px] font-black tracking-tight text-[#0F172A]">
              amaravisa
            </span>
            <div className="flex items-center text-[#5B61F6] ml-1 mr-1.5 -mt-2">
              <span className="w-4 sm:w-5 h-[1.5px] bg-[#5B61F6] inline-block" />
              <svg className="w-2.5 h-2.5 -ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
            <div className="flex flex-col text-[7.5px] sm:text-[8px] font-bold text-[#5B61F6] leading-[1.05] uppercase tracking-wider">
              <span>VISAS ON</span>
              <span>TIME</span>
            </div>
          </Link>
        </div>

        {/* Vibrant Gradient Progress Bar (Hidden on Result Screen) */}
        {currentStep !== 'gaps_result' && (
          <div className="w-full px-6 sm:px-12 mt-3">
            <div className="w-full bg-slate-100/60 h-[3.5px] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B]"
                animate={{ width: getProgressWidth() }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
            </div>
          </div>
        )}

        {/* Previous Question link (Hidden on Result Screen) */}
        {currentStep !== 'gaps_result' && (
          <div className="w-full px-6 sm:px-12 mt-3 h-6">
            {history.length > 1 && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 font-medium transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous question</span>
              </button>
            )}
          </div>
        )}
      </header>

      {/* ---------------- MAIN QUESTIONS STAGE ---------------- */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10 max-w-5xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {/* ================= QUESTION 1: TRAVEL HISTORY ================= */}
          {currentStep === 'q1_travel' && (
            <motion.div
              key="q1_travel"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                Have you travelled to any of{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent font-medium">
                  these
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  places?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('travel')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('us_uk_schengen')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('us_uk_schengen')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      US, UK or Schengen Area
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('us_uk_schengen')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('us_uk_schengen') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTravelOption('other_countries')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('other_countries')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Other Countries
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('other_countries')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('other_countries') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('first_trip')}
                    className={`w-full sm:max-w-xs px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('first_trip')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      First international trip
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('first_trip')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('first_trip') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-6 sm:pt-8 flex justify-center">
                {travelHistory.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleContinueQ1}
                    className="px-12 py-3 rounded-full bg-black hover:bg-slate-900 text-white font-medium text-sm flex items-center gap-1.5 shadow-md active:scale-98 transition-all cursor-pointer"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="px-12 py-3 rounded-full bg-[#E2E8F0] text-slate-400 font-medium text-sm cursor-not-allowed transition"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 2: VISA REFUSAL ================= */}
          {currentStep === 'q2_refusal' && (
            <motion.div
              key="q2_refusal"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                Were you ever denied a visa to go to{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  United
                </span>{' '}
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 bg-clip-text text-transparent font-medium">
                  Kingdom?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('refusal')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-md mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ2('yes')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      visaRefusal === 'yes'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Yes</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        visaRefusal === 'yes'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {visaRefusal === 'yes' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ2('no')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      visaRefusal === 'no'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">No</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        visaRefusal === 'no'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {visaRefusal === 'no' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 3: BANK BALANCE ================= */}
          {currentStep === 'q3_funds' && (
            <motion.div
              key="q3_funds"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                Typically, how much do you hold in your bank account (can{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-medium">
                  include multiple
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  accounts)
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('funds')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-lg mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ3('under_6l')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      bankBalance === 'under_6l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Less than ₹6 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        bankBalance === 'under_6l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {bankBalance === 'under_6l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ3('over_6l')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      bankBalance === 'over_6l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      More than ₹6 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        bankBalance === 'over_6l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {bankBalance === 'over_6l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 4: SPONSOR / TRIP FUNDING ================= */}
          {currentStep === 'q4_sponsor' && (
            <motion.div
              key="q4_sponsor"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                Is someone else funding{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  your
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  trip?
                </span>
              </h1>

              <div className="w-full max-w-md mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ4('yes')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      isSomeoneFunding === 'yes'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Yes</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        isSomeoneFunding === 'yes'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {isSomeoneFunding === 'yes' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ4('no')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      isSomeoneFunding === 'no'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">No</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        isSomeoneFunding === 'no'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {isSomeoneFunding === 'no' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 5 YES BRANCH: SPONSOR MONTHLY INCOME ================= */}
          {currentStep === 'q5_income' && (
            <motion.div
              key="q5_income"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[40px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                What is their estimated month
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  ly
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  income?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('sponsor_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ5Income('under_1.5l')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'under_1.5l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Less than ₹1.5 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        sponsorIncome === 'under_1.5l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'under_1.5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ5Income('1.5l_2.5l')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      sponsorIncome === '1.5l_2.5l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      ₹1.5 Lakhs to ₹2.5 Lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        sponsorIncome === '1.5l_2.5l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {sponsorIncome === '1.5l_2.5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ5Income('over_2.5l')}
                    className={`w-full sm:max-w-xs px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'over_2.5l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      More than ₹2.5 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        sponsorIncome === 'over_2.5l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'over_2.5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 5 NO BRANCH: RELATIVES IN THE UK ================= */}
          {currentStep === 'q5_relatives' && (
            <motion.div
              key="q5_relatives"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                Do you have any relatives{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  in
                </span>{' '}
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 bg-clip-text text-transparent font-medium">
                  the UK?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('relatives')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-md mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ5Relatives('yes')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      hasRelativesInUk === 'yes'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Yes</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        hasRelativesInUk === 'yes'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {hasRelativesInUk === 'yes' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ5Relatives('no')}
                    className={`px-6 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      hasRelativesInUk === 'no'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">No</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        hasRelativesInUk === 'no'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {hasRelativesInUk === 'no' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 6: EMPLOYMENT STATUS ================= */}
          {currentStep === 'q6_employment' && (
            <motion.div
              key="q6_employment"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                What is your employment{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-rose-500 bg-clip-text text-transparent font-medium">
                  status?
                </span>
              </h1>

              <div className="w-full max-w-lg mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Row 1 */}
                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('student')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'student'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Student</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'student'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'student' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('self_employed')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'self_employed'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Self Employed
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'self_employed'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'self_employed' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  {/* Row 2 */}
                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('employed')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'employed'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Employed</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'employed'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'employed' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('unemployed')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'unemployed'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Unemployed
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'unemployed'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'unemployed' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  {/* Row 3 */}
                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('retired')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'retired'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">Retired</span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'retired'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'retired' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ6Employment('homemaker')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      employmentStatus === 'homemaker'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Homemaker
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        employmentStatus === 'homemaker'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {employmentStatus === 'homemaker' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 7 (BRANCH FOR EMPLOYED/SELF-EMPLOYED): ANNUAL INCOME ================= */}
          {currentStep === 'q7_annual_income' && (
            <motion.div
              key="q7_annual_income"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              {/* Heading*/}
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                What is your annual{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  in
                </span>
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  come?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('annual_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              {/* 4 Cards 2x2 Grid */}
              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {/* Row 1 */}
                  <button
                    type="button"
                    onClick={() => handleAnswerQ7AnnualIncome('under_10l')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      annualIncome === 'under_10l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Less than ₹10 lakh
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        annualIncome === 'under_10l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {annualIncome === 'under_10l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ7AnnualIncome('10l_12l')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      annualIncome === '10l_12l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      ₹10 lakhs to ₹12 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        annualIncome === '10l_12l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {annualIncome === '10l_12l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  {/* Row 2 */}
                  <button
                    type="button"
                    onClick={() => handleAnswerQ7AnnualIncome('over_12l')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      annualIncome === 'over_12l'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      More than 12 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        annualIncome === 'over_12l'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {annualIncome === 'over_12l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ7AnnualIncome('na')}
                    className={`px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      annualIncome === 'na'
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs ring-1 ring-pink-100'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Not applicable
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        annualIncome === 'na'
                          ? 'border-2 border-black bg-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {annualIncome === 'na' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 8: TIES BACK TO INDIA ================= */}
          {currentStep === 'q8_ties' && (
            <motion.div
              key="q8_ties"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                What ties you back to{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-rose-500 bg-clip-text text-transparent font-medium">
                  India?
                </span>
              </h1>

              <button
                type="button"
                onClick={() => openInfo('ties')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask & how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => toggleTiesOption('family')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      tiesToIndia.includes('family')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Close family lives here
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        tiesToIndia.includes('family')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {tiesToIndia.includes('family') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTiesOption('properties')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      tiesToIndia.includes('properties')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Own physical properties here
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        tiesToIndia.includes('properties')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {tiesToIndia.includes('properties') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTiesOption('business')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      tiesToIndia.includes('business')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Have a business running
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        tiesToIndia.includes('business')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {tiesToIndia.includes('business') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTiesOption('no_close_ties')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      tiesToIndia.includes('no_close_ties')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Do not have close ties
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        tiesToIndia.includes('no_close_ties')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {tiesToIndia.includes('no_close_ties') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-6 sm:pt-8 flex justify-center">
                {tiesToIndia.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleContinueQ8Ties}
                    className="px-12 py-3 rounded-full bg-black hover:bg-slate-900 text-white font-medium text-sm flex items-center gap-1.5 shadow-md active:scale-98 transition-all cursor-pointer"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="px-12 py-3 rounded-full bg-[#E2E8F0] text-slate-400 font-medium text-sm cursor-not-allowed transition"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* ================= QUESTION 9: ADVISOR CONNECTION PREFERENCE ================= */}
          {currentStep === 'q9_advisor' && (
            <motion.div
              key="q9_advisor"
              initial={{ opacity: 0, x: slideDirection === 'forward' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection === 'forward' ? -24 : 24 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center text-center space-y-3"
            >
              {/* Heading*/}
              <h1 className="text-2xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight leading-snug max-w-2xl">
                How would you prefer to connect with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  your
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  advisor?
                </span>
              </h1>

              {/* 4 Cards 2x2 Grid */}
              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {/* Option 1: Live video guidance */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('video')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      advisorPreference.includes('video')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Live video guidance
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        advisorPreference.includes('video')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {advisorPreference.includes('video') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  {/* Option 2: Whatsapp chat */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('whatsapp')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      advisorPreference.includes('whatsapp')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Whatsapp chat
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        advisorPreference.includes('whatsapp')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {advisorPreference.includes('whatsapp') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  {/* Option 3: Chat support */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('chat')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      advisorPreference.includes('chat')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Chat support
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        advisorPreference.includes('chat')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {advisorPreference.includes('chat') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  {/* Option 4: Phone call */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('phone')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      advisorPreference.includes('phone')
                        ? 'bg-gradient-to-r from-white via-white to-pink-50/70 border-slate-300 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Phone call
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        advisorPreference.includes('phone')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {advisorPreference.includes('phone') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Continue Button */}
              <div className="pt-6 sm:pt-8 flex justify-center">
                {advisorPreference.length > 0 ? (
                  <button
                    type="button"
                    onClick={handleContinueQ9Advisor}
                    className="px-12 py-3 rounded-full bg-black hover:bg-slate-900 text-white font-medium text-sm flex items-center gap-1.5 shadow-md active:scale-98 transition-all cursor-pointer"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="px-12 py-3 rounded-full bg-[#E2E8F0] text-slate-400 font-medium text-sm cursor-not-allowed transition"
                  >
                    <span>Continue</span>
                    <span className="text-base">→</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ---------------- BOTTOM RIGHT EXPERT FLOATING CALLOUT ---------------- */}
      <UkFloatingExpert />

      {/* Info Modal */}
      {showInfoModal && (
        <WhyWeAskModal type={infoType} onClose={() => setShowInfoModal(false)} />
      )}
    </div>
  );
}
