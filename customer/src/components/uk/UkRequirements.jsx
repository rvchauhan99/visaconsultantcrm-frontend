'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  GraduationCap,
  Laptop,
  Palmtree,
  Eye,
  X,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Info,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

// UK Government Official Crown Icon
function UkCrownIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.5 18.5h17v2h-17v-2zm1.2-2.5l2.8-8 4.5 5 4.5-5 2.8 8h-14.6zM2 7a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm8.5-3a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zm8.5 3a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0z" />
    </svg>
  );
}

// Authentic Passport Booklet SVG Icon
function PassportBookIcon({ className = 'w-5 h-5 text-slate-700' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
      <circle cx="12" cy="10" r="3.2" strokeWidth="1.5" />
      <line x1="8.5" y1="10" x2="15.5" y2="10" strokeWidth="1.2" />
      <path d="M12 6.8 C10.2 8, 10.2 12, 12 13.2" strokeWidth="1.2" />
      <path d="M12 6.8 C13.8 8, 13.8 12, 12 13.2" strokeWidth="1.2" />
      <rect x="8" y="16" width="8" height="2" rx="0.5" strokeWidth="1.2" />
    </svg>
  );
}

// Aadhar / Smart Identity Card SVG Icon
function SmartCardIcon({ className = 'w-5 h-5 text-slate-700' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
      <rect x="5.5" y="8" width="5" height="4" rx="1" strokeWidth="1.3" />
      <line x1="13.5" y1="9" x2="18.5" y2="9" strokeWidth="1.5" />
      <line x1="13.5" y1="12" x2="17" y2="12" strokeWidth="1.5" />
      <line x1="5.5" y1="15.5" x2="18.5" y2="15.5" strokeWidth="1.5" strokeDasharray="2 2" />
    </svg>
  );
}

// Financial / Salary Slip SVG Icon
function PaySlipIcon({ className = 'w-5 h-5 text-slate-700' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <line x1="7.5" y1="8" x2="16.5" y2="8" strokeWidth="1.5" />
      <line x1="7.5" y1="12" x2="13.5" y2="12" strokeWidth="1.5" />
      <path d="M7.5 16h3" strokeWidth="1.5" />
      <circle cx="15.5" cy="15" r="1.5" fill="currentColor" />
    </svg>
  );
}

// Bank Statement / Seal SVG Icon
function BankSealIcon({ className = 'w-5 h-5 text-slate-700' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" strokeWidth="1.8" />
      <path d="M5 10v7" strokeWidth="1.8" />
      <path d="M19 10v7" strokeWidth="1.8" />
      <path d="M10 10v7" strokeWidth="1.8" />
      <path d="M14 10v7" strokeWidth="1.8" />
      <path d="M2 10h20L12 3 2 10z" strokeWidth="1.8" />
    </svg>
  );
}

// Tax / ITR SVG Icon
function TaxItrIcon({ className = 'w-5 h-5 text-slate-700' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="m9 15 2 2 4-4" strokeWidth="1.8" />
    </svg>
  );
}

