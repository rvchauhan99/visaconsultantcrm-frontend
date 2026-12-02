'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowLeft, ArrowRight, Check, X, ShieldCheck } from 'lucide-react';
import { NewZealandFloatingExpert } from './NewZealandFloatingExpert';
import { VisaEvaluationReport } from '../common/VisaEvaluationReport';
import { EmbassyKnockLoader } from '../common/EmbassyKnockLoader';

const NewZealandCheckoutWizard = dynamic(
  () => import('./NewZealandCheckoutWizard').then((m) => m.NewZealandCheckoutWizard),
  { ssr: false }
);

// -------------------------------------------------------------
// Evaluating Process Loader (Between Question 8 & Evaluation Report)
// -------------------------------------------------------------
function NewZealandEvaluatingLoader({ onComplete }) {
  const steps = [
    'Analyzing your profile against 2026 INZ guidelines...',
    'Cross-checking financial maintenance benchmarks...',
    'Evaluating home country ties & travel compliance score...',
    'Benchmarking against 100,000+ New Zealand visa outcomes...',
    'Generating your personalized eligibility report...',
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600);

    const finishTimeout = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3000);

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
              transition={{ duration: 0.35 }}
              className="text-base sm:text-lg font-bold text-slate-800 leading-snug"
            >
              {steps[currentTextIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Subtle loading indicator dots */}
        <div className="flex items-center gap-1.5 pt-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentTextIndex
                  ? 'w-6 bg-[#585CE5]'
                  : i < currentTextIndex
                  ? 'w-2 bg-emerald-500'
                  : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Information Modal: "Why we ask & how it impacts your visa"
// -------------------------------------------------------------
function WhyWeAskModal({ type, onClose }) {
  const contentMap = {
    travel: {
      title: 'Previous Travel History',
      description:
        'Immigration New Zealand (INZ) assesses your international travel history as evidence that you are a genuine visitor who abides by visa conditions. Previous travel to countries like the US, UK, Schengen area, Canada, or Australia provides strong verification of compliance.',
    },
    funds: {
      title: 'Financial Capacity & Proof of Funds',
      description:
        'Under Immigration New Zealand visitor visa regulations, applicants must demonstrate sufficient unencumbered funds to maintain themselves during their stay. Standard benchmarks require at least NZ$1,000 per person per month of intended travel (or NZ$400/month if accommodation has been prepaid).',
    },
    funding: {
      title: 'Trip Sponsorship & Third-Party Funding',
      description:
        'If a family member, host, or organization is paying for your trip, INZ verifies their relationship to you, their residency status, and financial capability to guarantee that your stay will be fully supported.',
    },
    sponsor_income: {
      title: 'Sponsor Monthly Earnings',
      description:
        'Demonstrating stable monthly income ensures that covering your travel and living costs will not cause your sponsor or their household financial burden, which significantly strengthens approval rates.',
    },
    employment: {
      title: 'Employment & Home Country Ties',
      description:
        'Your employment status demonstrates ongoing commitments in India. An active salaried job, business ownership, university course, or pension indicates you have strong economic incentives to return to India after your holiday.',
    },
    annual_income: {
      title: 'Annual Income Verification',
      description:
        'Your regular earnings demonstrate financial stability and confirm that the anticipated New Zealand trip expenses represent a reasonable and proportionate expenditure compared to your standard income.',
    },
    nz_rejection: {
      title: 'Past Visa Applications & Decisions',
      description:
        'Under Section 58 of the Immigration Act 2009, full transparency regarding prior visa refusals for New Zealand or any other country is legally required. Genuine disclosure prevents complications and ensures smooth processing.',
    },
    relatives_home: {
      title: 'Family & Home Country Ties',
      description:
        'Immigration New Zealand evaluates personal, familial, and social ties to your home country to confirm that you have substantial commitments compelling your timely return to India at the conclusion of your visit.',
    },
  };

  const info = contentMap[type] || contentMap.travel;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200 select-none">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative animate-in zoom-in-95 duration-200 border border-slate-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-[#585CE5] mb-3">
          <ShieldCheck className="w-5 h-5 fill-[#585CE5] text-white" />
          <h3 className="font-bold text-slate-900 text-base">{info.title}</h3>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{info.description}</p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Main New Zealand Application Wizard Component
// -------------------------------------------------------------
export function NewZealandApplicationWizard() {
  const router = useRouter();

  // Screen 1 Loader state
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic Navigation State Machine with History Stack
  // Steps:
  // - 'q1_travel'
  // - 'q2_funds'
  // - 'q3_funding'
  // - 'q4_sponsor_income' (if Q3 = Yes)
  // - 'q5_employment'
  // - 'q6_annual_income' (if Q5 = Salaried or Self Employed)
  // - 'q7_nz_rejection'
  // - 'q8_relatives_home'
  // - 'evaluating' (Pulsing radar scanner loader)
  // - 'report' (Full evaluation report page)
  const [currentStep, setCurrentStep] = useState('q1_travel');
  const [history, setHistory] = useState(['q1_travel']);
  const [slideDirection, setSlideDirection] = useState('forward');

  // Answers State
  const [travelHistory, setTravelHistory] = useState([]); // Q1
  const [bankBalance, setBankBalance] = useState(null); // Q2: 'over_10l' | '5l_to_10l' | 'under_5l'
  const [isSomeoneFunding, setIsSomeoneFunding] = useState(null); // Q3: 'yes' | 'no'
  const [sponsorIncome, setSponsorIncome] = useState(null); // Q4: 'over_2_5l' | 'around_1_5l' | 'around_0_5l'
  const [employmentStatus, setEmploymentStatus] = useState(null); // Q5: 'student' | 'self_employed' | 'salaried' | 'unemployed' | 'retired' | 'homemaker'
  const [annualIncome, setAnnualIncome] = useState(null); // Q6: 'over_12l' | 'around_10l' | 'under_10l' | 'na'
  const [nzVisaRejected, setNzVisaRejected] = useState(null); // Q7: 'no' | 'yes'
  const [hasRelativesInHomeCountry, setHasRelativesInHomeCountry] = useState(null); // Q8: 'yes' | 'no'

  // Modal State
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoType, setInfoType] = useState('travel');

  // Dismiss initial loader after 1.8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Progress Bar width mapping smoothly across all steps
  const getProgressWidth = () => {
    switch (currentStep) {
      case 'q1_travel':
        return travelHistory.length > 0 ? '16%' : '12%';
      case 'q2_funds':
        return bankBalance ? '28%' : '22%';
      case 'q3_funding':
        return isSomeoneFunding ? '40%' : '34%';
      case 'q4_sponsor_income':
        return sponsorIncome ? '52%' : '46%';
      case 'q5_employment':
        return employmentStatus ? '64%' : '58%';
      case 'q6_annual_income':
        return annualIncome ? '76%' : '70%';
      case 'q7_nz_rejection':
        return nzVisaRejected ? '88%' : '82%';
      case 'q8_relatives_home':
        return hasRelativesInHomeCountry ? '96%' : '90%';
      case 'evaluating':
        return '100%';
      default:
        return '12%';
    }
  };

  // Helper to transition forward
  const navigateTo = (nextStepKey) => {
    setSlideDirection('forward');
    setHistory((prev) => [...prev, nextStepKey]);
    setCurrentStep(nextStepKey);
  };

  // Helper to go back using history stack
  const handlePrevStep = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const prevStep = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setSlideDirection('backward');
      setCurrentStep(prevStep);
    } else {
      router.push('/new-zealand');
    }
  };

  const openInfo = (type) => {
    setInfoType(type);
    setShowInfoModal(true);
  };

  // -------------------------------------------------------------
  // Question 1: Travel History Multi-Select
  // -------------------------------------------------------------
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

  const handleContinueTravel = () => {
    if (travelHistory.length > 0) {
      navigateTo('q2_funds');
    }
  };

  // -------------------------------------------------------------
  // Question 2: Bank Account Balance
  // -> Advances to Question 3
  // -------------------------------------------------------------
  const handleAnswerFunds = (value) => {
    setBankBalance(value);
    setTimeout(() => {
      navigateTo('q3_funding');
    }, 260);
  };

  const handleNextFunds = () => {
    if (bankBalance) {
      navigateTo('q3_funding');
    }
  };

  // -------------------------------------------------------------
  // Question 3: Is someone else funding your trip?
  // Rule:
  // - If Yes -> Question 4 (Sponsor Monthly Income)
  // - If No  -> Question 5 (Employment Status)
  // -------------------------------------------------------------
  const handleAnswerFunding = (answer) => {
    setIsSomeoneFunding(answer);
    setTimeout(() => {
      if (answer === 'yes') {
        navigateTo('q4_sponsor_income');
      } else {
        navigateTo('q5_employment');
      }
    }, 260);
  };

  // -------------------------------------------------------------
  // Question 4: Sponsor Monthly Income
  // Reached if Q3 is Yes.
  // Rule: Either user answers No on Q3 or answer anything on Q4 -> Question 5
  // -------------------------------------------------------------
  const handleAnswerSponsorIncome = (value) => {
    setSponsorIncome(value);
    setTimeout(() => {
      navigateTo('q5_employment');
    }, 260);
  };

  const handleNextSponsorIncome = () => {
    if (sponsorIncome) {
      navigateTo('q5_employment');
    }
  };

  // -------------------------------------------------------------
  // Question 5: Employment Status
  // Rule:
  // - If Salaried or Self Employed -> Question 6 (Annual Income)
  // - If anything else -> Question 7 (NZ Visa Rejected)
  // -------------------------------------------------------------
  const handleAnswerEmployment = (statusKey) => {
    setEmploymentStatus(statusKey);
    setTimeout(() => {
      if (statusKey === 'salaried' || statusKey === 'self_employed') {
        navigateTo('q6_annual_income');
      } else {
        navigateTo('q7_nz_rejection');
      }
    }, 260);
  };

  // -------------------------------------------------------------
  // Question 6: Annual Income
  // Reached if Q5 is Salaried or Self Employed.
  // Rule: Any selection -> Question 7 (NZ Visa Rejected)
  // -------------------------------------------------------------
  const handleAnswerAnnualIncome = (value) => {
    setAnnualIncome(value);
    setTimeout(() => {
      navigateTo('q7_nz_rejection');
    }, 260);
  };

  // -------------------------------------------------------------
  // Question 7: NZ Visa Application Rejected?
  // -> Advances to Question 8 (Relatives in home country)
  // -------------------------------------------------------------
  const handleAnswerNzRejection = (value) => {
    setNzVisaRejected(value);
    setTimeout(() => {
      navigateTo('q8_relatives_home');
    }, 260);
  };

  // -------------------------------------------------------------
  // Question 8: Relatives in Home Country
  // -> Advances to evaluating scanner loader -> Evaluation report page
  // -------------------------------------------------------------
  const handleAnswerRelativesHome = (answer) => {
    setHasRelativesInHomeCountry(answer);
    setTimeout(() => {
      navigateTo('evaluating');
    }, 260);
  };

  // Framer Motion Slide Variants for ultra-smooth transitions
  const slideVariants = {
    enter: (direction) => ({
      x: direction === 'forward' ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction === 'forward' ? -40 : 40,
      opacity: 0,
    }),
  };

  // Render initial Loading Screen
  if (isLoading) {
    return <EmbassyKnockLoader />;
  }

  // Render Evaluating Process Loader Screen
  if (currentStep === 'evaluating') {
    return <NewZealandEvaluatingLoader onComplete={() => setCurrentStep('report')} />;
  }

  // Render Full Evaluation Report Screen (same as Canada and UK)
  if (currentStep === 'report') {
    const scores = {
      finances: bankBalance === 'over_10l' ? 88 : bankBalance === '5l_to_10l' ? 75 : 48,
      travel: travelHistory.length > 0 && !travelHistory.includes('first_trip') ? 85 : 45,
      family: hasRelativesInHomeCountry === 'yes' ? 85 : 40,
      employment: employmentStatus === 'salaried' || employmentStatus === 'self_employed' ? 88 : 55,
      ties: hasRelativesInHomeCountry === 'yes' || employmentStatus === 'salaried' || employmentStatus === 'self_employed' ? 85 : 50,
    };

    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        {/* Top Header matching Canada and UK */}
        <header className="w-full pt-4 sm:pt-6 pb-2 border-b border-slate-100">
          <div className="w-full px-6 sm:px-12 flex items-center justify-between">
            <Link href="/new-zealand" className="flex items-center gap-1.5 group cursor-pointer">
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
          country="new-zealand"
          countryName="New Zealand"
          flag="🇳🇿"
          validity="up to 9 months"
          guaranteeDate="03 Nov 2026"
          tiesLabel="Home Ties"
          scores={scores}
          onStartApplication={() => {
            import('@/lib/api/applications').then(({ applicationsApi }) => {
              applicationsApi.saveDraft({
                visa_product_id: '389996dd-5a88-40eb-a620-caa6e9c3bc07',
                country_code: 'NZ',
                travelers_count: 1,
                answers: {
                  employmentStatus,
                  bankBalance,
                  isSomeoneFunding,
                },
              }).then((res) => {
                if (res?.id && typeof window !== 'undefined') {
                  sessionStorage.setItem('nz_draft_id', res.id);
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

  // Render Full Post-Evaluation Application & Checkout Wizard
  if (currentStep === 'checkout') {
    return (
      <NewZealandCheckoutWizard
        initialEmployment={employmentStatus || 'unemployed'}
        initialBankBalance={bankBalance || '5l_to_10l'}
        initialFunding={isSomeoneFunding || 'no'}
        onBackToReport={() => setCurrentStep('report')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between select-none relative font-sans">
      {/* ---------------- TOP HEADER (amaravisa logo + progress bar) ---------------- */}
      <header className="w-full pt-4 sm:pt-6 pb-2">
        <div className="w-full px-6 sm:px-12 flex items-center justify-between">
          {/* amaravisa Logo (instead of amaravisa as requested by user) */}
          <Link href="/new-zealand" className="flex items-center gap-1.5 group cursor-pointer">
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

          {/* Right Action: Next question link when an answer is selected */}
          {currentStep === 'q2_funds' && bankBalance && (
            <button
              type="button"
              onClick={handleNextFunds}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer"
            >
              <span>Next question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === 'q4_sponsor_income' && sponsorIncome && (
            <button
              type="button"
              onClick={handleNextSponsorIncome}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer"
            >
              <span>Next question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Vibrant Gradient Progress Bar matching UK & Canada */}
        <div className="w-full px-6 sm:px-12 mt-3">
          <div className="w-full bg-slate-100/60 h-[3.5px] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B]"
              animate={{ width: getProgressWidth() }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>
        </div>

        {/* Previous Question Button for Steps after Question 1 */}
        {currentStep !== 'q1_travel' && (
          <div className="w-full px-6 sm:px-12 mt-4">
            <button
              type="button"
              onClick={handlePrevStep}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous question</span>
            </button>
          </div>
        )}
      </header>

      {/* ---------------- MAIN QUESTIONS CONTAINER ---------------- */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center py-6 sm:py-10">
        <AnimatePresence mode="wait" custom={slideDirection}>
          {/* ======================================================== */}
          {/* QUESTION 1: Travel History                                */}
          {/* ======================================================== */}
          {currentStep === 'q1_travel' && (
            <motion.div
              key="q1_travel"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-4"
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
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('us')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('us')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10 bg-white'
                        : 'bg-white border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      United States
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('us')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('us') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTravelOption('uk')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('uk')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10 bg-white'
                        : 'bg-white border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      United Kingdom
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('uk')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('uk') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('schengen')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('schengen')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10 bg-white'
                        : 'bg-white border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Schengen Area
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('schengen')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('schengen') && (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTravelOption('other')}
                    className={`w-full px-5 py-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('other')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10 bg-white'
                        : 'bg-white border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      Other countries
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        travelHistory.includes('other')
                          ? 'bg-black text-white'
                          : 'border border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('other') && (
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
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10 bg-white'
                        : 'bg-white border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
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
                    onClick={handleContinueTravel}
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

          {/* ======================================================== */}
          {/* QUESTION 2: Bank Account Balance                          */}
          {/* ======================================================== */}
          {currentStep === 'q2_funds' && (
            <motion.div
              key="q2_funds"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Typically, how much do you hold in your bank account (can{' '}
                <span className="bg-gradient-to-r from-[#7c3aed] via-[#c026d3] to-[#ea580c] bg-clip-text text-transparent font-bold">
                  include multiple accounts
                </span>
                )
              </h2>

              <button
                type="button"
                onClick={() => openInfo('funds')}
                className="inline-flex items-center gap-1.5 text-xs text-[#585CE5] font-semibold hover:underline cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#585CE5]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerFunds('over_10l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      bankBalance === 'over_10l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      ₹10 Lakhs or more
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        bankBalance === 'over_10l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {bankBalance === 'over_10l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerFunds('5l_to_10l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      bankBalance === '5l_to_10l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      ₹5 Lakhs to ₹10 Lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        bankBalance === '5l_to_10l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {bankBalance === '5l_to_10l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleAnswerFunds('under_5l')}
                    className={`w-full sm:max-w-md flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      bankBalance === 'under_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Less than ₹5 Lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        bankBalance === 'under_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {bankBalance === 'under_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 3: Is someone else funding your trip?            */}
          {/* ======================================================== */}
          {currentStep === 'q3_funding' && (
            <motion.div
              key="q3_funding"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Is someone else funding{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-medium">
                  your trip?
                </span>
              </h2>

              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerFunding('yes')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    isSomeoneFunding === 'yes'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Yes
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      isSomeoneFunding === 'yes' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {isSomeoneFunding === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerFunding('no')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    isSomeoneFunding === 'no'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    No
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      isSomeoneFunding === 'no' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {isSomeoneFunding === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 4: Sponsor Monthly Income                        */}
          {/* ======================================================== */}
          {currentStep === 'q4_sponsor_income' && (
            <motion.div
              key="q4_sponsor_income"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What is their estimated{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-medium">
                  monthly
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  income?
                </span>
              </h2>

              <button
                type="button"
                onClick={() => openInfo('sponsor_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerSponsorIncome('over_2_5l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'over_2_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      ₹2.5 Lakhs or more
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        sponsorIncome === 'over_2_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'over_2_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerSponsorIncome('around_1_5l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'around_1_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Around ₹1.5 Lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        sponsorIncome === 'around_1_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'around_1_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleAnswerSponsorIncome('around_0_5l')}
                    className={`w-full sm:max-w-md flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'around_0_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Around ₹0.5 Lakhs or less
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        sponsorIncome === 'around_0_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'around_0_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 5: Employment Status                             */}
          {/* ======================================================== */}
          {currentStep === 'q5_employment' && (
            <motion.div
              key="q5_employment"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What is your employment{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-medium">
                  status?
                </span>
              </h2>

              <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('student')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'student'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Student
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'student' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'student' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('self_employed')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'self_employed'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Self Employed
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'self_employed' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'self_employed' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('salaried')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'salaried'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Salaried
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'salaried' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'salaried' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('unemployed')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'unemployed'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Unemployed
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'unemployed' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'unemployed' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('retired')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'retired'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Retired
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'retired' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'retired' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerEmployment('homemaker')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'homemaker'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Homemaker
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'homemaker' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'homemaker' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 6: Annual Income                                 */}
          {/* ======================================================== */}
          {currentStep === 'q6_annual_income' && (
            <motion.div
              key="q6_annual_income"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What was your annual{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-medium">
                  income?
                </span>
              </h2>

              <button
                type="button"
                onClick={() => openInfo('annual_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] hover:text-[#1D4ED8] font-medium transition cursor-pointer pt-1"
              >
                <Shield className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerAnnualIncome('over_12l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'over_12l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    ₹12 LPA or more
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      annualIncome === 'over_12l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {annualIncome === 'over_12l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerAnnualIncome('around_10l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'around_10l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Around ₹10 LPA
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      annualIncome === 'around_10l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {annualIncome === 'around_10l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerAnnualIncome('under_10l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'under_10l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Less than ₹10 LPA
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      annualIncome === 'under_10l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {annualIncome === 'under_10l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerAnnualIncome('na')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'na'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Not applicable/no income
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      annualIncome === 'na' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {annualIncome === 'na' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 7: NZ Visa Application Rejected?                */}
          {/* ======================================================== */}
          {currentStep === 'q7_nz_rejection' && (
            <motion.div
              key="q7_nz_rejection"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Were you ever not approved for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium">
                  a NZ
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  visa?
                </span>
              </h2>

              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerNzRejection('no')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    nzVisaRejected === 'no'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    No
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      nzVisaRejected === 'no' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {nzVisaRejected === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerNzRejection('yes')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    nzVisaRejected === 'yes'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Yes
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      nzVisaRejected === 'yes' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {nzVisaRejected === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* QUESTION 8: Close relatives in home country?*/}
          {/* ======================================================== */}
          {currentStep === 'q8_relatives_home' && (
            <motion.div
              key="q8_relatives_home"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Main Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-serif font-normal text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Do you have close relatives in your
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-medium">
                  home
                </span>{' '}
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 bg-clip-text text-transparent font-medium">
                  country?
                </span>
              </h2>

              {/* Two Option Cards side-by-side*/}
              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* Option 1: Yes */}
                <button
                  type="button"
                  onClick={() => handleAnswerRelativesHome('yes')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    hasRelativesInHomeCountry === 'yes'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Yes
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      hasRelativesInHomeCountry === 'yes' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {hasRelativesInHomeCountry === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                {/* Option 2: No */}
                <button
                  type="button"
                  onClick={() => handleAnswerRelativesHome('no')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    hasRelativesInHomeCountry === 'no'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    No
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      hasRelativesInHomeCountry === 'no' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {hasRelativesInHomeCountry === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ---------------- FLOATING BOTTOM EXPERT WIDGET ---------------- */}
      <NewZealandFloatingExpert />

      {/* Info Modal */}
      {showInfoModal && (
        <WhyWeAskModal type={infoType} onClose={() => setShowInfoModal(false)} />
      )}
    </div>
  );
}
