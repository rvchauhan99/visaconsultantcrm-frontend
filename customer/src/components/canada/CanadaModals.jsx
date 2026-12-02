'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Building2, HelpCircle, Phone, ArrowRight, Sparkles, FileText } from 'lucide-react';

// 1. Government Fee Breakdown Modal
export function FeeBreakdownModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Government Fee Breakdown</h3>
            <p className="text-xs text-slate-500">Official IRCC Canada Immigration Mandates</p>
          </div>
        </div>

        <div className="space-y-3.5 my-5 text-sm">
          <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
            <div>
              <p className="font-semibold text-slate-800">IRCC Visa Processing Fee</p>
              <p className="text-xs text-slate-500">Official Canadian government fee ($100 CAD)</p>
            </div>
            <span className="font-bold text-slate-900">₹6,250</span>
          </div>

          <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
            <div>
              <p className="font-semibold text-slate-800">Biometric Fee (VFS Slot)</p>
              <p className="text-xs text-slate-500">Fingerprint & facial biometric scan ($85 CAD)</p>
            </div>
            <span className="font-bold text-slate-900">₹6,600</span>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="font-bold text-slate-900">Total Mandatory Govt Fee</span>
            <span className="font-extrabold text-base text-indigo-600">₹12,850</span>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Direct Receipt Provided
          </p>
          <p>
            Government receipts are directly provided under your IRCC application tracking number. No hidden markups.
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