// Business Entity Sub-filters & tailored document requirements
const BUSINESS_SUBTYPES = [
  {
    id: 'proprietorship',
    label: 'Proprietorship',
    badge: 'Sole Proprietor',
    description: 'For single owners operating under an Indian trade name or proprietorship registration.',
    docs: [
      {
        id: 'prop-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page copy (clear 300 DPI color scan).',
        spec: 'Minimum 6 months validity from intended departure date with 2 blank pages.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'prop-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of your Indian passport.',
        spec: 'Must show official permanent residential address matching identity filings.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'prop-aadhar',
        name: 'Aadhar Card & PAN Card',
        type: 'smartcard',
        desc: 'National identity verification & personal PAN card of the proprietor.',
        spec: 'Clean color scan matching passport identity details.',
        sampleName: 'proprietor_id_pan.pdf',
      },
      {
        id: 'prop-reg',
        name: 'GST Certificate / Udyam / Gumasta',
        type: 'tax',
        desc: 'GST registration certificate (REG-06), Udyam MSME certificate, or Shop & Establishment License.',
        spec: 'Explicitly reflects the applicant as the sole owner/proprietor of the registered entity.',
        sampleName: 'gst_reg_06_proprietorship.pdf',
      },
      {
        id: 'prop-bank',
        name: 'Current & Savings Bank Statements',
        type: 'bank',
        desc: 'Last 6 months Current Account statement of proprietorship + Savings Account with branch seal & stamp.',
        spec: 'Demonstrates active business cashflow and sufficient personal liquidity (₹3.5L - ₹5L+).',
        sampleName: 'proprietor_current_account.pdf',
      },
      {
        id: 'prop-itr',
        name: 'Personal ITR-3 / ITR-4 (2-3 Years)',
        type: 'tax',
        desc: 'Income Tax Returns (ITR-V) with Computation of Income showing business profits.',
        spec: 'Acknowledged tax filings for AY 2024-25 and AY 2023-24 with income computation sheet.',
        sampleName: 'itr_computation_proprietor.pdf',
      },
      {
        id: 'prop-letterhead',
        name: 'Covering Letter on Business Letterhead',
        type: 'tax',
        desc: 'Declaration on official business letterhead stating travel itinerary, visit purpose, and financial self-sponsorship.',
        spec: 'Must be signed and stamped with the proprietorship official seal.',
        sampleName: 'proprietor_covering_letter.pdf',
      },
    ],
  },
  {
    id: 'partnership',
    label: 'Partnership',
    badge: 'Partnership Firm',
    description: 'For partners in registered or unregistered Indian partnership firms.',
    docs: [
      {
        id: 'part-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page scan of the traveling partner.',
        spec: 'Clear 300 DPI color scan with minimum 6 months validity.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'part-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of passport.',
        spec: 'Shows permanent residential address.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'part-deed',
        name: 'Registered Partnership Deed',
        type: 'tax',
        desc: 'Notarized or registered Partnership Deed copy mentioning all partners and profit-sharing ratio.',
        spec: 'Must clearly verify the applicant partner\'s name, percentage share, and signing authority.',
        sampleName: 'registered_partnership_deed.pdf',
      },
      {
        id: 'part-registration',
        name: 'Firm Registration & GST Certificate',
        type: 'tax',
        desc: 'Certificate of Registration issued by Registrar of Firms (ROF) along with firm GSTIN registration certificate.',
        spec: 'Official registration verifying active commercial existence of the partnership.',
        sampleName: 'rof_registration_gst.pdf',
      },
      {
        id: 'part-noc',
        name: 'No Objection Certificate (NOC) from Partners',
        type: 'tax',
        desc: 'Formal NOC on firm letterhead signed by all remaining partners approving travel dates and confirming funding.',
        spec: 'Must contain firm stamp and signatures of all active managing partners.',
        sampleName: 'partners_noc_letter.pdf',
      },
      {
        id: 'part-bank',
        name: 'Firm Current Account Statements',
        type: 'bank',
        desc: 'Last 6 months current account statement of the partnership firm with bank seal and authorized branch stamp.',
        spec: 'Demonstrates substantial daily cash balance and business liquidity.',
        sampleName: 'firm_current_account.pdf',
      },
      {
        id: 'part-itr',
        name: 'Firm ITR-5 & Audit Reports (2 Years)',
        type: 'tax',
        desc: 'Firm\'s ITR-5 acknowledgment along with audited Profit & Loss statement and Balance Sheet.',
        spec: 'Includes CA audit report (Tax Audit 44AB) if turnover exceeds statutory limits.',
        sampleName: 'firm_itr_5_audit.pdf',
      },
      {
        id: 'part-personal-tax',
        name: 'Partner Personal Bank & ITR',
        type: 'bank',
        desc: 'Applicant partner\'s personal savings bank statement (6 months) and personal ITR-V acknowledgments.',
        spec: 'Proves personal salary/remuneration drawings from the partnership firm.',
        sampleName: 'partner_personal_finances.pdf',
      },
    ],
  },
  {
    id: 'pvt-ltd',
    label: 'Pvt Ltd / LLP / LTD',
    badge: 'Corporate Entity',
    description: 'For Directors, Managing Directors, or Designated Partners in incorporated entities.',
    docs: [
      {
        id: 'corp-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page scan of Director or Designated Partner.',
        spec: 'Valid for at least 6 months with 2 blank pages.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'corp-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of passport.',
        spec: 'Permanent residence proof.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'corp-coi',
        name: 'Certificate of Incorporation (COI)',
        type: 'tax',
        desc: 'Certificate of Incorporation issued by MCA (Ministry of Corporate Affairs) with CIN/LLPIN.',
        spec: 'Along with Memorandum & Articles of Association (MOA/AOA) or registered LLP Agreement.',
        sampleName: 'mca_incorporation_coi.pdf',
      },
      {
        id: 'corp-din',
        name: 'Director Identification (DIN) & Company PAN',
        type: 'smartcard',
        desc: 'DIN allotment letter / MCA company master data sheet showing Director appointment + Company PAN card.',
        spec: 'Official proof verifying applicant as an active designated Director / Partner.',
        sampleName: 'din_director_proof.pdf',
      },
      {
        id: 'corp-board-res',
        name: 'Board Resolution / Company NOC',
        type: 'tax',
        desc: 'Certified Board Resolution on corporate letterhead authorizing overseas visit, signed by co-directors.',
        spec: 'Details trip sponsorship (company vs personal), visit agenda, and leave sanction.',
        sampleName: 'board_resolution_travel.pdf',
      },
      {
        id: 'corp-bank',
        name: 'Company Current Account Statement',
        type: 'bank',
        desc: 'Last 6 months operating current account statement with authorized bank branch seal & stamp.',
        spec: 'Reflects robust working capital and commercial turnover.',
        sampleName: 'company_current_account.pdf',
      },
      {
        id: 'corp-itr',
        name: 'Company ITR-6 & Audited Financials',
        type: 'tax',
        desc: 'Form ITR-6 acknowledgment for past 2 assessment years with CA-audited Balance Sheet & P&L statements.',
        spec: 'Audited financial statements with UDIN verification from Chartered Accountant.',
        sampleName: 'corporate_itr_6_audited.pdf',
      },
      {
        id: 'corp-director-fin',
        name: 'Director Salary Slips & Personal ITR',
        type: 'payslip',
        desc: 'Last 6 months director remuneration pay slips, personal bank statement, and personal ITR-V (ITR-2/3).',
        spec: 'Evidences regular executive compensation and personal financial stability.',
        sampleName: 'director_remuneration_itr.pdf',
      },
    ],
  },
];

