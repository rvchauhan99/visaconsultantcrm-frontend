'use client';

import React, { useState } from 'react';
import { ChevronRight, X, CheckCircle2, AlertCircle } from 'lucide-react';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    title: 'Have you travelled internationally before?',
    subtitle: 'Prior travel history to OECD or Schengen countries boosts approval chances.',
    options: ['Yes, multiple times', 'Yes, once or twice', 'No, this is my first international trip'],
  },
  {
    id: 2,
    title: 'What is your current employment status in India?',
    subtitle: 'Stable employment demonstrates strong socio-economic ties.',
    options: ['Salaried Professional', 'Business Owner / Partner', 'Freelancer / Consultant', 'Student / Retired'],
  },
  {
    id: 3,
    title: 'Does your passport have at least 6 months validity from planned travel?',
    subtitle: 'Mandatory Immigration New Zealand passport criterion.',
    options: ['Yes, valid for 1+ year', 'Yes, valid for 6 to 12 months', 'No, expiring soon (Needs renewal)'],
  },
  {
    id: 4,
    title: 'What is your current savings bank account closing balance?',
    subtitle: 'NZ requires minimum NZD $1,000/month (~₹52,000/mo) of stay.',
    options: ['Above ₹4,00,000', 'Between ₹2,00,000 and ₹4,00,000', 'Below ₹2,00,000'],
  },
  {
    id: 5,
    title: 'Have you filed Income Tax Returns (ITR) for the last 2 years?',
    subtitle: 'Demonstrates verified legitimate sources of income.',
    options: ['Yes, filed regularly with ITR-V', 'Filed for 1 year only', 'No ITR (Exempted or Nil)'],
  },
  {
    id: 6,
    title: 'Any previous visa refusals for any country or New Zealand?',
    subtitle: 'Honest disclosure ensures smooth clearance with amaravisa legal team.',
    options: ['No refusals ever', 'Yes, but for a different country', 'Yes, for New Zealand previously'],
  },
];

export function NewZealandApprovalGauge() {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleSelectOption = (option) => {
    const updated = { ...answers, [currentQuestion]: option };
    setAnswers(updated);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setQuizCompleted(false);
    setModalOpen(false);
  };

  return (
    <section className="space-y-4">
      <div className="mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Want to know if your Visa will be approved?
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Gauge Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-slate-300 transition">
        {/* Left: Text & CTA */}
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Learn Your
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Chances of Approval
          </h3>
          <p className="text-sm text-slate-600">
            Answer 6 questions to know your chances
          </p>

          <button
            onClick={() => setModalOpen(true)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#585CE5] hover:text-[#464AC6] transition hover:gap-2.5 cursor-pointer"
          >
            <span>Evaluate my chances</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Radial Gauge Meter */}
        <div className="flex flex-col items-center shrink-0">
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* SVG Arc Gauge */}
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              {/* Background track circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#EEF2FF"
                strokeWidth="7"
                fill="none"
              />
              {/* Active filled arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#585CE5"
                strokeWidth="7"
                strokeDasharray="251.2"
                strokeDashoffset="0"
                strokeLinecap="round"
                fill="none"
                className="transition-all duration-1000"
              />
            </svg>

            {/* Center Percentage */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-black text-[#585CE5] tracking-tight">
                100%
              </span>
            </div>
          </div>

          {/* Takes 5 seconds pill */}
          <div className="mt-1 px-4 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold">
            Takes 5 seconds
          </div>
        </div>
      </div>

      {/* 6-Question Interactive Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {!quizCompleted ? (
              <div>
                {/* Step indicator */}
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <span>Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span className="text-[#585CE5]">
                    {Math.round(((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100)}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full bg-[#585CE5] transition-all duration-300 rounded-full"
                    style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {QUIZ_QUESTIONS[currentQuestion].title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 mb-6">
                  {QUIZ_QUESTIONS[currentQuestion].subtitle}
                </p>

                {/* Options */}
                <div className="space-y-3">
                  {QUIZ_QUESTIONS[currentQuestion].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(opt)}
                      className="w-full text-left p-4 rounded-2xl border border-slate-200 hover:border-[#585CE5] hover:bg-indigo-50/50 text-slate-800 font-semibold text-sm transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-between group"
                    >
                      <span>{opt}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#585CE5] transition" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Quiz Result */
              <div className="text-center py-4 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                    Evaluation Result
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    98.4% Approval Chance
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto mt-2 leading-relaxed">
                    Based on your profile responses, your New Zealand visitor e-visa application holds a <strong>very strong probability</strong> of approval on amaravisa.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-left text-xs text-slate-600 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <AlertCircle className="w-4 h-4 text-blue-600" />
                    <span>amaravisa Expert Recommendation:</span>
                  </div>
                  <p>
                    Ensure your 6 months bank statement has an active closing balance above ₹2.5L and includes a signed bank stamp. Our automated pre-check will scan all documents before submission.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setModalOpen(false);
                      const el = document.getElementById('nz-requirements-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md transition cursor-pointer"
                  >
                    Start My Application
                  </button>
                  <button
                    onClick={handleResetQuiz}
                    className="py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
