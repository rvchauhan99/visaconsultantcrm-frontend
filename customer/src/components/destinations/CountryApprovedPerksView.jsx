'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  MapPin,
  Phone,
  Shield,
  PlusSquare,
  Luggage,
  CheckCircle2,
  Download,
  Share2,
  FileText,
  RotateCcw,
  Clock,
  AlertTriangle,
  Plane,
  ChevronDown,
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

// Country Details & Rules Metadata
const COUNTRY_PERKS_DATA = {
  AU: {
    countryName: 'Australia',
    flagColor: '#002B7F',
    bgImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1920&q=80',
    visaType: 'Australia Visitor Visa (Subclass 600)',
    processingTimeline: '15 - 25 Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: 'Condition 8101 (No Work)',
        desc: 'You must not engage in any work or business operations while in Australia under a subclass 600 visitor visa.'
      },
      {
        title: 'Condition 8201 (Maximum 3 Months Study)',
        desc: 'You can study or train for a maximum period of 3 months in total during your visitor visa stay.'
      },
      {
        title: 'Strict Australian Biosecurity Declaration',
        desc: 'All food, plant material and animal items must be declared on your Incoming Passenger Card (IPC).'
      },
      {
        title: 'Adequate Health & Travel Insurance',
        desc: 'You must maintain continuous health insurance cover for the duration of your stay in Australia.'
      }
    ],
    books: [
      { id: 1, title: 'Australia 24/7 Helpline', desc: 'Direct emergency numbers 000 & consular desk', icon: Phone },
      { id: 2, title: '$50,000 Travel Insurance', desc: 'Overseas medical cover & hospital guarantee', icon: Shield },
      { id: 3, title: 'Optus / Telstra 5G eSIM', desc: 'Instant local connectivity across Sydney & Melbourne', icon: Phone },
      { id: 4, title: 'Home Affairs Rules Guide', desc: 'Official Department of Home Affairs guidelines', icon: FileText },
      { id: 5, title: 'SmartGate Border Clearance', desc: 'Fast-track electronic passport control info', icon: Plane }
    ]
  },
  CA: {
    countryName: 'Canada',
    flagColor: '#FF0000',
    bgImage: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1920&q=80',
    visaType: 'Canada Visitor Visa (V-1)',
    processingTimeline: '30 - 45 Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: 'No Unauthorized Employment',
        desc: 'Visitors cannot work in Canada without an explicit work permit issued by IRCC.'
      },
      {
        title: 'Maximum Stay Period',
        desc: 'Standard entry allows up to 6 months stay per visit from the date CBSA stamps your passport.'
      },
      {
        title: 'ArriveCAN Advance Declaration',
        desc: 'Submit your customs and immigration declaration up to 72 hours before flying into major Canadian airports.'
      },
      {
        title: 'Proof of Funds & Accommodation',
        desc: 'Be prepared to show bank statements and hotel booking confirmations upon landing.'
      }
    ],
    books: [
      { id: 1, title: 'Canada Emergency 911 Desk', desc: 'Immediate emergency dispatch & 24/7 hotline', icon: Phone },
      { id: 2, title: 'Canadian Travel Medical', desc: '$50K emergency hospital & illness protection', icon: Shield },
      { id: 3, title: 'Rogers / Bell 5G Travel eSIM', desc: 'High-speed data coverage across all provinces', icon: Phone },
      { id: 4, title: 'IRCC Official Border Dossier', desc: 'Immigration, Refugees & Citizenship Canada terms', icon: FileText },
      { id: 5, title: 'CBSA Arrival Airport Pass', desc: 'Tips for smooth Pearson & YVR customs clearance', icon: Plane }
    ]
  },
  NZ: {
    countryName: 'New Zealand',
    flagColor: '#00247D',
    bgImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80',
    visaType: 'New Zealand Visitor Visa / NZeTA',
    processingTimeline: '10 - 20 Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: 'World\'s Strictest Biosecurity',
        desc: 'Clean all hiking boots and outdoor gear. Declare all fruit, honey, seeds, and outdoor equipment.'
      },
      {
        title: 'Financial Maintenance Requirement',
        desc: 'Visitors must possess at least NZD $1,000 per month of stay (or NZD $400 if accommodation is prepaid).'
      },
      {
        title: 'No Work Rights',
        desc: 'You cannot work or seek employment while holding a visitor visa in New Zealand.'
      },
      {
        title: 'Valid Onward Ticket Required',
        desc: 'Must possess a confirmed ticket out of New Zealand to a destination you have the right to enter.'
      }
    ],
    books: [
      { id: 1, title: 'NZ Police & Fire 111 Support', desc: 'Round-the-clock emergency assistance across NZ', icon: Phone },
      { id: 2, title: 'Adventure Travel Cover', desc: 'ACC reciprocal & private medical evacuation cover', icon: Shield },
      { id: 3, title: 'Spark NZ 5G eSIM Voucher', desc: 'Seamless mobile coverage North to South Island', icon: Phone },
      { id: 4, title: 'INZ Biosecurity Handout', desc: 'Official border protocol & quarantine compliance', icon: FileText },
      { id: 5, title: 'Auckland & Queenstown Guide', desc: 'Key entry hubs and transit airport information', icon: Plane }
    ]
  },
  UK: {
    countryName: 'United Kingdom',
    flagColor: '#012169',
    bgImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80',
    visaType: 'UK Standard Visitor Visa (6 Months)',
    processingTimeline: '15 Working Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: 'No Access to UK Public Funds',
        desc: 'Visitors have no entitlement to public funds, welfare benefits, or free non-emergency NHS treatment.'
      },
      {
        title: 'Strictly No Employment or Freelance',
        desc: 'You cannot do paid or unpaid work for a UK company, or be self-employed while visiting.'
      },
      {
        title: 'No Marriage Without Permit',
        desc: 'You cannot marry, register a civil partnership, or give notice of marriage on a standard visitor visa.'
      },
      {
        title: 'Genuine Visitor Requirement',
        desc: 'You must demonstrate intent to leave the UK at the end of your permitted 6-month stay.'
      }
    ],
    books: [
      { id: 1, title: 'UK Emergency 999 & 111 Desk', desc: 'Emergency and non-emergency NHS medical helpline', icon: Phone },
      { id: 2, title: 'UK Medical & Travel Cover', desc: 'Full coverage for private hospitalization in UK', icon: Shield },
      { id: 3, title: 'EE / Vodafone 5G UK eSIM', desc: 'Fast data coverage across England, Scotland & Wales', icon: Phone },
      { id: 4, title: 'UKVI Visa Conditions Booklet', desc: 'Immigration rules & allowable visitor activities', icon: FileText },
      { id: 5, title: 'Heathrow / Gatwick eGates Info', desc: 'Guidance for Border Force passport checkpoints', icon: Plane }
    ]
  },
  TH: {
    countryName: 'Thailand',
    flagColor: '#A51931',
    bgImage: '/images/destinations/thailand-temple-puzzle-bg.jpg',
    visaType: 'Thailand Digital Arrival Card',
    processingTimeline: '2 - 4 Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: '60-Day Visa Exemption / e-Visa',
        desc: 'Permitted stay must be adhered to. Overstaying incurs daily fines and potential entry bans.'
      },
      {
        title: 'Proof of 20,000 THB Funds',
        desc: 'Immigration may request proof of 20,000 Baht per person in cash or equivalent.'
      }
    ],
    books: [
      { id: 1, title: 'Tourist Police 1155 Helpline', desc: 'English-speaking Tourist Police assistance', icon: Phone },
      { id: 2, title: 'Thailand Medical Shield', desc: '$50,000 coverage across international hospitals', icon: Shield },
      { id: 3, title: 'AIS / True 5G Thailand eSIM', desc: 'Fast unlimited local internet', icon: Phone },
      { id: 4, title: 'Immigration Entry Protocol', desc: 'Suvarnabhumi & Phuket airport rules', icon: FileText },
      { id: 5, title: 'TDAC Digital QR Pass', desc: 'Official digital arrival credential', icon: Plane }
    ]
  },
  MY: {
    countryName: 'Malaysia',
    flagColor: '#CC0001',
    bgImage: '/images/destinations/malaysia-puzzle-bg.jpg',
    visaType: 'Malaysia Digital Arrival Card (MDAC)',
    processingTimeline: '2 - 3 Days',
    status: 'Waiting for approval',
    rules: [
      {
        title: 'Submit MDAC within 3 Days of Arrival',
        desc: 'All foreign travelers must complete the digital arrival card before arrival in Malaysia.'
      },
      {
        title: 'Strict Anti-Narcotics Law',
        desc: 'Severe penalties apply for drug trafficking under Malaysian statutory law.'
      }
    ],
    books: [
      { id: 1, title: 'Malaysia 999 Emergency Support', desc: '24/7 central emergency desk', icon: Phone },
      { id: 2, title: 'Southeast Asia Medical Cover', desc: 'Private hospital guarantee across KL and Penang', icon: Shield },
      { id: 3, title: 'CelcomDigi 5G Malaysia eSIM', desc: 'Unlimited data across all states', icon: Phone },
      { id: 4, title: 'MDAC Registration Terms', desc: 'Official Immigration Department of Malaysia rules', icon: FileText },
      { id: 5, title: 'KLIA Autogate Guidance', desc: 'Fast electronic border gate qualification', icon: Plane }
    ]
  }
};