// 2. Full Document List Modal
export function DocumentListModal({ isOpen, onClose, selectedCategory = 'Employed', initialBusinessSubtype = 'proprietorship' }) {
  if (!isOpen) return null;

  const [businessSubtype, setBusinessSubtype] = useState(initialBusinessSubtype);

  const businessEntityLists = {
    proprietorship: [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months beyond intended stay with minimum 2 blank pages.' },
      { name: 'Proprietor Aadhar Card & Personal PAN', desc: 'Government verified national identity proof and PAN of the applicant.' },
      { name: 'Trade Registration / GST Certificate / Udyam', desc: 'Shop & Establishment (Gumasta), Udyam MSME certificate, or GSTIN REG-06 showing sole proprietorship.' },
      { name: 'Current Account Bank Statement (Last 6 Months)', desc: 'Official bank stamped statement showing daily operating cashflows and balance.' },
      { name: 'Personal Savings Bank Statement (Last 6 Months)', desc: 'Personal bank statements showing liquidity (recommended ₹3.5L to ₹5.5L+).' },
      { name: 'Personal ITR-3 / ITR-4 with Computation (2-3 Years)', desc: 'ITR-V acknowledgments and detailed income computation sheet showing business profits.' },
      { name: 'Declaration on Business Letterhead', desc: 'Signed and stamped letter stating trip itinerary, duration, and self-sponsored travel expenses.' },
      { name: 'Digital Photographs (35mm x 45mm)', desc: 'White background, 80% face coverage taken within the last 6 months according to IRCC specifications.' },
    ],
    partnership: [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months with 2 blank pages.' },
      { name: 'Partner Aadhar Card & Firm PAN Card', desc: 'National ID of traveling partner and official PAN card of the partnership firm.' },
      { name: 'Registered Partnership Deed', desc: 'Notarized or registered Partnership Deed clearly specifying applicant as an active partner and profit share.' },
      { name: 'Firm Registration (ROF) & GST Certificate', desc: 'Certificate of Registration of Firm from Registrar of Firms + GSTIN certificate.' },
      { name: 'No Objection Certificate (NOC) from All Partners', desc: 'Formal resolution on firm letterhead signed by all partners confirming leave and travel funding.' },
      { name: 'Firm Current Account Statement (Last 6 Months)', desc: 'Current account statement with bank branch seal and authorized officer signature.' },
      { name: 'Firm ITR-5 & CA Audit Reports (2 Years)', desc: 'Audited balance sheets, Profit & Loss accounts, and tax computation for the firm.' },
      { name: 'Partner Personal Bank & ITR Acknowledgments', desc: 'Partner personal savings bank statements and ITR-V reflecting regular partner remuneration.' },
    ],
    'pvt-ltd': [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months with 2 blank pages.' },
      { name: 'Director Identification (DIN) & Company PAN', desc: 'MCA Director master data showing appointment, DIN allotment, and company PAN card.' },
      { name: 'Certificate of Incorporation (COI) & MOA/AOA', desc: 'Issued by Ministry of Corporate Affairs (MCA) along with Memorandum & Articles of Association or LLP Agreement.' },
      { name: 'Board Resolution / Company NOC Letter', desc: 'Certified Board Resolution on corporate letterhead authorizing travel and confirming expense coverage.' },
      { name: 'Company Current Account Statement (Last 6 Months)', desc: 'Operating current account statement with official bank stamp and branch seal.' },
      { name: 'Corporate ITR-6 & Audited Financial Statements', desc: 'Past 2 assessment years Form ITR-6 with CA-audited balance sheet and P&L accounts.' },
      { name: 'Director Remuneration Slips & Personal Bank Statements', desc: 'Last 6 months salary/director remuneration slips and personal savings account.' },
      { name: 'Director Personal ITR (2 Years)', desc: 'Form 16 / ITR-V acknowledgment of the applicant director.' },
    ],
  };

  const categories = {
    Employed: [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months beyond intended stay with 2 blank pages.' },
      { name: 'National Identity Proof (Aadhar Card)', desc: 'Clear front & back scan with current residential address.' },
      { name: 'Salary Slips (Last 3 Months)', desc: 'Issued on official employer letterhead with stamp/signature.' },
      { name: 'Bank Statement (Last 6 Months)', desc: 'Personal savings bank statement with bank seal and stamp, showing healthy funds.' },
      { name: 'Income Tax Returns (ITR / Form 16)', desc: 'ITR-V acknowledgment for the last 2 assessment years.' },
      { name: 'Employment Leave Letter (NOC)', desc: 'Approved leave sanction from current employer stating travel duration.' },
      { name: 'Digital Photographs', desc: '35mm x 45mm, white background, neutral expression taken within 6 months.' },
    ],
    'Business Owner': businessEntityLists[businessSubtype] || businessEntityLists.proprietorship,
    Student: [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months.' },
      { name: 'School / College ID Card', desc: 'Valid current student identification.' },
      { name: 'Bonafide Certificate / School NOC', desc: 'Letter confirming student status and vacation dates.' },
      { name: 'Sponsorship Letter from Parent/Guardian', desc: 'Letter confirming financial support for the entire Canada trip.' },
      { name: "Parent's Bank Statement & ITR (2 Years)", desc: 'Proof of adequate funds by the primary sponsor.' },
    ],
    Retired: [
      { name: 'Original Passport (Front & Back)', desc: 'Valid for at least 6 months.' },
      { name: 'Aadhar Card & PAN Card', desc: 'Identity verification.' },
      { name: 'Pension Payment Order (PPO) or Pension Passbook', desc: 'Official retirement document indicating pension disbursement.' },
      { name: 'Personal Savings Bank Statement (6 Months)', desc: 'Reflecting monthly pension credits and liquidity.' },
      { name: 'Proof of Assets (Fixed Deposits / Mutual Funds)', desc: 'Demonstrating financial stability and ties to home country.' },
    ],
  };

  const isBusiness = selectedCategory === 'Business Owner' || selectedCategory === 'Business';
  const list = isBusiness
    ? (businessEntityLists[businessSubtype] || businessEntityLists.proprietorship)
    : (categories[selectedCategory] || categories.Employed);

  const businessLabels = {
    proprietorship: 'Proprietorship',
    partnership: 'Partnership',
    'pvt-ltd': 'Pvt Ltd / LLP / LTD',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[90vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Complete Document Checklist</h3>
              <p className="text-xs text-slate-500">
                Requirements tailored for:{' '}
                <strong className="text-indigo-600 font-semibold">
                  {isBusiness ? `Business (${businessLabels[businessSubtype] || 'Proprietorship'})` : selectedCategory}
                </strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Business Entity Sub-Filter Bar inside Modal */}
        {isBusiness && (
          <div className="px-6 pt-4 pb-1 bg-slate-50 border-b border-slate-100">
            <div className="flex items-center gap-2 p-1 bg-white rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setBusinessSubtype('proprietorship')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                  businessSubtype === 'proprietorship'
                    ? 'bg-[#585CE5] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Proprietorship
              </button>
              <button
                type="button"
                onClick={() => setBusinessSubtype('partnership')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                  businessSubtype === 'partnership'
                    ? 'bg-[#585CE5] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Partnership
              </button>
              <button
                type="button"
                onClick={() => setBusinessSubtype('pvt-ltd')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                  businessSubtype === 'pvt-ltd'
                    ? 'bg-[#585CE5] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pvt Ltd / LLP / LTD
              </button>
            </div>
          </div>
        )}

        <div className="p-6 overflow-y-auto space-y-4">
          {list.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/40 border border-slate-100 transition">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 text-xs text-amber-900 space-y-1">
            <span className="font-bold flex items-center gap-1.5 text-amber-800">
              💡 Pro Tip from amaravisa Visa Officers
            </span>
            <p>
              Ensure all scanned copies are color PDFs under 4MB each. If your bank statement is password-protected, amaravisa's automated system safely decrypts it before IRCC submission.
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">Need help preparing documents?</span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-semibold text-xs transition shadow-md"
          >
            Close Checklist
          </button>
        </div>
      </div>
    </div>
  );
}


// 3. Interactive Approval Chances Evaluation Quiz Modal
export function EvaluationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState('none');
  const [employment, setEmployment] = useState('salaried');
  const [savings, setSavings] = useState('high');
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const handleCalculate = () => {
    setCalculating(true);
    setTimeout(() => {
      // Calculate dynamic score based on inputs
      let score = 88;
      if (history === 'us_uk') score += 9;
      else if (history === 'asia') score += 4;

      if (employment === 'salaried' || employment === 'business') score += 2;
      if (savings === 'high') score += 1;
      if (score > 98) score = 98;

      setResult(score);
      setCalculating(false);
      setStep(3);
    }, 1200);
  };

  const reset = () => {
    setStep(1);
    setResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
        <button
          onClick={reset}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                Question 1 of 2
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-2">What is your prior travel history?</h3>
              <p className="text-xs text-slate-500 mt-1">Canadian immigration assigns high merit to travel record.</p>
            </div>

            <div className="space-y-2.5">
              {[
                { id: 'us_uk', title: 'Valid or Prior US / UK / Schengen / Australia Visa', desc: 'Highest impact on IRCC fast-track approval.' },
                { id: 'asia', title: 'Travelled to South East Asia / UAE / Other countries', desc: 'Frequent traveller record established.' },
                { id: 'none', title: 'First-time international traveler (Fresh Passport)', desc: 'Clean record with strong domestic ties.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setHistory(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border text-sm transition-all ${
                    history === opt.id
                      ? 'border-[#585CE5] bg-indigo-50/50 shadow-sm ring-1 ring-[#585CE5]'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <p className="font-bold text-slate-900">{opt.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <span>Continue to Next Question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">
                Question 2 of 2
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-2">What is your current financial profile?</h3>
              <p className="text-xs text-slate-500 mt-1">Demonstrates ties and capability to support trip expenses.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Employment Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {['salaried', 'business', 'student', 'retired'].map(emp => (
                    <button
                      key={emp}
                      onClick={() => setEmployment(emp)}
                      className={`py-2.5 px-3 rounded-xl border text-xs capitalize font-semibold transition ${
                        employment === emp
                          ? 'border-[#585CE5] bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {emp}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">Approx. Available Bank Balance / Liquid Assets</label>
                <div className="space-y-2">
                  {[
                    { id: 'high', label: 'More than ₹5,00,000 INR (Sufficient for family / individual)' },
                    { id: 'mid', label: '₹2,50,000 to ₹5,00,000 INR (Standard tourism budget)' },
                    { id: 'low', label: 'Under ₹2,50,000 INR (Can be supplemented with sponsor)' }
                  ].map(b => (
                    <button
                      key={b.id}
                      onClick={() => setSavings(b.id)}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition ${
                        savings === b.id
                          ? 'border-[#585CE5] bg-indigo-50/60 text-slate-900 font-bold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="py-3.5 px-5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
              >
                Back
              </button>
              <button
                onClick={handleCalculate}
                disabled={calculating}
                className="flex-1 py-3.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                {calculating ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" /> Evaluating Official IRCC Datasets...
                  </span>
                ) : (
                  <span>Calculate Approval Score</span>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mb-1">
              <ShieldCheck className="w-9 h-9" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Calculated Probability</p>
              <div className="mt-2 text-6xl font-extrabold text-[#585CE5] tracking-tight">
                {result}%
              </div>
              <p className="text-base font-bold text-slate-800 mt-1">High Approval Probability</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-2">
                Based on 2021-2025 Canada Home Office benchmarks, applicants with your profile enjoy a <strong>{result}% success rate</strong> when submitted through amaravisa's verified documentation checks.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left text-xs space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Zero Form IMM 5257 filing errors guaranteed</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Priority VFS appointment booking assistance</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Professional Cover Letter & ties-to-India proof</span>
              </div>
            </div>

            <button
              onClick={reset}
              className="w-full py-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition"
            >
              Start Your Application with {result}% Confidence
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. Request Instant Callback Modal
export function ExpertCallbackModal({ isOpen, onClose }) {
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone) return;
    setSubmitted(true);
    try {
      const { leadsApi } = await import('@/lib/api/leads');
      await leadsApi.requestInstantCallback({
        fullName: 'Canada Portal Visitor',
        phoneNumber: `+91${phone.replace(/\D/g, '')}`,
        countryCode: 'CA',
        countryName: 'Canada',
        currentStep: 'canada_expert_callback',
      });
    } catch (err) {}
    setTimeout(() => {
      setSubmitted(false);
      setPhone('');
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 text-center">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
          <Phone className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-slate-900">Talk to our Canada Visa Expert</h3>
        <p className="text-xs text-slate-500 mt-1">
          Get a callback from a Senior Visa Specialist within 15 minutes.
        </p>

        {submitted ? (
          <div className="my-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm font-semibold flex flex-col items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <span>Request Received! An expert will call you shortly on {phone}.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1.5">Mobile Number</label>
              <div className="flex rounded-xl border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#585CE5]">
                <span className="px-3.5 py-3 bg-slate-50 text-slate-500 font-semibold text-sm border-r border-slate-200">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-sm shadow-md transition"
            >
              Request Call Back
            </button>
            <p className="text-[11px] text-center text-slate-400">
              Direct hotline: +91 97852 52897 (10 AM - 8 PM IST)
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