const CATEGORIES = [
  {
    id: 'employed',
    name: 'Employed',
    icon: Briefcase,
    docs: [
      {
        id: 'passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page copy (clear 300 DPI color scan showing all 4 corners).',
        spec: 'Valid for at least 6 months beyond intended UK departure with minimum 2 blank visa pages.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of your Indian passport including parents/spouse details.',
        spec: 'Must show official address and passport issuing authority stamp clearly.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'aadhar-card',
        name: 'Aadhar Card',
        type: 'smartcard',
        desc: 'National identity verification (Front & Back merged or clear individual scans).',
        spec: 'Masked or unmasked Aadhaar PDF / color scan with full name matching passport exactly.',
        sampleName: 'aadhaar_sample.pdf',
      },
      {
        id: 'pay-slips',
        name: 'Pay Slips',
        type: 'payslip',
        desc: 'Last 3 to 6 months stamped company salary slips showing salary breakdown and deductions.',
        spec: 'Must contain company header, employee ID, and match incoming bank transaction credits.',
        sampleName: 'payslips_6months.pdf',
      },
      {
        id: 'bank-statements',
        name: 'Bank Statements',
        type: 'bank',
        desc: 'Last 6 months bank statement with official bank seal, signature, or verifiable digital stamp.',
        spec: 'Closing balance recommended at least ₹2,50,000 to ₹4,00,000 depending on duration of stay.',
        sampleName: 'bank_statement_sealed.pdf',
      },
      {
        id: 'personal-itrs',
        name: 'Personal ITRs',
        type: 'tax',
        desc: 'Form 16 / ITR-V acknowledgments for the last 2 assessment years (AY 2024-25 & 2023-24).',
        spec: 'Verifiable with e-filing barcode or digital acknowledgment from Income Tax Department.',
        sampleName: 'itr_v_acknowledgment.pdf',
      },
    ],
  },
  {
    id: 'business',
    name: 'Business Owner',
    icon: Building2,
    docs: BUSINESS_SUBTYPES[0].docs,
  },
  {
    id: 'student',
    name: 'Student',
    icon: GraduationCap,
    docs: [
      {
        id: 'stu-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Valid Indian passport bio-page scan with at least 6 months validity.',
        spec: 'No glare or blurred edges.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'stu-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of passport.',
        spec: 'Clear scan showing parents details.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'stu-id',
        name: 'School / College ID Card',
        type: 'smartcard',
        desc: 'Valid bonafide student ID card issued by registered school, college, or university.',
        spec: 'Must be currently active with academic year printed.',
        sampleName: 'student_id_card.pdf',
      },
      {
        id: 'stu-noc',
        name: 'No Objection Certificate (NOC)',
        type: 'tax',
        desc: 'Official leave sanction letter or bonafide certificate on institution letterhead.',
        spec: 'Signed by principal or dean approving travel dates and confirming continued enrollment.',
        sampleName: 'college_noc_letter.pdf',
      },
      {
        id: 'stu-sponsor',
        name: 'Sponsorship Letter & Sponsor Bank',
        type: 'bank',
        desc: 'Affidavit of financial support from parent/guardian with their 6-month bank statement & ITR.',
        spec: 'Confirming financial responsibility for all UK travel and accommodation expenses.',
        sampleName: 'parent_sponsorship_affidavit.pdf',
      },
    ],
  },
  {
    id: 'freelancer',
    name: 'Freelancer',
    icon: Laptop,
    docs: [
      {
        id: 'free-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page copy.',
        spec: 'Clear color scan showing all 4 edges.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'free-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of passport.',
        spec: 'Shows permanent address.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'free-aadhar',
        name: 'Aadhar Card',
        type: 'smartcard',
        desc: 'National identity verification card.',
        spec: 'Clean color scan.',
        sampleName: 'aadhaar_sample.pdf',
      },
      {
        id: 'free-contracts',
        name: 'Client Contracts & Invoices',
        type: 'payslip',
        desc: 'Active freelance service agreements, retainer contracts, or invoices from last 6 months.',
        spec: 'Proves independent profession and active recurring client billings.',
        sampleName: 'client_invoices_contracts.pdf',
      },
      {
        id: 'free-bank',
        name: 'Bank Statements',
        type: 'bank',
        desc: 'Personal or freelance savings account statement for last 6 months with branch stamp.',
        spec: 'Must clearly reflect incoming client payments matching your invoices.',
        sampleName: 'freelance_bank_statement.pdf',
      },
      {
        id: 'free-itr',
        name: 'Personal ITR-4 Filings',
        type: 'tax',
        desc: 'ITR-4 / ITR-3 acknowledgment with computation of presumptive freelance professional income.',
        spec: 'Covering last 2 assessment years.',
        sampleName: 'freelancer_itr_4.pdf',
      },
    ],
  },
  {
    id: 'retired',
    name: 'Retired / Other',
    icon: Palmtree,
    docs: [
      {
        id: 'ret-passport-front',
        name: 'Passport Front',
        type: 'passport',
        desc: 'Original valid Indian passport bio-page copy.',
        spec: 'Clear color scan with 6 months validity.',
        sampleName: 'passport_front_sample.jpg',
      },
      {
        id: 'ret-passport-back',
        name: 'Passport Back',
        type: 'passport',
        desc: 'Address and endorsement page of passport.',
        spec: 'Address proof page.',
        sampleName: 'passport_back_sample.jpg',
      },
      {
        id: 'ret-aadhar',
        name: 'Aadhar Card',
        type: 'smartcard',
        desc: 'National identity verification.',
        spec: 'Color scan.',
        sampleName: 'aadhaar_sample.pdf',
      },
      {
        id: 'ret-pension',
        name: 'Pension Book / Superannuation Order',
        type: 'payslip',
        desc: 'Retirement letter, Pension Payment Order (PPO), or monthly pension slip.',
        spec: 'Demonstrates regular post-retirement pension income.',
        sampleName: 'pension_order.pdf',
      },
      {
        id: 'ret-bank',
        name: 'Pension Bank Account Statement',
        type: 'bank',
        desc: 'Last 6 months statement of pension savings bank account with branch seal.',
        spec: 'Showing regular pension deposits and healthy closing balance.',
        sampleName: 'pension_bank_statement.pdf',
      },
    ],
  },
];

