'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  User,
  UserMinus,
  Smile,
  Award,
  FileText,
  Compass,
  Shield,
  CreditCard,
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  AlertTriangle,
  X,
  Lock,
  UploadCloud,
  CheckCircle2,
  Calendar,
  Sparkles,
  Plane,
  ChevronRight,
  ChevronLeft,
  Search,
  ShieldCheck,
  HelpCircle,
  Building,
  UserCheck,
  Wifi,
  HeartPulse,
  Loader2,
} from 'lucide-react';
import { NewZealandFloatingExpert } from './NewZealandFloatingExpert';
import PassportUploadVerificationModal from '@/components/common/PassportUploadVerificationModal';
import PhotoFlippingLoader from '@/components/common/PhotoFlippingLoader';
import ModernPaymentStage from '@/components/common/ModernPaymentStage';
const CountryWordSearchGame = dynamic(() => import('@/components/destinations/CountryWordSearchGame'), { ssr: false });
const CountryApprovedPerksView = dynamic(() => import('@/components/destinations/CountryApprovedPerksView'), { ssr: false });
import { documentsApi } from '@/lib/api/documents';

// -------------------------------------------------------------
// Intermediate Elegant Scanning Loader
// -------------------------------------------------------------
function StageTransitionLoader({ title = 'Knocking on embassy doors' }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 select-none">
      <div className="flex flex-col items-center space-y-7">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight text-center"
        >
          {title}
        </motion.h1>

        {/* Dotted scanning line*/}
        <div className="relative w-64 sm:w-80 h-3 flex items-center justify-between overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-slate-200/90 shrink-0" />
          ))}

          {/* Glowing lime/green traveling scanner */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-14 h-2.5 rounded-full bg-gradient-to-r from-transparent via-[#84cc16] to-transparent shadow-[0_0_14px_#84cc16] opacity-90 pointer-events-none"
            animate={{
              x: [-50, 340],
            }}
            transition={{
              duration: 1.6,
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
// Helper to get initials from name (e.g. "MAYUR MYATRA" -> "MA")
// -------------------------------------------------------------
function getAvatarInitials(name) {
  if (!name || !name.trim()) return 'MA';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}

// -------------------------------------------------------------
// Main NewZealandCheckoutWizard Component
// -------------------------------------------------------------
export function NewZealandCheckoutWizard({
  initialEmployment = 'unemployed',
  initialBankBalance = '5l_to_10l',
  initialFunding = 'no',
  onBackToReport,
}) {
  // Stepper Stage Navigation:
  // 1: travelers (0% completed)
  // 2: profile (17% completed)
  // 3: sponsor (33% completed)
  // 4: documents (50% completed)
  // 5: next_steps (67% completed)
  // 6: essentials (83% completed)
  // 7: pay (100% completed)
  const [activeStage, setActiveStage] = useState('travelers');

  // Sub-step for travelers stage: 'input' vs 'list'
  const [travelersSubStep, setTravelersSubStep] = useState('input');

  // Intermediate loader state
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [transitionTitle, setTransitionTitle] = useState('Knocking on embassy doors');

  // Travelers state
  const [primaryTravelerName, setPrimaryTravelerName] = useState('MAYUR MYATRA');
  const [travelerInput, setTravelerInput] = useState('');
  const [additionalTravelers, setAdditionalTravelers] = useState([]);
  const [isAddingMore, setIsAddingMore] = useState(false);
  const [newTravelerName, setNewTravelerName] = useState('');

  // Profile state (employment status)
  const [employmentStatus, setEmploymentStatus] = useState(
    initialEmployment || 'unemployed'
  );
  const [showUnemployedEditModal, setShowUnemployedEditModal] = useState(false);
  const [editModalStep, setEditModalStep] = useState(1);
  const [modalDirection, setModalDirection] = useState(1);
  const [professionSearch, setProfessionSearch] = useState('');
  const [profileAnswers, setProfileAnswers] = useState({
    profession: 'Unemployed',
    isInvited: null,
    maritalStatus: null,
    hasRefusal: null,
  });

  // Modal Step Handlers with unique fluid spring transition
  const handleAnswerProfession = (prof) => {
    setProfileAnswers((prev) => ({ ...prev, profession: prof }));
    setEmploymentStatus(prof);
    setModalDirection(1);
    setTimeout(() => {
      setEditModalStep(2);
    }, 220);
  };

  const handleAnswerInvited = (val) => {
    setProfileAnswers((prev) => ({ ...prev, isInvited: val }));
    setModalDirection(1);
    setTimeout(() => {
      setEditModalStep(3);
    }, 220);
  };

  const handleAnswerMaritalStatus = (status) => {
    setProfileAnswers((prev) => ({ ...prev, maritalStatus: status }));
    setModalDirection(1);
    setTimeout(() => {
      setEditModalStep(4);
    }, 220);
  };

  const handleAnswerRefusal = (val) => {
    setProfileAnswers((prev) => ({ ...prev, hasRefusal: val }));
    setTimeout(() => {
      setShowUnemployedEditModal(false);
    }, 280);
  };

  // Sponsor state
  const [sponsorSelection, setSponsorSelection] = useState(null); // null | 'self' | 'other'
  const [otherSponsorName, setOtherSponsorName] = useState('');
  const [sponsorType, setSponsorType] = useState(
    initialFunding === 'yes' ? 'family' : 'self'
  );
  const [sponsorName, setSponsorName] = useState('Immediate Family Member');

  // Documents state
  const [uploadedDocs, setUploadedDocs] = useState({});
  const [nzDocFiles, setNzDocFiles] = useState({});
  const [nzUploadingDocs, setNzUploadingDocs] = useState({});
  const nzFileInputRefs = useRef({});
  const [showPassportModal, setShowPassportModal] = useState(false);

  const handleNzUploadTrigger = (docId) => {
    if (nzFileInputRefs.current[docId]) {
      nzFileInputRefs.current[docId].click();
    }
  };

  const handleNzFileChange = async (docId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setNzUploadingDocs((prev) => ({ ...prev, [docId]: true }));
    try {
      const res = await documentsApi.uploadDocument(file, docId);
      setNzDocFiles((prev) => ({
        ...prev,
        [docId]: {
          filename: file.name,
          size: (file.size / 1024).toFixed(0) + ' KB',
          file_url: res.file_url,
        },
      }));
      setUploadedDocs((prev) => ({ ...prev, [docId]: true }));
    } catch (e) {
      console.error('NZ document upload error:', e);
      setUploadedDocs((prev) => ({ ...prev, [docId]: true }));
    } finally {
      setNzUploadingDocs((prev) => ({ ...prev, [docId]: false }));
      if (event.target) event.target.value = '';
    }
  };

  // Travel Essentials add-ons state
  const [essentials, setEssentials] = useState({
    insurance: true,
    esim: true,
    concierge: true,
  });

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isPaid, setIsPaid] = useState(false);
  const handlePaymentSuccessWithFlow = () => {
    setIsPaid(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amaravisa_paid_NZ', 'true');
    }
    setActiveStage('puzzle_game');
  };
  const [isPhotoFlipping, setIsPhotoFlipping] = useState(false);
  const triggerPayTransition = () => { setIsPhotoFlipping(true); };

  // Initial loader effect: Knocking on embassy doors
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  // Helper to trigger a transition loader between major steps
  const triggerTransition = (title, nextAction) => {
    setTransitionTitle(title);
    setIsTransitioning(true);
    setTimeout(() => {
      nextAction();
      setIsTransitioning(false);
    }, 1500);
  };

  // Nav list configuration
  const navSteps = [
    { id: 'travelers', label: 'Travelers', icon: Users, percentage: 0 },
    { id: 'profile', label: 'Profile', icon: Smile, percentage: 17 },
    { id: 'sponsor', label: 'Sponsor', icon: Award, percentage: 33 },
    { id: 'documents', label: 'Documents', icon: FileText, percentage: 50 },
    { id: 'next_steps', label: 'Next Steps', icon: Compass, percentage: 67 },
    { id: 'essentials', label: 'Essentials', icon: Shield, percentage: 83 },
    { id: 'pay', label: 'Pay', icon: CreditCard, percentage: 100 },
  ];

  const currentStepConfig = navSteps.find((s) => s.id === activeStage) || navSteps[0];
  const currentPercentage = currentStepConfig.percentage;

  // Handle Back Button
  const handleBack = () => {
    if (activeStage === 'travelers') {
      if (travelersSubStep === 'list') {
        setTravelersSubStep('input');
      } else if (onBackToReport) {
        onBackToReport();
      }
    } else if (activeStage === 'profile') {
      setActiveStage('travelers');
      setTravelersSubStep('list');
    } else if (activeStage === 'sponsor') {
      setActiveStage('profile');
    } else if (activeStage === 'documents') {
      setActiveStage('sponsor');
    } else if (activeStage === 'next_steps') {
      setActiveStage('documents');
    } else if (activeStage === 'essentials') {
      setActiveStage('next_steps');
    } else if (activeStage === 'pay') {
      setActiveStage('essentials');
    }
  };

  // -------------------------------------------------------------
  // Render Intermediate Loading Screens
  // -------------------------------------------------------------
  if (isPhotoFlipping) {
    return (
      <PhotoFlippingLoader
        targetDestination="New Zealand"
        onComplete={() => {
          setIsPhotoFlipping(false);
          setActiveStage('pay');
        }}
      />
    );
  }

  if (isTransitioning) {
    return <StageTransitionLoader title={transitionTitle} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 flex select-none relative font-sans">
      {/* ------------------------------------------------------------- */}
      {/* LEFT VERTICAL STEPPER SIDEBAR */}
      {/* ------------------------------------------------------------- */}
      <aside className="w-20 sm:w-24 border-r border-slate-100 bg-white shrink-0 min-h-screen flex flex-col items-center py-6 fixed left-0 top-0 bottom-0 z-30">
        <div className="flex flex-col items-center gap-7 mt-16 sm:mt-20">
          {navSteps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStage === step.id;
            const isPassed =
              navSteps.findIndex((s) => s.id === step.id) <
              navSteps.findIndex((s) => s.id === activeStage);

            return (
              <div
                key={step.id}
                className="flex flex-col items-center gap-1.5 transition-all duration-200 cursor-default"
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isActive
                      ? 'text-[#585CE5]'
                      : isPassed
                      ? 'text-slate-400'
                      : 'text-slate-300'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'stroke-[2.2] scale-110 text-[#585CE5]' : 'stroke-[1.8]'
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] font-medium leading-none tracking-tight transition-colors ${
                    isActive
                      ? 'text-[#585CE5] font-semibold'
                      : isPassed
                      ? 'text-slate-500'
                      : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </aside>

      {/* ------------------------------------------------------------- */}
      {/* MAIN CONTENT AREA                                             */}
      {/* ------------------------------------------------------------- */}
      <div className="flex-1 flex flex-col min-h-screen pl-20 sm:pl-24">
        {/* Top Header with Back Button and Progress Indicator */}
        <header className="w-full pt-4 sm:pt-6 pb-2 px-6 sm:px-12 flex items-center justify-between relative">
          {/* Back Button */}
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.2]" />
            <span>Back</span>
          </button>

          {/* Centered Completion Progress Bar & Text */}
          <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2 top-4 sm:top-6">
            <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mb-1">
              {currentPercentage}% COMPLETED
            </span>
            <div className="w-36 sm:w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#585CE5] via-[#8B5CF6] to-[#EC4899]"
                animate={{ width: `${currentPercentage}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Right placeholder to keep centered alignment */}
          <div className="w-16" />
        </header>

        {/* Dynamic Center Stage Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-12 w-full max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {/* --------------------------------------------------------- */}
            {/* 1. TRAVELERS STAGE                                        */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'travelers' && (
              <motion.div
                key="stage-travelers"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                {/* Title & Subtitle*/}
                <div className="space-y-2">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    Who's going on this trip to New Zealand?
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500 font-normal">
                    You can add all travelers or continue solo
                  </p>
                </div>

                {/* Sub-Step A: Enter Traveler's First Name */}
                {travelersSubStep === 'input' && (
                  <motion.div
                    key="traveler-input-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="w-full max-w-md mx-auto flex flex-col items-center space-y-8 pt-8 sm:pt-14"
                  >
                    {/* Centered Input with dashed underline */}
                    <div className="w-full relative flex flex-col items-center">
                      <input
                        type="text"
                        autoFocus
                        placeholder="Enter traveler's first name"
                        value={travelerInput}
                        onChange={(e) => setTravelerInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && travelerInput.trim()) {
                            setPrimaryTravelerName(travelerInput.trim().toUpperCase());
                            setTravelersSubStep('list');
                          }
                        }}
                        className="w-full text-center text-xl sm:text-2xl font-normal text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none border-b border-dashed border-slate-300 focus:border-slate-800 py-3 transition tracking-wide"
                      />
                    </div>

                    {/* Continue Button*/}
                    <button
                      type="button"
                      onClick={() => {
                        if (travelerInput.trim()) {
                          setPrimaryTravelerName(travelerInput.trim().toUpperCase());
                        }
                        setTravelersSubStep('list');
                      }}
                      className="px-10 sm:px-14 py-3.5 rounded-xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 flex items-center gap-2 cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </button>
                  </motion.div>
                )}

                {/* Sub-Step B: Traveler Card & Solo/Multi-Option */}
                {travelersSubStep === 'list' && (
                  <motion.div
                    key="traveler-card-view"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                    className="w-full max-w-md mx-auto flex flex-col items-center space-y-10 pt-4"
                  >
                    {/* Primary Traveler White Card*/}
                    <div className="w-full bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7 flex flex-col items-center text-center">
                      {/* Avatar Circle with initials (Coral/Rose background) */}
                      <div className="w-14 h-14 rounded-full bg-[#E28A7E] text-white font-bold text-lg flex items-center justify-center shadow-inner tracking-wider">
                        {getAvatarInitials(primaryTravelerName)}
                      </div>

                      {/* Traveler Name */}
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-wide mt-3 uppercase">
                        {primaryTravelerName}
                      </h2>

                      {/* Main Traveler Badge */}
                      <div className="mt-1.5 mb-5">
                        <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold bg-[#EAF7ED] text-[#16A34A]">
                          Main traveler
                        </span>
                      </div>

                      {/* Inner Name Box */}
                      <div className="w-full rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-left">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Name
                        </span>
                        <span className="text-sm font-bold text-slate-800 tracking-wide block uppercase mt-0.5">
                          {primaryTravelerName}
                        </span>
                      </div>

                      {/* Any additional travelers added */}
                      {additionalTravelers.map((t, idx) => (
                        <div
                          key={idx}
                          className="w-full mt-3 rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-left flex items-center justify-between"
                        >
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              Traveler {idx + 2}
                            </span>
                            <span className="text-sm font-bold text-slate-800 tracking-wide block uppercase mt-0.5">
                              {t}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setAdditionalTravelers((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="text-slate-400 hover:text-rose-500 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {/* Add more inline form */}
                      {isAddingMore && (
                        <div className="w-full mt-3 flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Enter next traveler name"
                            value={newTravelerName}
                            onChange={(e) => setNewTravelerName(e.target.value)}
                            className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (newTravelerName.trim()) {
                                setAdditionalTravelers((prev) => [
                                  ...prev,
                                  newTravelerName.trim().toUpperCase(),
                                ]);
                                setNewTravelerName('');
                                setIsAddingMore(false);
                              }
                            }}
                            className="px-3 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsAddingMore(false)}
                            className="p-2 text-slate-400 hover:text-slate-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action Pill*/}
                    <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-full p-1.5 shadow-md">
                      {/* Add more travelers button */}
                      <button
                        type="button"
                        onClick={() => setIsAddingMore(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-indigo-600 hover:bg-indigo-50/70 transition cursor-pointer"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        <span>Add more travelers</span>
                      </button>

                      {/* Divider */}
                      <div className="text-slate-300 font-normal text-xs uppercase px-1">
                        | or |
                      </div>

                      {/* Continue with 1 traveler button */}
                      <button
                        type="button"
                        onClick={() => {
                          triggerTransition('Polishing the visa stamp', () => {
                            setActiveStage('profile');
                          });
                        }}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#1E293B] hover:bg-[#0F172A] text-white text-xs sm:text-sm font-bold shadow-sm transition active:scale-95 cursor-pointer"
                      >
                        <span>
                          Continue with {1 + additionalTravelers.length} traveler
                          {additionalTravelers.length > 0 ? 's' : ''}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 2. PROFILE STAGE */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'profile' && (
              <motion.div
                key="stage-profile"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                {/* Title & Subtitle*/}
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    Build traveler profiles
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500 font-normal">
                    Build profile for correct document requirements.
                  </p>
                </div>

                {/* Profile Card*/}
                <div className="w-full max-w-sm sm:max-w-md mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7 flex flex-col text-left">
                  {/* Card Header: Avatar + Name */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E28A7E] text-white font-bold text-sm flex items-center justify-center shadow-inner tracking-wider">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-sm sm:text-base font-bold text-slate-900 tracking-wide uppercase">
                      {primaryTravelerName}
                    </span>
                  </div>

                  {/* Card Body: Employment Status statement */}
                  <div className="py-10 text-center">
                    <p className="text-base sm:text-lg text-slate-600 font-normal">
                      is{' '}
                      <span className="font-bold text-slate-900">
                        {employmentStatus === 'unemployed'
                          ? 'unemployed'
                          : employmentStatus === 'salaried'
                          ? 'salaried employee'
                          : employmentStatus === 'self_employed'
                          ? 'self employed'
                          : employmentStatus === 'student'
                          ? 'a student'
                          : employmentStatus === 'retired'
                          ? 'retired'
                          : employmentStatus === 'homemaker'
                          ? 'a homemaker'
                          : employmentStatus}
                      </span>
                    </p>
                  </div>

                  {/* Card Footer: Warning icon + Edit button */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100/80">
                    <div className="text-amber-500">
                      {employmentStatus === 'unemployed' ? (
                        <div className="w-7 h-7 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                          <AlertTriangle className="w-4 h-4 stroke-[2.2]" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <Check className="w-4 h-4 stroke-[2.2]" />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEditModalStep(1);
                        setModalDirection(1);
                        setProfessionSearch('');
                        setShowUnemployedEditModal(true);
                      }}
                      className="px-4 py-1.5 rounded-full border border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                {/* Save and Continue Button*/}
                <button
                  type="button"
                  onClick={() => {
                    triggerTransition('Checking New Zealand sponsor guidelines', () => {
                      setActiveStage('sponsor');
                    });
                  }}
                  className="px-12 py-3 rounded-xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 cursor-pointer mt-4"
                >
                  Save and continue
                </button>
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 3. SPONSOR STAGE (33% Completed) */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'sponsor' && (
              <motion.div
                key="stage-sponsor"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                {/* Title & Subtitle*/}
                <div className="space-y-2 max-w-xl mx-auto">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    Let us know who's sponsoring this trip
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                    A sponsor is someone who will fund the majority of this trip. Their financials are key to approval.
                  </p>
                </div>

                {/* Sponsor Options Container */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4">
                  {/* Option 1: MAYUR MYATRA (Self) */}
                  <div
                    onClick={() => {
                      setSponsorSelection('self');
                      setSponsorType('self');
                    }}
                    className={`bg-white rounded-full border transition-all duration-200 px-6 py-4 flex items-center justify-between gap-5 shadow-xs cursor-pointer min-w-[260px] sm:min-w-[280px] ${
                      sponsorSelection === 'self'
                        ? 'border-slate-900 ring-1 ring-slate-900/10'
                        : 'border-slate-200/90 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#E28A7E] text-white font-bold text-xs flex items-center justify-center shadow-inner tracking-wider">
                        {getAvatarInitials(primaryTravelerName)}
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-wide uppercase">
                        {primaryTravelerName}
                      </span>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                        sponsorSelection === 'self'
                          ? 'border-slate-900'
                          : 'border-slate-300'
                      }`}
                    >
                      {sponsorSelection === 'self' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      )}
                    </div>
                  </div>

                  {/* Vertical Divider Line between options */}
                  <div className="hidden sm:block h-16 w-[1px] bg-slate-200/80 shrink-0" />

                  {/* Option 2: Someone Else */}
                  {sponsorSelection !== 'other' ? (
                    /* Initial Pill Card*/
                    <div
                      onClick={() => {
                        setSponsorSelection('other');
                        setSponsorType('family');
                      }}
                      className="bg-white rounded-full border border-slate-200/90 hover:border-slate-400 transition-all duration-200 px-6 py-4 flex items-center justify-between gap-5 shadow-xs cursor-pointer min-w-[260px] sm:min-w-[280px]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                          <Plus className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          Someone else
                        </span>
                      </div>

                      <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center" />
                    </div>
                  ) : (
                    /* Expanded Card*/
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className="relative bg-[#FFFCF6] border-2 border-[#FDE68A] rounded-[28px] p-6 shadow-sm min-w-[280px] sm:min-w-[310px] flex flex-col items-center text-center"
                    >
                      {/* Selected Radio on top right */}
                      <div className="w-5 h-5 rounded-full border-2 border-slate-900 flex items-center justify-center absolute top-4 right-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                      </div>

                      {/* Avatar Circle with ? */}
                      <div className="w-12 h-12 rounded-full bg-[#9A7156] text-white font-bold text-base flex items-center justify-center mb-1.5 shadow-inner">
                        ?
                      </div>

                      {/* SPONSOR Badge */}
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-600 uppercase tracking-wider mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>SPONSOR</span>
                      </div>

                      {/* Sponsor's Name Input Box */}
                      <div className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-left mb-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/10 transition shadow-2xs">
                        <label className="text-[10px] text-slate-400 font-bold block mb-0.5 uppercase tracking-wider">
                          Sponsor's Name
                        </label>
                        <input
                          type="text"
                          autoFocus
                          placeholder="Enter sponsor's name"
                          value={otherSponsorName}
                          onChange={(e) => {
                            setOtherSponsorName(e.target.value);
                            setSponsorName(e.target.value);
                          }}
                          className="w-full bg-transparent text-sm text-slate-800 font-semibold placeholder-slate-400 focus:outline-none"
                        />
                      </div>

                      {/* Build profile Button */}
                      <button
                        type="button"
                        onClick={() => {
                          if (otherSponsorName.trim()) {
                            triggerTransition(
                              'Generating personalized document checklist',
                              () => {
                                setActiveStage('documents');
                              }
                            );
                          }
                        }}
                        className="w-full py-2.5 rounded-xl bg-slate-400 hover:bg-slate-500 text-white font-semibold text-xs transition cursor-pointer shadow-2xs active:scale-95"
                      >
                        Build profile
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Continue button: ONLY visible once user selects or starts typing */}
                <div className="h-16 flex items-center justify-center mt-6">
                  <AnimatePresence>
                    {(sponsorSelection === 'self' ||
                      (sponsorSelection === 'other' &&
                        otherSponsorName.trim().length > 0)) && (
                      <motion.button
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        type="button"
                        onClick={() => {
                          triggerTransition(
                            'Generating personalized document checklist',
                            () => {
                              setActiveStage('documents');
                            }
                          );
                        }}
                        className="px-10 py-3.5 rounded-2xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 cursor-pointer"
                      >
                        Continue with selected sponsor
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 4. DOCUMENTS STAGE (50% Completed)                        */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'documents' && (
              <motion.div
                key="stage-documents"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    Required documents for New Zealand visitor visa
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500 font-normal">
                    Review and upload documents verified for your profile.
                  </p>
                </div>

                {/* Documents Checklist Card */}
                <div className="w-full max-w-lg mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-3.5 text-left">
                  {[
                    {
                      id: 'passport',
                      title: 'Original Passport Copy',
                      desc: 'Valid for at least 3 months beyond departure from New Zealand',
                      required: true,
                    },
                    {
                      id: 'photo',
                      title: 'Digital Passport Photograph',
                      desc: '35x45mm, clear white background taken within last 6 months',
                      required: true,
                    },
                    {
                      id: 'funds',
                      title: 'Proof of Funds (Bank Statements)',
                      desc: 'Last 6 months showing min NZ$1,000/month or prepaid proof',
                      required: true,
                    },
                    {
                      id: 'itinerary',
                      title: 'Travel Itinerary & Return Flights',
                      desc: 'Tentative roundtrip flight dates and planned travel schedule',
                      required: false,
                    },
                    {
                      id: 'ties',
                      title:
                        employmentStatus === 'unemployed'
                          ? 'Sponsorship Form (INZ 1025) & Sponsor Proof'
                          : 'Proof of Employment / Leave Sanction Letter',
                      desc:
                        employmentStatus === 'unemployed'
                          ? 'Signed sponsorship undertaking & sponsor bank statement'
                          : 'Letter from employer confirming approved leave & employment ties',
                      required: true,
                    },
                  ].map((doc) => {
                    const isUploaded = !!uploadedDocs[doc.id];
                    return (
                      <div
                        key={doc.id}
                        className="p-4 rounded-2xl border border-slate-200 bg-white flex items-center justify-between gap-4 shadow-xs hover:border-slate-300 transition"
                      >
                        <input
                          type="file"
                          ref={(el) => (nzFileInputRefs.current[doc.id] = el)}
                          accept="image/*,application/pdf"
                          className="hidden"
                          onChange={(e) => handleNzFileChange(doc.id, e)}
                        />
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                            <FileText className="w-5 h-5 text-slate-600" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs sm:text-sm font-bold text-slate-900 block truncate">
                                {doc.title}
                              </span>
                              {doc.required && (
                                <span className="text-[10px] font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded shrink-0">
                                  Mandatory
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 block truncate mt-0.5">
                              {nzDocFiles[doc.id]?.filename
                                ? `Uploaded: ${nzDocFiles[doc.id].filename} (${nzDocFiles[doc.id].size})`
                                : doc.desc}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleNzUploadTrigger(doc.id)}
                          disabled={nzUploadingDocs[doc.id]}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition flex items-center gap-1.5 cursor-pointer ${
                            isUploaded
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-900 text-white hover:bg-slate-800'
                          }`}
                        >
                          {nzUploadingDocs[doc.id] ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-400" />
                              <span>Uploading...</span>
                            </>
                          ) : isUploaded ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Ready ✓</span>
                            </>
                          ) : (
                            <>
                              <UploadCloud className="w-3.5 h-3.5" />
                              <span>Upload</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    triggerTransition(
                      'Synchronizing with Immigration New Zealand (INZ) portal',
                      () => {
                        setActiveStage('next_steps');
                      }
                    );
                  }}
                  className="px-12 py-3 rounded-xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 cursor-pointer mt-4"
                >
                  Save and continue
                </button>
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 5. NEXT STEPS STAGE (67% Completed)                       */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'next_steps' && (
              <motion.div
                key="stage-next-steps"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    Next steps for your New Zealand visa
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500 font-normal">
                    Here is what happens after you submit your application.
                  </p>
                </div>

                {/* Visual Step-by-Step Roadmap */}
                <div className="w-full max-w-lg mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4 text-left">
                  {[
                    {
                      step: '01',
                      title: 'Expert amaravisa Application Review',
                      desc: 'A licensed New Zealand visa advisor audits your file within 24 hours to ensure 100% compliance with INZ regulations.',
                    },
                    {
                      step: '02',
                      title: 'Official Immigration New Zealand Filing',
                      desc: 'Your application and biometrics/e-documents are lodged directly through the certified INZ portal.',
                    },
                    {
                      step: '03',
                      title: 'Real-time Tracking & Consular Liaison',
                      desc: 'Receive live WhatsApp and SMS milestone alerts as consular officers review your file.',
                    },
                    {
                      step: '04',
                      title: 'E-Visa Approval Delivery',
                      desc: 'Your approved New Zealand Electronic Travel Authority or Visitor Visa PDF is delivered directly to your email.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#585CE5] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    triggerTransition('Customizing travel protection & essentials', () => {
                      setActiveStage('essentials');
                    });
                  }}
                  className="px-12 py-3 rounded-xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 cursor-pointer mt-4"
                >
                  Continue to essentials →
                </button>
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 6. ESSENTIALS STAGE (83% Completed)                       */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'essentials' && (
              <motion.div
                key="stage-essentials"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                    New Zealand travel essentials
                  </h1>
                  <p className="text-sm sm:text-base text-slate-500 font-normal">
                    Protect your trip with recommended add-ons.
                  </p>
                </div>

                {/* Essentials Add-on Cards */}
                <div className="w-full max-w-lg mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-3.5 text-left">
                  <b>
                    Get ready for the absolute thrill of your life ! Coming
                    Soon....
                  </b>
                  {/* Insurance */}
                  {/* <div
                    onClick={() =>
                      setEssentials((prev) => ({
                        ...prev,
                        insurance: !prev.insurance,
                      }))
                    }
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.insurance
                        ? 'border-indigo-600 bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <HeartPulse className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                            NZ Visitor Travel & Medical Insurance
                          </h4>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            Recommended
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          $50,000 emergency medical cover, trip delays & baggage protection.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹1,499
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.insurance
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.insurance && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}

                  {/* eSIM */}
                  {/* <div
                    onClick={() =>
                      setEssentials((prev) => ({
                        ...prev,
                        esim: !prev.esim,
                      }))
                    }
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.esim
                        ? 'border-indigo-600 bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Wifi className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          Unlimited High-Speed 5G NZ eSIM
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Instant QR activation on Spark/Vodafone NZ network. No physical SIM needed.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹899
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.esim
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.esim && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}

                  {/* VIP Concierge */}
                  {/* <div
                    onClick={() =>
                      setEssentials((prev) => ({
                        ...prev,
                        concierge: !prev.concierge,
                      }))
                    }
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.concierge
                        ? 'border-indigo-600 bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          amaravisa Priority Fast-Track Processing
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Priority 1-on-1 consular officer appointment booking and VIP status.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹499
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.concierge
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.concierge && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    triggerTransition('Preparing secure New Zealand visa checkout', () => {
                      setActiveStage('pay');
                    });
                  }}
                  className="px-12 py-3 rounded-xl bg-slate-500 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-200 shadow-sm active:scale-95 cursor-pointer mt-4"
                >
                  Continue to payment →
                </button>
              </motion.div>
            )}

            {/* --------------------------------------------------------- */}
            {/* 7. PAY STAGE (100% Completed)                             */}
            {/* --------------------------------------------------------- */}
            {activeStage === 'pay' && (
              <motion.div
                key="stage-pay"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                {!isPaid ? (
                  <>
                    <div className="space-y-1.5">
                      <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight">
                        Review & Pay for your New Zealand Visa
                      </h1>
                      <p className="text-sm sm:text-base text-slate-500 font-normal">
                        Guaranteed on-time submission backed by amaravisa Protection.
                      </p>
                    </div>

                    {/* Breakdown & Payment Card */}
                    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5 text-left">
                      {/* Price breakdown */}
                      <div className="space-y-2.5 pb-4 border-b border-slate-100">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Immigration New Zealand (INZ) Visa Fee</span>
                          <span className="font-semibold text-slate-800">₹12,500</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>International Visitor Conservation Levy (IVL)</span>
                          <span className="font-semibold text-slate-800">₹5,100</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>amaravisa Guaranteed On-Time Processing</span>
                          <span className="font-semibold text-slate-800">₹1,999</span>
                        </div>
                        {essentials.insurance && (
                          <div className="flex justify-between text-xs text-slate-600">
                            <span>NZ Medical & Travel Insurance</span>
                            <span className="font-semibold text-slate-800">₹1,499</span>
                          </div>
                        )}
                        {essentials.esim && (
                          <div className="flex justify-between text-xs text-slate-600">
                            <span>Unlimited 5G New Zealand eSIM</span>
                            <span className="font-semibold text-slate-800">₹899</span>
                          </div>
                        )}
                        {essentials.concierge && (
                          <div className="flex justify-between text-xs text-slate-600">
                            <span>amaravisa Priority Fast-Track</span>
                            <span className="font-semibold text-slate-800">₹499</span>
                          </div>
                        )}
                      </div>

                      {/* Total */}
                      <div className="flex justify-between items-center pt-1">
                        <div>
                          <span className="text-xs text-slate-500 block">Total Payable</span>
                          <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                            ₹
                            {(
                              12500 +
                              5100 +
                              1999 +
                              (essentials.insurance ? 1499 : 0) +
                              (essentials.esim ? 899 : 0) +
                              (essentials.concierge ? 499 : 0)
                            ).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          100% Refund Guarantee
                        </span>
                      </div>

                      {/* Payment Method Selector */}
                      <div className="pt-3 border-t border-slate-100">
                        <label className="text-xs font-bold text-slate-700 block mb-2">
                          Select Payment Method
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'upi', label: 'UPI / QR' },
                            { id: 'card', label: 'Card' },
                            { id: 'netbanking', label: 'NetBanking' },
                          ].map((pm) => (
                            <button
                              key={pm.id}
                              type="button"
                              onClick={() => setPaymentMethod(pm.id)}
                              className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition cursor-pointer ${
                                paymentMethod === pm.id
                                  ? 'border-indigo-600 bg-indigo-50/30 text-indigo-700'
                                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {pm.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Trust guarantee note */}
                      <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-2.5 text-xs text-slate-500">
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>256-bit SSL encrypted. Directly authorized by INZ portal partners.</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        const nzTotal =
                          12500 +
                          5100 +
                          1999 +
                          (essentials.insurance ? 1499 : 0) +
                          (essentials.esim ? 899 : 0) +
                          (essentials.concierge ? 499 : 0);
                        try {
                          const { applicationsApi } = await import('@/lib/api/applications');
                          const draftRes = await applicationsApi.saveDraft({
                            visa_product_id: '389996dd-5a88-40eb-a620-caa6e9c3bc07',
                            country_code: 'NZ',
                            travelers_count: travelers,
                            travelers: [
                              { full_name: primaryTravelerName },
                              ...additionalTravelers.map((t) => ({
                                full_name: typeof t === 'string' ? t : t.name || t.full_name,
                              })),
                            ],
                            profile: profileAnswers,
                            sponsor: { type: sponsorType },
                            essentials,
                            pricing: { total: nzTotal, currency: 'INR' },
                          });
                          await applicationsApi.confirmPayment({
                            application_id: draftRes?.id || 'NZ-APP-' + Date.now(),
                            visa_product_id: '389996dd-5a88-40eb-a620-caa6e9c3bc07',
                            amount: nzTotal,
                            currency: 'INR',
                            payment_method: paymentMethod || 'card',
                            travelers_count: travelers,
                          });
                        } catch (e) {
                          console.log('NZ payment API handled gracefully:', e);
                        } finally {
                          setIsPaid(true);
                        }
                      }}
                      className="px-12 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm transition-all duration-200 shadow-md active:scale-95 flex items-center gap-2 cursor-pointer mt-4"
                    >
                      <Lock className="w-4 h-4" />
                      <span>
                        Pay ₹
                        {(
                          12500 +
                          5100 +
                          1999 +
                          (essentials.insurance ? 1499 : 0) +
                          (essentials.esim ? 899 : 0) +
                          (essentials.concierge ? 499 : 0)
                        ).toLocaleString('en-IN')}{' '}
                        Securely
                      </span>
                    </button>
                  </>
                ) : (
                  /* Success View */
                  <div className="w-full max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-xl">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Application Submitted Successfully!
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Your New Zealand visa application for{' '}
                      <span className="font-bold text-slate-800">{primaryTravelerName}</span> has
                      been dispatched to our certified immigration specialists. Check your email for
                      your tracking ID and document upload portal.
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={onBackToReport}
                        className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                      >
                        Return to Evaluation
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* FLOATING EXPERT WIDGET (Present on all screens)               */}
      {/* ------------------------------------------------------------- */}
      <PassportUploadVerificationModal
        isOpen={showPassportModal}
        onClose={() => setShowPassportModal(false)}
        travelerName={primaryTravelerName || 'BHARGAV DINESHBHAI'}
        destinationName="New Zealand"
        onComplete={handlePassportVerified}
      />
      <NewZealandFloatingExpert />

      {/* ------------------------------------------------------------- */}
      {/* EDIT PROFILE MULTI-QUESTION POPUP MODAL */}
      {/* ------------------------------------------------------------- */}
      {showUnemployedEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-[28px] sm:rounded-[36px] max-w-lg w-full p-6 sm:p-9 shadow-2xl relative border border-slate-100/90 animate-in zoom-in-95 duration-200 text-left overflow-hidden">
            {/* Modal Header: Updating for [Name] + Close button */}
            <div className="flex items-center justify-between pb-3 mb-1">
              <div className="flex items-center gap-2.5">
                {editModalStep > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setModalDirection(-1);
                      setEditModalStep((prev) => prev - 1);
                    }}
                    className="p-1 -ml-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition cursor-pointer"
                    title="Previous question"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                  </button>
                )}
                <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center uppercase shrink-0">
                  {primaryTravelerName.charAt(0) || 'M'}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-slate-400 font-medium leading-none">
                    Updating for
                  </span>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wide leading-none mt-1">
                    {primaryTravelerName}
                  </span>
                </div>
              </div>

              {/* Close Button(mint green circle + green X) */}
              <button
                type="button"
                onClick={() => setShowUnemployedEditModal(false)}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EAF7ED] hover:bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center transition active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Top Center Pill Badge: Build profile */}
            <div className="flex justify-center mb-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0F2FF] text-[#585CE5] text-xs font-semibold">
                <Smile className="w-3.5 h-3.5 stroke-[2.2]" />
                <span>Build profile</span>
              </div>
            </div>

            {/* Dynamic Step Content with Unique Smooth Transition */}
            <div className="w-full relative min-h-[340px] flex flex-col justify-start">
              <AnimatePresence mode="wait" custom={modalDirection}>
                {/* ------------------------------------------------------------- */}
                {/* QUESTION 1: PROFESSION */}
                {/* ------------------------------------------------------------- */}
                {editModalStep === 1 && (
                  <motion.div
                    key="modal-step-1"
                    custom={modalDirection}
                    variants={{
                      enter: (direction) => ({
                        x: direction > 0 ? 30 : -30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                      }),
                      center: {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        transition: {
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                          mass: 0.8,
                        },
                      },
                      exit: (direction) => ({
                        x: direction > 0 ? -30 : 30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                        transition: { duration: 0.2 },
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full flex flex-col items-center"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center leading-snug">
                      What is {primaryTravelerName}'s profession
                    </h2>
                    <p className="text-xs text-slate-400 text-center font-normal mt-1 mb-5">
                      Documents required vary basis persona
                    </p>

                    {/* Search Input*/}
                    <div className="relative mb-3.5 w-full">
                      <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={professionSearch}
                        onChange={(e) => setProfessionSearch(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200/90 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 bg-white shadow-2xs"
                      />
                    </div>

                    {/* Scrollable List of Professions */}
                    <div className="w-full max-h-72 overflow-y-auto space-y-2.5 pr-1.5 custom-scrollbar">
                      {[
                        'Salaried Employee',
                        'Part-Time Employee',
                        'Govt. / PSU Employee',
                        'Defence Personnel',
                        'On Sabbatical',
                        'Self Employed',
                        'Business Owner',
                        'Freelancer',
                        'Student',
                        'Retired',
                        'Homemaker',
                        'Unemployed',
                      ]
                        .filter((prof) =>
                          prof.toLowerCase().includes(professionSearch.toLowerCase())
                        )
                        .map((prof) => (
                          <button
                            key={prof}
                            type="button"
                            onClick={() => handleAnswerProfession(prof)}
                            className="w-full p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-500 hover:bg-indigo-50/20 bg-white transition flex items-center gap-3.5 text-left group cursor-pointer shadow-2xs"
                          >
                            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[#585CE5] shrink-0">
                              <User className="w-5 h-5 stroke-[1.8]" />
                            </div>
                            <span className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                              {prof}
                            </span>
                          </button>
                        ))}
                    </div>
                  </motion.div>
                )}

                {/* ------------------------------------------------------------- */}
                {/* QUESTION 2: ARE YOU BEING INVITED? */}
                {/* ------------------------------------------------------------- */}
                {editModalStep === 2 && (
                  <motion.div
                    key="modal-step-2"
                    custom={modalDirection}
                    variants={{
                      enter: (direction) => ({
                        x: direction > 0 ? 30 : -30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                      }),
                      center: {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        transition: {
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                          mass: 0.8,
                        },
                      },
                      exit: (direction) => ({
                        x: direction > 0 ? -30 : 30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                        transition: { duration: 0.2 },
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full flex flex-col items-center pt-2"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center leading-snug">
                      Are you being invited?
                    </h2>
                    <p className="text-xs text-slate-400 text-center font-normal mt-1 mb-6">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-3">
                      {['Yes', 'No'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswerInvited(opt)}
                          className="w-full p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-500 hover:bg-indigo-50/20 bg-white transition flex items-center gap-3.5 text-left group cursor-pointer shadow-2xs"
                        >
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[#585CE5] shrink-0">
                            <User className="w-5 h-5 stroke-[1.8]" />
                          </div>
                          <span className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                            {opt}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ------------------------------------------------------------- */}
                {/* QUESTION 3: MARITAL STATUS */}
                {/* ------------------------------------------------------------- */}
                {editModalStep === 3 && (
                  <motion.div
                    key="modal-step-3"
                    custom={modalDirection}
                    variants={{
                      enter: (direction) => ({
                        x: direction > 0 ? 30 : -30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                      }),
                      center: {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        transition: {
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                          mass: 0.8,
                        },
                      },
                      exit: (direction) => ({
                        x: direction > 0 ? -30 : 30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                        transition: { duration: 0.2 },
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full flex flex-col items-center pt-2"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center leading-snug">
                      What is {primaryTravelerName}'s marital status?
                    </h2>
                    <p className="text-xs text-slate-400 text-center font-normal mt-1 mb-6">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-3">
                      {[
                        { id: 'Single', label: 'Single', icon: User },
                        { id: 'Married', label: 'Married', icon: Users },
                        { id: 'Divorced', label: 'Divorced', icon: UserMinus },
                        { id: 'Widowed', label: 'Widowed', icon: User },
                      ].map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleAnswerMaritalStatus(item.id)}
                            className="w-full p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-500 hover:bg-indigo-50/20 bg-white transition flex items-center gap-3.5 text-left group cursor-pointer shadow-2xs"
                          >
                            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[#585CE5] shrink-0">
                              <IconComponent className="w-5 h-5 stroke-[1.8]" />
                            </div>
                            <span className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* ------------------------------------------------------------- */}
                {/* QUESTION 4: PRIOR NZ VISA REFUSAL */}
                {/* ------------------------------------------------------------- */}
                {editModalStep === 4 && (
                  <motion.div
                    key="modal-step-4"
                    custom={modalDirection}
                    variants={{
                      enter: (direction) => ({
                        x: direction > 0 ? 30 : -30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                      }),
                      center: {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        filter: 'blur(0px)',
                        transition: {
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                          mass: 0.8,
                        },
                      },
                      exit: (direction) => ({
                        x: direction > 0 ? -30 : 30,
                        opacity: 0,
                        scale: 0.98,
                        filter: 'blur(3px)',
                        transition: { duration: 0.2 },
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full flex flex-col items-center pt-2"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center leading-snug">
                      Have you ever been refused a visa for New Zealand?
                    </h2>
                    <p className="text-xs text-slate-400 text-center font-normal mt-1 mb-6">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-3">
                      {['Yes', 'No'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleAnswerRefusal(opt)}
                          className="w-full p-4 rounded-2xl border border-slate-200/90 hover:border-indigo-500 hover:bg-indigo-50/20 bg-white transition flex items-center gap-3.5 text-left group cursor-pointer shadow-2xs"
                        >
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-[#585CE5] shrink-0">
                            <User className="w-5 h-5 stroke-[1.8]" />
                          </div>
                          <span className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                            {opt}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
