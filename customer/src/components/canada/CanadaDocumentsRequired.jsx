'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  GraduationCap,
  SunMedium,
  Eye,
  FileText,
  CreditCard,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { DocumentListModal } from './CanadaModals';

export function CanadaDocumentsRequired() {
  const [activeTab, setActiveTab] = useState('Employed');
  const [businessSubtype, setBusinessSubtype] = useState('proprietorship');
  const [showModal, setShowModal] = useState(false);

  const tabs = [
    { id: 'Employed', label: 'Employed', icon: Briefcase },
    { id: 'Business Owner', label: 'Business Owner', icon: Building2 },
    { id: 'Student', label: 'Student', icon: GraduationCap },
    { id: 'Retired', label: 'Retired', icon: SunMedium },
  ];

  const businessSubtypes = [
    {
      id: 'proprietorship',
      label: 'Proprietorship',
      badge: 'Sole Proprietor',
      description: 'Single owner registered under trade license or GST',
      docs: [
        { icon: FileText, title: 'Passport (Front & Back)', desc: 'Valid for at least 6 months with 2 blank pages' },
        { icon: CreditCard, title: 'Aadhar Card & Personal PAN', desc: 'National identity verification of the proprietor' },
        { icon: FileText, title: 'Shop & Establishment / Udyam / GST', desc: 'Proof of business registration & ownership' },
        { icon: FileText, title: 'Current Account Bank Statement (6 Months)', desc: 'Bank stamped statements showing operating cashflows' },
        { icon: FileText, title: 'Personal ITR-3 / ITR-4 with Computation', desc: 'Acknowledged tax filings for past 2-3 assessment years' },
        { icon: FileText, title: 'Proprietor Letterhead Declaration', desc: 'Stating visit itinerary, purpose, and self-funded sponsorship' },
      ],
    },
    {
      id: 'partnership',
      label: 'Partnership',
      badge: 'Partnership Firm',
      description: 'Partners in registered or unregistered commercial partnership firms',
      docs: [
        { icon: FileText, title: 'Passport (Front & Back)', desc: 'Valid for at least 6 months with 2 blank pages' },
        { icon: CreditCard, title: 'Partner Aadhar & Firm PAN Card', desc: 'Identity verification of partner & registered firm PAN' },
        { icon: FileText, title: 'Registered Partnership Deed', desc: 'Notarized/registered deed proving partner share & signing rights' },
        { icon: FileText, title: 'Firm Registration & GSTIN Certificate', desc: 'Registrar of Firms certificate + GST registration' },
        { icon: FileText, title: 'NOC Letter from All Partners', desc: 'Signed on firm letterhead approving trip and funding' },
        { icon: FileText, title: 'Firm Bank Statements & ITR-5 (2 Years)', desc: 'Current account statement (6 months) + audited tax returns' },
      ],
    },
    {
      id: 'pvt-ltd',
      label: 'Pvt Ltd / LLP / LTD',
      badge: 'Corporate Entity',
      description: 'Directors and Designated Partners in incorporated private/public entities',
      docs: [
        { icon: FileText, title: 'Passport (Front & Back)', desc: 'Valid for at least 6 months with 2 blank pages' },
        { icon: CreditCard, title: 'Director DIN & Company PAN', desc: 'MCA Director identification number proof & company PAN' },
        { icon: FileText, title: 'Certificate of Incorporation (COI)', desc: 'MCA certificate of incorporation with MOA/AOA or LLP agreement' },
        { icon: FileText, title: 'Board Resolution / Company NOC', desc: 'Certified board resolution authorizing travel & confirming sponsorship' },
        { icon: FileText, title: 'Company Bank Statements (6 Months)', desc: 'Operating current account with bank seal & signature' },
        { icon: FileText, title: 'Company ITR-6 & Audited Balance Sheets', desc: 'CA-audited financial statements for last 2 assessment years' },
      ],
    },
  ];

  const standardCategoryDocuments = {
    Employed: [
      { icon: FileText, title: 'Passport Front & Back', desc: 'Valid for at least 6 months beyond intended stay' },
      { icon: CreditCard, title: 'Aadhar Card', desc: 'Front & back national ID proof' },
      { icon: FileText, title: 'Last 3 Months Salary Slips', desc: 'Stamped by company with employer seal' },
      { icon: FileText, title: '6 Months Bank Statement & Form 16', desc: 'Showing healthy balance & steady salary credits' },
      { icon: FileText, title: 'Employment Leave Sanction (NOC)', desc: 'Employer approval letter for Canada travel duration' },
    ],
    Student: [
      { icon: FileText, title: 'Passport Front & Back', desc: 'Valid for at least 6 months' },
      { icon: CreditCard, title: 'Aadhar Card', desc: 'National ID proof' },
      { icon: FileText, title: 'School / College ID & Bonafide Letter', desc: 'Enrollment verification & approved vacation dates' },
      { icon: FileText, title: "Parent's Financial Sponsorship Letter", desc: 'Affidavit covering entire Canada trip expenses' },
      { icon: FileText, title: "Parent's 6-Month Bank Statement & ITR", desc: 'Demonstrating sufficient liquidity by primary sponsor' },
    ],
    Retired: [
      { icon: FileText, title: 'Passport Front & Back', desc: 'Valid for at least 6 months' },
      { icon: CreditCard, title: 'Aadhar Card', desc: 'National ID proof' },
      { icon: FileText, title: 'Pension Payment Order (PPO) / Passbook', desc: 'Official retirement monthly pension record' },
      { icon: FileText, title: 'Savings Bank Statement (6 Months)', desc: 'Reflecting pension credits & healthy closing balance' },
      { icon: FileText, title: 'Proof of Assets & Fixed Deposits', desc: 'Demonstrating strong financial ties to India' },
    ],
  };

  const activeBusinessSub =
    businessSubtypes.find((b) => b.id === businessSubtype) || businessSubtypes[0];

  const currentDocs =
    activeTab === 'Business Owner'
      ? activeBusinessSub.docs
      : standardCategoryDocuments[activeTab] || standardCategoryDocuments['Employed'];

  return (
    <div id="documents-section" className="space-y-6 scroll-mt-24">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          What Documents Do You Need to Submit?
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Container */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Select one:
          </p>

          {/* Primary Category Tab Buttons */}
          <div className="flex flex-wrap gap-2.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'border-[#585CE5] bg-indigo-50/60 text-[#585CE5] ring-2 ring-[#585CE5]/20 shadow-sm'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#585CE5]' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Business Entity Sub-Filter Bar (Proprietorship / Partnership / Pvt Ltd/LLP/LTD) */}
          {activeTab === 'Business Owner' && (
            <div className="mt-4 p-3.5 sm:p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#585CE5] shrink-0" />
                <div>
                  <span className="text-xs font-bold text-slate-900">Business Entity Filter:</span>
                  <span className="text-[11px] text-slate-500 ml-1.5 hidden sm:inline">
                    {activeBusinessSub.description}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {businessSubtypes.map((sub) => {
                  const isSubActive = businessSubtype === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setBusinessSubtype(sub.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isSubActive
                          ? 'bg-[#585CE5] text-white shadow-sm ring-2 ring-[#585CE5]/20 scale-[1.02]'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/90'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Required Documents List */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900">Required Documents</h4>
              {activeTab === 'Business Owner' && (
                <span className="text-xs font-semibold text-[#585CE5] bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                  {activeBusinessSub.label}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
              {currentDocs.length} Mandatory Records
            </span>
          </div>

          <div className="space-y-3">
            {currentDocs.map((doc, idx) => {
              const Icon = doc.icon;
              return (
                <div key={idx} className="flex items-center gap-3 p-2 rounded-xl bg-white/70 border border-slate-100">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                    <Icon className="w-4 h-4 text-[#585CE5]" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{doc.title}</span>
                    <span className="text-xs text-slate-400 ml-2 hidden sm:inline">• {doc.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* View Entire List Link */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#585CE5] hover:text-[#484CD6] cursor-pointer underline decoration-dotted underline-offset-4"
            >
              <Eye className="w-4 h-4" />
              <span>View Entire List & IRCC Guidelines</span>
            </button>
          </div>
        </div>
      </div>

      <DocumentListModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selectedCategory={activeTab}
        initialBusinessSubtype={businessSubtype}
      />
    </div>
  );
}
