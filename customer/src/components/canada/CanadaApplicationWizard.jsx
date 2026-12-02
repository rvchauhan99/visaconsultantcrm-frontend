'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowLeft, ArrowRight, X, ShieldCheck, Check } from 'lucide-react';
import { CanadaFloatingExpert } from './CanadaFloatingExpert';
import { VisaEvaluationReport } from '../common/VisaEvaluationReport';
import { EmbassyKnockLoader } from '../common/EmbassyKnockLoader';

const CanadaCheckoutWizard = dynamic(
  () => import('./CanadaCheckoutWizard').then((m) => m.CanadaCheckoutWizard),
  { ssr: false }
);

// -------------------------------------------------------------
// Evaluating Process Loader (Between Advisor preference & Result)
// -------------------------------------------------------------
function CanadaEvaluatingLoader({ onComplete }) {
  const steps = [
    'Analyzing your profile against 2026 IRCC guidelines...',
    'Cross-checking proof of funds & financial benchmarks...',
    'Evaluating Canadian ties & travel compliance score...',
    'Benchmarking against 100,000+ Canada visa outcomes...',
    'Generating your personalized eligibility report...',
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600);

    const finishTimeout = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3200);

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
// Information Modal for "Why we ask & how it impacts your visa"
// -------------------------------------------------------------
function WhyWeAskModal({ type, onClose }) {
  const contentMap = {
    funds: {
      title: 'Financial Capacity & Proof of Funds',
      description:
        'Immigration, Refugees and Citizenship Canada (IRCC) requires proof that you have unencumbered, readily available funds to cover your entire travel, accommodation, and living costs in Canada without seeking unauthorized employment.',
    },
    sponsor: {
      title: 'Trip Sponsorship & Third-Party Funding',
      description:
        'If a host, family member, or company is sponsoring your travel to Canada, visa officers assess their financial standing, employment credentials, and exact relationship to you to confirm genuine and credible support.',
    },
    sponsor_income: {
      title: 'Sponsor Monthly Income',
      description:
        'Demonstrating that your sponsor earns stable monthly income confirms that funding your visit will not cause them or their household financial burden, which significantly strengthens approval rates.',
    },
    employment: {
      title: 'Employment & Occupation Ties',
      description:
        'Your employment status demonstrates ongoing commitments in India. An active job, business, university course, or pension indicates you have strong economic incentives to return to India after your holiday.',
    },
    travel: {
      title: 'Previous Travel History',
      description:
        'IRCC considers past international travel as evidence that you are a genuine visitor who respects immigration rules. Having prior visas to countries like the US, UK, Schengen zone, or Australia significantly strengthens your Canadian approval odds.',
    },
    annual_income: {
      title: 'Annual Income Verification',
      description:
        'Your annual income demonstrates financial stability and confirms that the anticipated Canadian trip expenses represent a reasonable and proportionate expenditure compared to your regular earnings.',
    },
    refusal: {
      title: 'Prior Visa Decisions',
      description:
        'Under Canadian immigration law (IRPA Section 16), you must truthfully declare any previous visa refusals for Canada or any other country. Canada cross-references biometric databases with the USA, UK, and Australia; full transparency is vital.',
    },
    relatives: {
      title: 'Family & Relatives in Canada',
      description:
        'Declaring relatives living as Canadian citizens or permanent residents helps establish whether you have legitimate accommodation and support in Canada, while demonstrating your intention to return home.',
    },
  };

  const info = contentMap[type] || contentMap.funds;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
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
// Main Canada Application Wizard Component
// -------------------------------------------------------------
export function CanadaApplicationWizard() {
  const router = useRouter();

  // Screen 1 Loader state
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic Navigation State Machine with History Stack
  // Steps:
  // - 'q1_funds'
  // - 'q2_sponsor'
  // - 'q3_sponsor_income' (if Q2 = Yes)
  // - 'q4_employment'
  // - 'q5_travel_history' (if Q4 != employed/self_employed)
  // - 'q5_annual_income' (if Q4 = employed/self_employed)
  // - 'q6_visa_refusal'
  // - 'q7_relatives' (Relatives in Canada)
  // - 'q8_advisor' (Advisor preferences)
  // - 'evaluating' (Loading screen before next page)
  const [currentStep, setCurrentStep] = useState('q1_funds');
  const [history, setHistory] = useState(['q1_funds']);
  const [slideDirection, setSlideDirection] = useState('forward');

  // Answers State
  const [bankBalance, setBankBalance] = useState(null); // Q1: 'over_8l' | 'under_8l'
  const [isSomeoneFunding, setIsSomeoneFunding] = useState(null); // Q2: 'yes' | 'no'
  const [sponsorIncome, setSponsorIncome] = useState(null); // Q3: 'under_1_5l' | '1_5l_to_2_5l' | 'over_2_5l'
  const [employmentStatus, setEmploymentStatus] = useState(null); // Q4
  const [travelHistory, setTravelHistory] = useState([]); // Q5 Travel
  const [annualIncome, setAnnualIncome] = useState(null); // Q5 Income
  const [visaRefusal, setVisaRefusal] = useState(null); // Q6 Refusal
  const [hasRelativesInCanada, setHasRelativesInCanada] = useState(null); // Q7 Relatives
  const [advisorPreferences, setAdvisorPreferences] = useState([]); // Q8 Advisor

  // Modal State
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoType, setInfoType] = useState('funds');

  // Dismiss initial loader after 1.8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Progress Bar width mapping smoothly to all steps
  const getProgressWidth = () => {
    switch (currentStep) {
      case 'q1_funds':
        return bankBalance ? '15%' : '10%';
      case 'q2_sponsor':
        return '24%';
      case 'q3_sponsor_income':
        return '34%';
      case 'q4_employment':
        return '46%';
      case 'q5_travel_history':
      case 'q5_annual_income':
        return '58%';
      case 'q6_visa_refusal':
        return '72%';
      case 'q7_relatives':
        return '84%';
      case 'q8_advisor':
        return '95%';
      case 'evaluating':
        return '100%';
      default:
        return '10%';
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
      router.push('/canada');
    }
  };

  const openInfo = (type) => {
    setInfoType(type);
    setShowInfoModal(true);
  };

  // -------------------------------------------------------------
  // Step Handlers
  // -------------------------------------------------------------
  // Q1: Bank balance
  const handleAnswerQ1 = (value) => {
    setBankBalance(value);
    setTimeout(() => {
      navigateTo('q2_sponsor');
    }, 260);
  };

  const handleNextQ1 = () => {
    if (bankBalance) {
      navigateTo('q2_sponsor');
    }
  };

  // Q2: Is someone else funding your trip?
  // If Yes -> Q3 Sponsor Income
  // If No -> Q4 Employment Status
  const handleAnswerQ2 = (answer) => {
    setIsSomeoneFunding(answer);
    setTimeout(() => {
      if (answer === 'yes') {
        navigateTo('q3_sponsor_income');
      } else {
        navigateTo('q4_employment');
      }
    }, 260);
  };

  // Q3: Sponsor monthly income -> Q4 Employment Status
  const handleAnswerQ3 = (incomeTier) => {
    setSponsorIncome(incomeTier);
    setTimeout(() => {
      navigateTo('q4_employment');
    }, 260);
  };

  // Q4: Employment Status
  // If Employed or Self Employed -> Q5 Annual Income
  // Else (Student, Unemployed, Retired, Homemaker) -> Q5 Travel History
  const handleAnswerQ4Employment = (statusKey) => {
    setEmploymentStatus(statusKey);
    setTimeout(() => {
      if (statusKey === 'employed' || statusKey === 'self_employed') {
        navigateTo('q5_annual_income');
      } else {
        navigateTo('q5_travel_history');
      }
    }, 260);
  };

  // Q5 Travel History: Multi-select toggle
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
      // After 2 -> 4 (Visa Refusal)
      navigateTo('q6_visa_refusal');
    }
  };

  // Q5 Annual Income -> 4 (Visa Refusal)
  const handleAnswerQ5AnnualIncome = (incomeTier) => {
    setAnnualIncome(incomeTier);
    setTimeout(() => {
      navigateTo('q6_visa_refusal');
    }, 260);
  };

  // Q6 Visa Refusal -> Q7 Relatives in Canada
  const handleAnswerQ6Refusal = (answer) => {
    setVisaRefusal(answer);
    setTimeout(() => {
      navigateTo('q7_relatives');
    }, 260);
  };

  // Q7 Relatives in Canada -> Q8 Advisor Preferences
  const handleAnswerQ7Relatives = (answer) => {
    setHasRelativesInCanada(answer);
    setTimeout(() => {
      navigateTo('q8_advisor');
    }, 260);
  };

  // Q8 Advisor Preference: Multi-select toggle
  const toggleAdvisorOption = (prefId) => {
    setAdvisorPreferences((prev) => {
      if (prev.includes(prefId)) {
        return prev.filter((id) => id !== prefId);
      } else {
        return [...prev, prefId];
      }
    });
  };

  const handleContinueAdvisor = () => {
    if (advisorPreferences.length > 0) {
      // As requested: "After that the page should appear after loading that i will let you know"
      navigateTo('evaluating');
    }
  };

  // Framer Motion Slide Variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction === 'forward' ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction === 'forward' ? -50 : 50,
      opacity: 0,
    }),
  };

  // Render initial Loading Screen
  if (isLoading) {
    return <EmbassyKnockLoader />;
  }

  // Render Evaluating Process Loader Screen
  if (currentStep === 'evaluating') {
    return <CanadaEvaluatingLoader onComplete={() => setCurrentStep('report')} />;
  }

  // Render Full Evaluation Report Screen
  if (currentStep === 'report') {
    const scores = {
      finances: bankBalance === 'over_8l' ? 85 : 48,
      travel: travelHistory.length > 0 && !travelHistory.includes('first_trip') ? 80 : 45,
      family: hasRelativesInCanada === 'yes' ? 80 : 40,
      employment: employmentStatus === 'employed' || employmentStatus === 'self_employed' ? 88 : 55,
      ties: employmentStatus === 'employed' || employmentStatus === 'self_employed' || bankBalance === 'over_8l' ? 85 : 50,
    };

    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between font-sans">
        {/* Top Header*/}
        <header className="w-full pt-4 sm:pt-6 pb-2 border-b border-slate-100">
          <div className="w-full px-6 sm:px-12 flex items-center justify-between">
            <Link href="/canada" className="flex items-center gap-1.5 group cursor-pointer">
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
          country="canada"
          countryName="Canada"
          flag="🇨🇦"
          validity="up to 10 years"
          guaranteeDate="24th Jan"
          tiesLabel="CA Ties"
          scores={scores}
          onStartApplication={() => {
            import('@/lib/api/applications').then(({ applicationsApi }) => {
              applicationsApi.saveDraft({
                visa_product_id: '51df0a42-73bf-47fe-91d3-db9babcb0e9f',
                country_code: 'CA',
                travelers_count: 1,
                answers: {
                  employmentStatus,
                  bankBalance,
                  isSomeoneFunding,
                },
              }).then((res) => {
                if (res?.id && typeof window !== 'undefined') {
                  sessionStorage.setItem('ca_draft_id', res.id);
                }
              }).catch(() => {});
            });
            setCurrentStep('checkout');
          }}
          onEditAnswers={() => {
            setCurrentStep('q1_funds');
            setHistory(['q1_funds']);
          }}
        />
      </div>
    );
  }

  // Render Full Post-Evaluation Application & Checkout Wizard
  if (currentStep === 'checkout') {
    return (
      <CanadaCheckoutWizard
        initialEmployment={employmentStatus || 'unemployed'}
        initialBankBalance={bankBalance || 'over_8l'}
        initialFunding={isSomeoneFunding || 'no'}
        onBackToReport={() => setCurrentStep('report')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between select-none relative font-sans">
      {/* ---------------- TOP HEADER ---------------- */}
      <header className="w-full pt-4 sm:pt-6 pb-2">
        <div className="w-full px-6 sm:px-12 flex items-center justify-between">
          {/* amaravisa Logo (instead of amaravisa as requested by user) */}
          <Link href="/canada" className="flex items-center gap-1.5 group cursor-pointer">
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

          {/* Right Action: Next Question link for Q1 */}
          {currentStep === 'q1_funds' && bankBalance && (
            <button
              type="button"
              onClick={handleNextQ1}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer"
            >
              <span>Next question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Vibrant Gradient Progress Bar */}
        <div className="w-full px-6 sm:px-12 mt-3">
          <div className="w-full bg-slate-100/60 h-[3.5px] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#EC4899] to-[#F59E0B]"
              animate={{ width: getProgressWidth() }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>
        </div>

        {/* Previous Question Button for Steps after Q1 */}
        {currentStep !== 'q1_funds' && (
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
          {/* STEP 1: Bank Account Funds                                */}
          {/* ======================================================== */}
          {currentStep === 'q1_funds' && (
            <motion.div
              key="q1_funds"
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

              <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerQ1('over_8l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    bankBalance === 'over_8l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    ₹8 Lakhs or more
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      bankBalance === 'over_8l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {bankBalance === 'over_8l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswerQ1('under_8l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    bankBalance === 'under_8l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Less than ₹8 Lakhs
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      bankBalance === 'under_8l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {bankBalance === 'under_8l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* STEP 2: Is someone else funding your trip?                */}
          {/* ======================================================== */}
          {currentStep === 'q2_sponsor' && (
            <motion.div
              key="q2_sponsor"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Is someone else funding{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#f43f5e] bg-clip-text text-transparent font-bold">
                  your trip?
                </span>
              </h2>

              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => handleAnswerQ2('yes')}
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
                  onClick={() => handleAnswerQ2('no')}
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
          {/* STEP 3: Sponsor Monthly Income (if Q2 = Yes)              */}
          {/* ======================================================== */}
          {currentStep === 'q3_sponsor_income' && (
            <motion.div
              key="q3_sponsor_income"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What is their estimated{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#9333ea] to-[#ea580c] bg-clip-text text-transparent font-bold">
                  monthly income?
                </span>
              </h2>

              <button
                type="button"
                onClick={() => openInfo('sponsor_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#585CE5] font-semibold hover:underline cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#585CE5]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              <div className="w-full max-w-xl mx-auto space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ3('under_1_5l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'under_1_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Less than ₹1.5 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        sponsorIncome === 'under_1_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {sponsorIncome === 'under_1_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAnswerQ3('1_5l_to_2_5l')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === '1_5l_to_2_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      ₹1.5 lakhs to ₹2.5 lakhs
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        sponsorIncome === '1_5l_to_2_5l' ? 'border-slate-900' : 'border-slate-300'
                      }`}
                    >
                      {sponsorIncome === '1_5l_to_2_5l' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleAnswerQ3('over_2_5l')}
                    className={`w-full sm:max-w-sm flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      sponsorIncome === 'over_2_5l'
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      More than ₹2.5 lakhs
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
                </div>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* STEP 4: Employment Status */}
          {/* ======================================================== */}
          {currentStep === 'q4_employment' && (
            <motion.div
              key="q4_employment"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What is your employment{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#f43f5e] bg-clip-text text-transparent font-bold">
                  status?
                </span>
              </h2>

              {/* 2-Column Options Grid (6 options)*/}
              <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* 1. Student */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('student')}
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

                {/* 2. Self Employed */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('self_employed')}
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

                {/* 3. Employed */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('employed')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    employmentStatus === 'employed'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Employed
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      employmentStatus === 'employed' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {employmentStatus === 'employed' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                {/* 4. Unemployed */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('unemployed')}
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

                {/* 5. Retired */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('retired')}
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

                {/* 6. Homemaker */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ4Employment('homemaker')}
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
          {/* STEP 5A: Travel History */}
          {/* (If Employment is NOT Employed or Self Employed)          */}
          {/* ======================================================== */}
          {currentStep === 'q5_travel_history' && (
            <motion.div
              key="q5_travel_history"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Have you travelled to any of{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#f43f5e] bg-clip-text text-transparent font-bold">
                  these places?
                </span>
              </h2>

              {/* Why we ask link */}
              <button
                type="button"
                onClick={() => openInfo('travel')}
                className="inline-flex items-center gap-1.5 text-xs text-[#585CE5] font-semibold hover:underline cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#585CE5]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              {/* Multi-select Cards Grid*/}
              <div className="w-full max-w-xl mx-auto space-y-4 pt-4">
                {/* Row 1: US & UK */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* United States */}
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('us')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('us')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      United States
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        travelHistory.includes('us')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('us') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {/* United Kingdom */}
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('uk')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('uk')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      United Kingdom
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        travelHistory.includes('uk')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('uk') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Row 2: Schengen Area & Other countries */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Schengen Area */}
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('schengen')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('schengen')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Schengen Area
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        travelHistory.includes('schengen')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('schengen') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {/* Other countries */}
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('other')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('other')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Other countries
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        travelHistory.includes('other')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('other') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Row 3: First international trip (exclusive option) */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => toggleTravelOption('first_trip')}
                    className={`w-full sm:max-w-md flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      travelHistory.includes('first_trip')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      First international trip
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        travelHistory.includes('first_trip')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {travelHistory.includes('first_trip') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Continue Button*/}
              <div className="pt-4 flex justify-center w-full">
                <button
                  type="button"
                  onClick={handleContinueTravel}
                  disabled={travelHistory.length === 0}
                  className={`w-full max-w-[280px] py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                    travelHistory.length > 0
                      ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 active:scale-98'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* STEP 5B: Annual Income */}
          {/* (If Employment IS Employed or Self Employed)              */}
          {/* ======================================================== */}
          {currentStep === 'q5_annual_income' && (
            <motion.div
              key="q5_annual_income"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                What is your annual{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#ea580c] bg-clip-text text-transparent font-bold">
                  income?
                </span>
              </h2>

              {/* Why we ask link */}
              <button
                type="button"
                onClick={() => openInfo('annual_income')}
                className="inline-flex items-center gap-1.5 text-xs text-[#585CE5] font-semibold hover:underline cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#585CE5]" />
                <span>Why we ask &amp; how it impacts your visa</span>
              </button>

              {/* 2x2 Options Grid*/}
              <div className="w-full max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* 1. Less than ₹10 lakhs */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ5AnnualIncome('under_10l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'under_10l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Less than ₹10 lakhs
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

                {/* 2. ₹10 lakhs to ₹12 lakhs */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ5AnnualIncome('10l_to_12l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === '10l_to_12l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    ₹10 lakhs to ₹12 lakhs
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      annualIncome === '10l_to_12l' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {annualIncome === '10l_to_12l' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                {/* 3. More than ₹12 lakhs */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ5AnnualIncome('over_12l')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'over_12l'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    More than ₹12 lakhs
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

                {/* 4. Not applicable */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ5AnnualIncome('na')}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    annualIncome === 'na'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Not applicable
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
          {/* STEP 6: Visa Application Rejected?                        */}
          {/* ======================================================== */}
          {currentStep === 'q6_visa_refusal' && (
            <motion.div
              key="q6_visa_refusal"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Have you ever had a visa application{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#ea580c] bg-clip-text text-transparent font-bold">
                  rejected?
                </span>
              </h2>

              {/* Two Option Cards side-by-side */}
              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* Option 1: Yes */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ6Refusal('yes')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    visaRefusal === 'yes'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Yes
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      visaRefusal === 'yes' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {visaRefusal === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                {/* Option 2: No */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ6Refusal('no')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    visaRefusal === 'no'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    No
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      visaRefusal === 'no' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {visaRefusal === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* STEP 7: Relatives in Canada */}
          {/* ======================================================== */}
          {currentStep === 'q7_relatives' && (
            <motion.div
              key="q7_relatives"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                Do you have any close relatives{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#f43f5e] bg-clip-text text-transparent font-bold">
                  in Canada?
                </span>
              </h2>

              {/* Two Option Cards side-by-side*/}
              <div className="w-full max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {/* Option 1: Yes */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ7Relatives('yes')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    hasRelativesInCanada === 'yes'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    Yes
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      hasRelativesInCanada === 'yes' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {hasRelativesInCanada === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>

                {/* Option 2: No */}
                <button
                  type="button"
                  onClick={() => handleAnswerQ7Relatives('no')}
                  className={`w-full flex items-center justify-between px-7 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                    hasRelativesInCanada === 'no'
                      ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                      : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-800">
                    No
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      hasRelativesInCanada === 'no' ? 'border-slate-900' : 'border-slate-300'
                    }`}
                  >
                    {hasRelativesInCanada === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    )}
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ======================================================== */}
          {/* STEP 8: Advisor Preference */}
          {/* ======================================================== */}
          {currentStep === 'q8_advisor' && (
            <motion.div
              key="q8_advisor"
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="w-full flex flex-col items-center text-center space-y-6"
            >
              {/* Headline*/}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight text-center max-w-2xl mx-auto leading-snug">
                How would you prefer to connect with{' '}
                <span className="bg-gradient-to-r from-[#585CE5] via-[#a855f7] to-[#ea580c] bg-clip-text text-transparent font-bold">
                  your advisor?
                </span>
              </h2>

              {/* 2x2 Options Grid*/}
              <div className="w-full max-w-xl mx-auto space-y-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Option 1: Live video guidance */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('live_video')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      advisorPreferences.includes('live_video')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Live video guidance
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        advisorPreferences.includes('live_video')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {advisorPreferences.includes('live_video') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {/* Option 2: Whatsapp chat */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('whatsapp')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      advisorPreferences.includes('whatsapp')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Whatsapp chat
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        advisorPreferences.includes('whatsapp')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {advisorPreferences.includes('whatsapp') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Option 3: Chat Support */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('chat_support')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      advisorPreferences.includes('chat_support')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Chat Support
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        advisorPreferences.includes('chat_support')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {advisorPreferences.includes('chat_support') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {/* Option 4: Phone call */}
                  <button
                    type="button"
                    onClick={() => toggleAdvisorOption('phone_call')}
                    className={`w-full flex items-center justify-between px-6 py-4 rounded-full border bg-white transition-all duration-200 cursor-pointer ${
                      advisorPreferences.includes('phone_call')
                        ? 'border-slate-900 shadow-md ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400 hover:shadow-xs'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-800">
                      Phone call
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        advisorPreferences.includes('phone_call')
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {advisorPreferences.includes('phone_call') && (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Continue Button*/}
              <div className="pt-4 flex justify-center w-full">
                <button
                  type="button"
                  onClick={handleContinueAdvisor}
                  disabled={advisorPreferences.length === 0}
                  className={`w-full max-w-[280px] py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                    advisorPreferences.length > 0
                      ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 active:scale-98'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ---------------- FOOTER & FLOATING EXPERT ---------------- */}
      <footer className="w-full pb-6">
        <CanadaFloatingExpert />
      </footer>

      {/* ---------------- INFO MODAL ---------------- */}
      {showInfoModal && (
        <WhyWeAskModal type={infoType} onClose={() => setShowInfoModal(false)} />
      )}
    </div>
  );
}