// 3D Physical Book Mockup Component
function Book3DCover({ icon: Icon, title, desc, onClick }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative w-full sm:w-[260px] h-[320px] cursor-pointer text-left focus:outline-none select-none drop-shadow-xl group"
    >
      {/* Back Cover & Inner Pages Shadow */}
      <div className="absolute top-2 right-0 bottom-2 w-6 bg-[#1E3A8A] rounded-r-2xl shadow-lg" />
      <div className="absolute top-3.5 right-1.5 bottom-3.5 w-3.5 bg-white rounded-r-md border-r border-[#CBD5E1] shadow-inner" />

      {/* Front Cover */}
      <div className="absolute inset-0 right-3.5 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-l-2xl rounded-r-xl border border-white/20 shadow-2xl p-6 flex flex-col justify-between text-white overflow-hidden">
        {/* Subtle glossy page reflection */}
        <div className="absolute top-0 right-0 left-0 h-28 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />

        {/* Icon & Title */}
        <div className="relative z-10 space-y-2">
          <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center bg-white/10 backdrop-blur-xs group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h4 className="text-sm font-black uppercase tracking-wider text-white leading-snug drop-shadow-sm">
            {title}
          </h4>
        </div>

        <div className="relative z-10 space-y-2">
          <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed">
            {desc}
          </p>
          <span className="text-[10px] text-sky-200 block font-semibold">
            View Details &rarr;
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function CountryApprovedPerksView({
  countryCode = 'AU',
  countryName = 'Australia',
  onBackToDashboard,
}) {
  const normCode = (countryCode || 'AU').toUpperCase();
  const config = COUNTRY_PERKS_DATA[normCode] || COUNTRY_PERKS_DATA.AU;

  const [activeModalBook, setActiveModalBook] = useState(null);
  const [openRulesAccordion, setOpenRulesAccordion] = useState(true);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between selection:bg-[#2563EB] selection:text-white">
      {/* ========================================================
          1. HERO BANNER WITH DYNAMIC BACKGROUND
          ======================================================== */}
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] flex flex-col justify-between overflow-hidden bg-black text-white">
        {/* Dynamic Country Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${config.bgImage}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/90" />
        </div>

        {/* Top Header */}
        <header className="relative z-10 w-full flex items-center justify-between px-6 sm:px-10 py-5">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-md">
              amaravisa<span className="text-[#38BDF8]">.</span>
            </span>
            <div className="hidden sm:flex flex-col text-[8px] font-bold text-white/80 leading-none uppercase tracking-wider pl-1 border-l border-white/30">
              <span>VISAS</span>
              <span>ON TIME</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            {onBackToDashboard && (
              <button
                type="button"
                onClick={onBackToDashboard}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-semibold text-white transition-all cursor-pointer"
              >
                My Dashboard
              </button>
            )}
            <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs ring-2 ring-white/20 shadow-md">
              <User className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Centered Hero Content */}
        <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-8 max-w-2xl mx-auto my-auto space-y-4">
          {/* Animated Circular Seal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative flex items-center justify-center mb-2"
          >
            <svg className="w-32 h-32 sm:w-36 sm:h-36 animate-[spin_24s_linear_infinite]" viewBox="0 0 160 160">
              <path
                id="stamp-circle-path-country"
                d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
                fill="none"
              />
              <text className="text-[9px] font-mono font-bold tracking-[0.24em] fill-white/80 uppercase">
                <textPath href="#stamp-circle-path-country" startOffset="0%">
                  ★ APPLICATION LODGED • EMBASSY PROCESSING ★
                </textPath>
              </text>
            </svg>

            {/* Inner Center Badge with Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2563EB] to-sky-400 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/20">
                <ShieldCheck className="w-8 h-8" />
              </div>
            </div>
          </motion.div>

          {/* Status Badge: Waiting for approval */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold backdrop-blur-md shadow-lg">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>{config.status}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight drop-shadow-md">
            Your {config.countryName} Visa file is submitted
          </h1>

          <p className="text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
            Your application dossier has been verified by amaravisa attorneys. The official embassy verification is in progress.
          </p>

          {/* Processing Timeline Card */}
          <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-300">Expected Time Period:</span>
              <strong className="text-sky-300 font-bold">{config.processingTimeline}</strong>
            </div>
            <span className="text-white/30 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5 text-emerald-300">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Payment Confirmed</span>
            </div>
          </div>
        </main>

        <div className="h-6" />
      </div>

      {/* ========================================================
          2. THE 5 3D PHYSICAL BOOK PERKS (Matches Thailand & Malaysia)
          ======================================================== */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-14 text-center">
        <div className="mb-8 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Included Benefits &amp; Dossiers
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-bold text-slate-900">
            Travel Perks for {config.countryName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Everything you need for your upcoming journey is bundled with your visa file.
          </p>
        </div>

        {/* 3D Books Flex Grid */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-7">
          {config.books.map((book) => (
            <Book3DCover
              key={book.id}
              icon={book.icon}
              title={book.title}
              desc={book.desc}
              onClick={() => setActiveModalBook(book)}
            />
          ))}
        </div>
      </section>

      {/* ========================================================
          3. COUNTRY SPECIFIC RULES & IMMIGRATION GUIDELINES
          ======================================================== */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-8 pb-14 text-left">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#2563EB] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Important Immigration Rules for {config.countryName}
                </h3>
                <p className="text-xs text-slate-500">
                  Official conditions applicable to your {config.visaType}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpenRulesAccordion((prev) => !prev)}
              className="text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <ChevronDown className={`w-5 h-5 transition-transform ${openRulesAccordion ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {openRulesAccordion && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {config.rules.map((rule, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-bold text-xs sm:text-sm text-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{rule.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-6">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          4. MODAL: BOOK DETAILS VIEW
          ======================================================== */}
      <AnimatePresence>
        {activeModalBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-left shadow-2xl border border-slate-100 relative space-y-4"
            >
              <button
                type="button"
                onClick={() => setActiveModalBook(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                  {React.createElement(activeModalBook.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#2563EB] tracking-wider">
                    {config.countryName} Essential Perk
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeModalBook.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeModalBook.desc}
              </p>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-2 text-slate-600">
                <div className="flex justify-between">
                  <span>Coverage Status</span>
                  <strong className="text-emerald-600">Active &amp; Ready</strong>
                </div>
                <div className="flex justify-between">
                  <span>Authorized Destination</span>
                  <strong className="text-slate-800">{config.countryName}</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalBook(null)}
                className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
              >
                Close Perk Details
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CountryApprovedPerksView;