export function UkRequirements() {
  const [activeTab, setActiveTab] = useState('employed');
  const [businessSubtype, setBusinessSubtype] = useState('proprietorship');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isFullListOpen, setIsFullListOpen] = useState(false);

  const currentCategory = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];
  const activeBusinessSub = BUSINESS_SUBTYPES.find((b) => b.id === businessSubtype) || BUSINESS_SUBTYPES[0];
  const activeDocs = activeTab === 'business' ? activeBusinessSub.docs : currentCategory.docs;

  const getDocIcon = (type) => {
    switch (type) {
      case 'passport':
        return PassportBookIcon;
      case 'smartcard':
        return SmartCardIcon;
      case 'payslip':
        return PaySlipIcon;
      case 'bank':
        return BankSealIcon;
      case 'tax':
        return TaxItrIcon;
      default:
        return FileText;
    }
  };

  return (
    <section id="uk-requirements" className="space-y-6 scroll-mt-24 relative">
      <div id="documents-section" className="absolute -top-24 left-0 pointer-events-none" />
      {/* Title & Crown Badge (Directly) */}
      <div className="space-y-2.5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          What Documents Do You Need to Submit?
        </h2>

        {/* Purple Accent Underline */}
        <div className="w-12 h-1 bg-[#585CE5] rounded-full" />

        {/* Crown Badge */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-xs font-semibold shadow-xs hover:bg-slate-900 transition-colors cursor-default">
            <UkCrownIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Sourced from the Official UK.Gov Website</span>
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            UKVI Compliant
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 pt-1">
          Exact documentation verified by our ex-consular visa officers to prevent 221(g) or refusals.
        </p>
      </div>

      {/* Main Outer Premium Container */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6 transition-all">
        {/* Category Selector Section */}
        <div>
          <span className="text-xs sm:text-sm font-bold text-slate-800 mb-3 block">
            Select one:
          </span>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  suppressHydrationWarning={true}
                  className={`group relative flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-2 border-[#585CE5] bg-white text-slate-900 shadow-sm shadow-[#585CE5]/10 scale-[1.02]'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50/70'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#585CE5]/10 text-[#585CE5]' : 'bg-slate-100 text-slate-500 group-hover:text-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Business Entity Sub-Filter (Proprietorship / Partnership / Pvt Ltd/LLP/LTD) */}
          {activeTab === 'business' && (
            <div className="mt-4 p-3.5 sm:p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#585CE5] shrink-0" />
                <div>
                  <span className="text-xs font-bold text-slate-900">Business Entity Filter:</span>
                  <span className="text-[11px] text-slate-500 ml-1.5 hidden sm:inline">
                    {activeBusinessSub.description}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {BUSINESS_SUBTYPES.map((sub) => {
                  const isSubActive = businessSubtype === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setBusinessSubtype(sub.id)}
                      className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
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

        {/* Inner Required Documents Container */}
        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/40 p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                Required Documents
              </h3>
              {activeTab === 'business' && (
                <span className="text-xs font-semibold text-[#585CE5] bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                  {activeBusinessSub.label}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
              {activeDocs.length} Mandatory Records
            </span>
          </div>

          {/* Staggered Animated Document Grid */}
          <div key={`${activeTab}-${businessSubtype}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeDocs.map((doc, idx) => {
              const DocIcon = getDocIcon(doc.type);
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  style={{ animationDelay: `${idx * 60}ms` }}
                  className="animate-doc-item group relative p-4 rounded-xl bg-white border border-slate-200/80 hover:border-[#585CE5]/60 hover:shadow-lg hover:shadow-[#585CE5]/5 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-[#585CE5]/10 group-hover:text-[#585CE5] group-hover:border-[#585CE5]/20 transition-all duration-200">
                        <DocIcon className="w-5 h-5 transition-transform group-hover:scale-110" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Required
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-[#585CE5] transition-colors">
                      {doc.name}
                    </h4>

                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 group-hover:text-[#585CE5] transition-colors">
                    <span className="font-semibold">Sample & specs</span>
                    <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* View Entire List Trigger */}
          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => setIsFullListOpen(true)}
              suppressHydrationWarning={true}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#585CE5] hover:text-[#484CD6] transition-colors cursor-pointer group"
            >
              <Eye className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span className="underline underline-offset-4 decoration-[#585CE5]/40 group-hover:decoration-[#585CE5]">
                View Entire List & Official Guidelines
              </span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            <span className="hidden sm:inline-block text-[11px] text-slate-400">
              Verified for UK Standard Visitor Visa (Subclass 6-Month)
            </span>
          </div>
        </div>

        {/* Notice Info Banner: Zero Hassle */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/60 via-slate-50 to-white border border-indigo-100/80 flex items-start sm:items-center gap-3.5 text-xs text-slate-600 shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-[#585CE5]/10 text-[#585CE5] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <span className="font-bold text-slate-900">Zero Hassle: </span>
            Don't have exact documents ready right now? You can initiate your application first and upload remaining records within 7 days. Our team assists with document formatting.
          </div>
        </div>
      </div>

      {/* Individual Document Detail / Spec Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#585CE5]/10 text-[#585CE5] flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{selectedDoc.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      UKVI Required
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-medium">Digital Verification</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                suppressHydrationWarning={true}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {selectedDoc.desc}
            </p>

            {/* Spec Rules */}
            <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-700 mb-5">
              <div className="font-bold text-slate-900 flex items-center gap-2 mb-1">
                <Info className="w-4 h-4 text-[#585CE5]" />
                <span>UK Consular Scanning Standards:</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Resolution:</strong> Color scan at 300 DPI minimum. All 4 corners clearly visible.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Accepted Formats:</strong> PDF, JPEG, or PNG (File size up to 10MB per file).</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>No Glare:</strong> Ensure zero reflection on laminate or MRZ machine-readable lines.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Specific Note:</strong> {selectedDoc.spec}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedDoc(null)}
                suppressHydrationWarning={true}
                className="flex-1 py-3 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#585CE5]/20 transition cursor-pointer"
              >
                Understood, Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Document Checklist & Guidelines Modal (View Entire List) */}
      {isFullListOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                    Official UKVI Checklist
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-[#585CE5]">
                    {activeTab === 'business' ? `Business (${activeBusinessSub.label})` : currentCategory.name}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                  Complete Document Requirements
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pre-verified against UK Visas & Immigration standard visitor appendix V.
                </p>
              </div>

              <button
                onClick={() => setIsFullListOpen(false)}
                suppressHydrationWarning={true}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body - Scrollable */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              {/* Business Entity Sub-Filter inside Modal */}
              {activeTab === 'business' && (
                <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-xl">
                  {BUSINESS_SUBTYPES.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setBusinessSubtype(sub.id)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                        businessSubtype === sub.id
                          ? 'bg-white text-[#585CE5] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-3">
                {activeDocs.map((doc, idx) => {
                  const DocIcon = getDocIcon(doc.type);
                  return (
                    <div
                      key={doc.id}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                        <DocIcon className="w-4 h-4 text-[#585CE5]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                            {idx + 1}. {doc.name}
                          </h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            Mandatory
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {doc.desc}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1 bg-white px-2.5 py-1 rounded-lg border border-slate-100">
                          <strong>UKVI Spec:</strong> {doc.spec}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Extra Common Requirements */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs text-amber-900">
                <div className="font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Important Consular Notes for Indian Passport Holders</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-amber-800 text-[11px]">
                  <li>Any document not in English or Welsh must be accompanied by a certified official translation.</li>
                  <li>Bank statements downloaded from internet banking must bear an authorized digital verification barcode or branch seal.</li>
                  <li>amaravisa provides an automated document scan & DPI enhancement tool during your application.</li>
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3 shrink-0 rounded-b-3xl">
              <button
                onClick={() => setIsFullListOpen(false)}
                suppressHydrationWarning={true}
                className="px-5 py-2.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#585CE5]/20 transition cursor-pointer"
              >
                Close & Return to Application
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
