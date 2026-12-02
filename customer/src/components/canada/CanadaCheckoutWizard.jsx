'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Users,
  Smile,
  Star,
  FileText,
  Compass,
  Plane,
  CalendarCheck,
  Headphones,
  ShoppingBag,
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
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Search,
  ShieldCheck,
  HelpCircle,
  Building,
  UserCheck,
  Wifi,
  HeartPulse,
  Smartphone,
  MapPin,
  Clock,
  Shield,
  Download,
  QrCode,
  Loader2,
  Copy,
} from 'lucide-react';
import { CanadaFloatingExpert } from './CanadaFloatingExpert';
import PassportUploadVerificationModal from '@/components/common/PassportUploadVerificationModal';
import PhotoFlippingLoader from '@/components/common/PhotoFlippingLoader';
import ModernPaymentStage from '@/components/common/ModernPaymentStage';
const CountryWordSearchGame = dynamic(() => import('@/components/destinations/CountryWordSearchGame'), { ssr: false });
const CountryApprovedPerksView = dynamic(() => import('@/components/destinations/CountryApprovedPerksView'), { ssr: false });
import { documentsApi } from '@/lib/api/documents';
import { applicationsApi } from '@/lib/api/applications';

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
// Helper to format 'YYYY-MM-DD' -> '14 Nov 2026'
// -------------------------------------------------------------
function formatFullDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length < 3) return dateStr;
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]} ${y}`;
}

// -------------------------------------------------------------
// Helper to format 'YYYY-MM-DD' -> '14 Nov'
// -------------------------------------------------------------
function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length < 3) return dateStr;
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]}`;
}

// -------------------------------------------------------------
// Main CanadaCheckoutWizard Component
// -------------------------------------------------------------
export function CanadaCheckoutWizard({
  initialEmployment = 'unemployed',
  initialBankBalance = 'over_8l',
  initialFunding = 'no',
  onBackToReport,
}) {
  // Stepper Stage Navigation:
  // 1. dates (0%)
  // 2. travelers (0%)
  // 3. profile (13%)
  // 4. sponsor (25%)
  // 5. documents (38%)
  // 6. next_steps (50%)
  // 7. essentials (63%)
  // 8. appt (75%)
  // 9. help (88%)
  // 10. pay (100%)
  const [activeStage, setActiveStage] = useState('dates');

  // Intermediate loader state
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [transitionTitle, setTransitionTitle] = useState('Comparing to approved applicants');

  // Initial loader effect
  useEffect(() => {
    const titles = [
      'Knocking on embassy doors',
      'Comparing to approved applicants',
      'Crunching the numbers',
      'Building your report',
      'Preparing your application',
    ];
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index < titles.length) {
        setTransitionTitle(titles[index]);
      } else {
        clearInterval(interval);
        setIsTransitioning(false);
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  // Helper to trigger intermediate loader between stages
  const triggerTransition = (title, nextAction) => {
    setTransitionTitle(title);
    setIsTransitioning(true);
    setTimeout(() => {
      nextAction();
      setIsTransitioning(false);
    }, 1300);
  };

  // -------------------------------------------------------------
  // Step 1: Dates State
  // -------------------------------------------------------------
  const [dateType, setDateType] = useState('fixed'); // 'fixed' | 'flexible'
  const [selectedDates, setSelectedDates] = useState({
    start: '2026-11-14',
    end: '2026-11-28',
  });
  const [hoverDate, setHoverDate] = useState(null);
  const [calendarViewDate, setCalendarViewDate] = useState(new Date(2026, 10, 1)); // Default Nov 2026
  const [selectedMonth, setSelectedMonth] = useState('Nov 2026');

  // Month navigation handlers
  const handlePrevMonth = () => {
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  // Calculate data for Month 1 and Month 2
  const month1Data = useMemo(() => {
    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const monthName = calendarViewDate.toLocaleDateString('en-US', { month: 'long' });
    return { year, month, firstDay, totalDays, monthName };
  }, [calendarViewDate]);

  const month2Data = useMemo(() => {
    const nextDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 1);
    const year = nextDate.getFullYear();
    const month = nextDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const monthName = nextDate.toLocaleDateString('en-US', { month: 'long' });
    return { year, month, firstDay, totalDays, monthName };
  }, [calendarViewDate]);

  // Handle clicking a date on the calendar
  const handleDateClick = (dateStr) => {
    if (!selectedDates.start || (selectedDates.start && selectedDates.end)) {
      // Start a fresh range selection
      setSelectedDates({
        start: dateStr,
        end: null,
      });
    } else if (selectedDates.start && !selectedDates.end) {
      if (dateStr < selectedDates.start) {
        // Clicked date is earlier than start: restart range with earlier date
        setSelectedDates({
          start: dateStr,
          end: null,
        });
      } else if (dateStr === selectedDates.start) {
        // Same day selection (1-day trip)
        setSelectedDates({
          start: selectedDates.start,
          end: dateStr,
        });
      } else {
        // Normal range completed
        setSelectedDates({
          start: selectedDates.start,
          end: dateStr,
        });
      }
    }
  };

  // Calculate dynamic duration in days
  const durationDays = useMemo(() => {
    if (!selectedDates.start) return null;
    if (!selectedDates.end) return 1;
    const [y1, m1, d1] = selectedDates.start.split('-').map(Number);
    const [y2, m2, d2] = selectedDates.end.split('-').map(Number);
    const start = new Date(y1, m1 - 1, d1);
    const end = new Date(y2, m2 - 1, d2);
    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return Math.max(1, diffDays);
  }, [selectedDates]);

  // Calculate dynamic summary text
  const summaryRangeText = useMemo(() => {
    if (!selectedDates.start && !selectedDates.end) {
      return 'Select your travel dates';
    }
    if (selectedDates.start && !selectedDates.end) {
      return `${formatFullDate(selectedDates.start)} → Select return date`;
    }
    return `${formatFullDate(selectedDates.start)} → ${formatFullDate(selectedDates.end)}`;
  }, [selectedDates]);

  // Month cards for Flexible Date
  const flexibleMonths = [
    'Nov 2026',
    'Dec 2026',
    'Jan 2027',
    'Feb 2027',
    'Mar 2027',
    'Apr 2027',
    'May 2027',
    'Jun 2027',
    'Jul 2027',
    'Aug 2027',
    'Sep 2027',
  ];

  // -------------------------------------------------------------
  // Step 2: Travelers State
  // -------------------------------------------------------------
  const [travelersSubStep, setTravelersSubStep] = useState('list'); // 'input' | 'list'
  const [primaryTravelerName, setPrimaryTravelerName] = useState('MAYUR MYATRA');
  const [travelerInput, setTravelerInput] = useState('');
  const [additionalTravelers, setAdditionalTravelers] = useState([]);
  const [isAddingMore, setIsAddingMore] = useState(false);
  const [newTravelerName, setNewTravelerName] = useState('');

  // -------------------------------------------------------------
  // Step 3: Profile State
  // -------------------------------------------------------------
  // Sub-step: 'us_visa' (1739) -> 'unemployed_card' (1742) -> 'updated_card' (1756)
  const [profileSubStep, setProfileSubStep] = useState('us_visa');
  const [hasUsVisa, setHasUsVisa] = useState(null); // 'yes' | 'no'
  const [employmentStatus, setEmploymentStatus] = useState(initialEmployment || 'unemployed');
  const [showProfileEditModal, setShowProfileEditModal] = useState(false);
  const [editModalStep, setEditModalStep] = useState(1);
  const [professionSearch, setProfessionSearch] = useState('');
  const [profileAnswers, setProfileAnswers] = useState({
    profession: 'Freelancer',
    maritalStatus: 'Married',
    hasChildren: 'No',
    isInvited: 'No',
    hasSiblings: 'Yes',
    hasRefusal: 'No',
    hasAppliedAfter2019: 'No',
  });

  // Modal Step Handlers
  const handleAnswerProfession = (prof) => {
    setProfileAnswers((prev) => ({ ...prev, profession: prof }));
    setEmploymentStatus(prof);
    setTimeout(() => {
      setEditModalStep(2);
    }, 220);
  };

  const handleAnswerMaritalStatus = (status) => {
    setProfileAnswers((prev) => ({ ...prev, maritalStatus: status }));
    setTimeout(() => {
      setEditModalStep(3);
    }, 220);
  };

  const handleAnswerChildren = (val) => {
    setProfileAnswers((prev) => ({ ...prev, hasChildren: val }));
    setTimeout(() => {
      setEditModalStep(4);
    }, 220);
  };

  const handleAnswerInvited = (val) => {
    setProfileAnswers((prev) => ({ ...prev, isInvited: val }));
    setTimeout(() => {
      setEditModalStep(5);
    }, 220);
  };

  const handleAnswerSiblings = (val) => {
    setProfileAnswers((prev) => ({ ...prev, hasSiblings: val }));
    setTimeout(() => {
      setEditModalStep(6);
    }, 220);
  };

  const handleAnswerRefusal = (val) => {
    setProfileAnswers((prev) => ({ ...prev, hasRefusal: val }));
    setTimeout(() => {
      setEditModalStep(7);
    }, 220);
  };

  const handleAnswerAppliedAfter2019 = (val) => {
    setProfileAnswers((prev) => ({ ...prev, hasAppliedAfter2019: val }));
    setTimeout(() => {
      setShowProfileEditModal(false);
      setProfileSubStep('updated_card');
    }, 280);
  };

  // -------------------------------------------------------------
  // Step 4: Sponsor State
  // -------------------------------------------------------------
  const [sponsorSelection, setSponsorSelection] = useState('other'); // 'self' | 'other'
  const [sponsorName, setSponsorName] = useState('PRATIK AHIR');
  const [sponsorProfession, setSponsorProfession] = useState('Business Owner');
  const [showSponsorModal, setShowSponsorModal] = useState(false);
  const [sponsorProfSearch, setSponsorProfSearch] = useState('');

  // -------------------------------------------------------------
  // Step 5: Documents State
  // -------------------------------------------------------------
  const [uploadedDocs, setUploadedDocs] = useState({
    photo: false,
    passport: false,
    us_visa: false,
    bank_statement: false,
  });
  const [docFiles, setDocFiles] = useState({
    photo: null,
    passport: null,
    us_visa: null,
    bank_statement: null,
  });
  const [uploadingDocs, setUploadingDocs] = useState({
    photo: false,
    passport: false,
    us_visa: false,
    bank_statement: false,
  });
  const [showAddDocsModal, setShowAddDocsModal] = useState(false);
  const [showPhoneUploadModal, setShowPhoneUploadModal] = useState(false);
  const [showPassportModal, setShowPassportModal] = useState(false);
  const [copiedPhoneLink, setCopiedPhoneLink] = useState(false);

  // Hidden file input refs
  const fileInputPhotoRef = useRef(null);
  const fileInputPassportRef = useRef(null);
  const fileInputUsVisaRef = useRef(null);
  const fileInputBankRef = useRef(null);

  const fileInputMap = {
    photo: fileInputPhotoRef,
    passport: fileInputPassportRef,
    us_visa: fileInputUsVisaRef,
    bank_statement: fileInputBankRef,
  };

  const triggerFileInput = (docKey) => {
    const inputRef = fileInputMap[docKey];
    if (inputRef?.current) {
      inputRef.current.click();
    }
  };

  const handleFileChange = async (docKey, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingDocs((prev) => ({ ...prev, [docKey]: true }));
    try {
      const uploadRes = await documentsApi.uploadDocument(file, docKey);
      setDocFiles((prev) => ({
        ...prev,
        [docKey]: {
          filename: file.name,
          size: (file.size / 1024).toFixed(0) + ' KB',
          file_url: uploadRes.file_url,
          storage_key: uploadRes.key,
        },
      }));
      setUploadedDocs((prev) => ({
        ...prev,
        [docKey]: true,
      }));
    } catch (err) {
      console.error('File upload error:', err);
      const previewUrl = typeof window !== 'undefined' && window.URL ? URL.createObjectURL(file) : null;
      setDocFiles((prev) => ({
        ...prev,
        [docKey]: {
          filename: file.name,
          size: (file.size / 1024).toFixed(0) + ' KB',
          file_url: previewUrl,
        },
      }));
      setUploadedDocs((prev) => ({
        ...prev,
        [docKey]: true,
      }));
    } finally {
      setUploadingDocs((prev) => ({ ...prev, [docKey]: false }));
      if (event.target) event.target.value = '';
    }
  };

  const removeUploadedDoc = (docKey, e) => {
    if (e) e.stopPropagation();
    setUploadedDocs((prev) => ({ ...prev, [docKey]: false }));
    setDocFiles((prev) => ({ ...prev, [docKey]: null }));
    const inputRef = fileInputMap[docKey];
    if (inputRef?.current) {
      inputRef.current.value = '';
    }
  };

  const uploadedCount = Object.values(uploadedDocs).filter(Boolean).length;

  // -------------------------------------------------------------
  // Step 7: Travel Essentials add-ons state
  // -------------------------------------------------------------
  const [essentials, setEssentials] = useState({
    insurance: true,
    esim: true,
    concierge: true,
  });

  // -------------------------------------------------------------
  // Step 8: VFS Biometrics Appointment State
  // -------------------------------------------------------------
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [selectedSlot, setSelectedSlot] = useState('09:30 AM');
  const [selectedApptDate, setSelectedApptDate] = useState('2026-11-05');

  // -------------------------------------------------------------
  // Step 10: Payment State
  // -------------------------------------------------------------
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking'
  const [upiId, setUpiId] = useState('');
  const [isPaid, setIsPaid] = useState(false);
  const handlePaymentSuccessWithFlow = async () => {
    try {
      const draftRes = await applicationsApi.saveDraft({
        visa_product_id: '51df0a42-73bf-47fe-91d3-db9babcb0e9f',
        country_code: 'CA',
        travelers_count: travelerMultiplier,
        travel_dates: dateType === 'flexible' ? { month: selectedMonth } : selectedDates,
        travelers: [
          { full_name: primaryTravelerName },
          ...additionalTravelers.map((t) => ({ full_name: typeof t === 'string' ? t : t.name || t.full_name })),
        ],
        profile: profileData,
        sponsor: { type: sponsorType, ...sponsorDetails },
        vfs_appointment: {
          city: selectedCity,
          date: selectedApptDate,
          time: selectedSlot,
        },
        essentials,
        pricing: {
          total: totalAmount,
          currency: 'INR',
        },
      });
      await applicationsApi.confirmPayment({
        application_id: draftRes?.id || 'CA-APP-' + Date.now(),
        visa_product_id: '51df0a42-73bf-47fe-91d3-db9babcb0e9f',
        amount: totalAmount,
        currency: 'INR',
        payment_method: paymentMethod,
        travelers_count: travelerMultiplier,
      });
    } catch (e) {
      console.log('Canada payment API handled gracefully:', e);
    } finally {
      setIsPaid(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('amaravisa_paid_CA', 'true');
      }
      setActiveStage('puzzle_game');
    }
  };
  const [isPhotoFlipping, setIsPhotoFlipping] = useState(false);
  const triggerPayTransition = () => { setIsPhotoFlipping(true); };

  // Pricing calculations
  const baseVisaFee = 6200; // CAD $100
  const biometricsFee = 5270; // CAD $85
  const serviceFee = liveCaFees.serviceFee;
  const insuranceFee = essentials.insurance ? 1499 : 0;
  const esimFee = essentials.esim ? 1299 : 0;
  const conciergeFee = essentials.concierge ? 999 : 0;
  const travelerMultiplier = 1 + additionalTravelers.length;
  const totalAmount =
    (baseVisaFee + biometricsFee + serviceFee + insuranceFee + esimFee + conciergeFee) *
    travelerMultiplier;

  // -------------------------------------------------------------
  // Nav list configuration (10 steps) matching Canada
  // -------------------------------------------------------------
  const navSteps = [
    { id: 'dates', label: 'Dates', icon: Calendar, percentage: 0 },
    { id: 'travelers', label: 'Travelers', icon: Users, percentage: 0 },
    { id: 'profile', label: 'Profile', icon: Smile, percentage: 13 },
    { id: 'sponsor', label: 'Sponsor', icon: Star, percentage: 25 },
    { id: 'documents', label: 'Documents', icon: FileText, percentage: 38 },
    { id: 'next_steps', label: 'Next Steps', icon: Compass, percentage: 50 },
    { id: 'essentials', label: 'Essentials', icon: Plane, percentage: 63 },
    { id: 'appt', label: 'Appt', icon: CalendarCheck, percentage: 75 },
    { id: 'help', label: 'Help', icon: Headphones, percentage: 88 },
    { id: 'pay', label: 'Pay', icon: ShoppingBag, percentage: 100 },
  ];

  const currentStepConfig = navSteps.find((s) => s.id === activeStage) || navSteps[0];
  const currentPercentage = currentStepConfig.percentage;

  // Handle Back Button
  const handleBack = () => {
    if (activeStage === 'dates') {
      if (onBackToReport) {
        onBackToReport();
      }
    } else if (activeStage === 'travelers') {
      setActiveStage('dates');
    } else if (activeStage === 'profile') {
      if (profileSubStep === 'unemployed_card' || profileSubStep === 'updated_card') {
        setProfileSubStep('us_visa');
      } else {
        setActiveStage('travelers');
      }
    } else if (activeStage === 'sponsor') {
      setActiveStage('profile');
    } else if (activeStage === 'documents') {
      setActiveStage('sponsor');
    } else if (activeStage === 'next_steps') {
      setActiveStage('documents');
    } else if (activeStage === 'essentials') {
      setActiveStage('next_steps');
    } else if (activeStage === 'appt') {
      setActiveStage('essentials');
    } else if (activeStage === 'help') {
      setActiveStage('appt');
    } else if (activeStage === 'pay') {
      setActiveStage('help');
    }
  };

  // -------------------------------------------------------------
  // Render Intermediate Loading Screens
  // -------------------------------------------------------------
  if (isPhotoFlipping) {
    return (
      <PhotoFlippingLoader
        targetDestination="Canada"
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
      {/* LEFT VERTICAL STEPPER SIDEBAR       */}
      {/* ------------------------------------------------------------- */}
      <aside className="w-20 sm:w-24 border-r border-slate-100 bg-white shrink-0 min-h-screen flex flex-col items-center py-6 fixed left-0 top-0 bottom-0 z-30">
        <div className="flex flex-col items-center gap-5 sm:gap-6 mt-14 sm:mt-16 overflow-y-auto max-h-[calc(100vh-80px)] no-scrollbar py-2">
          {navSteps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStage === step.id;
            const isPassed =
              navSteps.findIndex((s) => s.id === step.id) <
              navSteps.findIndex((s) => s.id === activeStage);

            return (
              <div
                key={step.id}
                className="flex flex-col items-center gap-1 transition-all duration-200 cursor-default"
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
                  className={`text-[10px] sm:text-[11px] font-medium leading-none tracking-tight transition-colors ${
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
      <div className="flex-1 ml-20 sm:ml-24 flex flex-col min-h-screen justify-between pb-32">
        {/* TOP BAR: Back button & Percentage Progress */}
        <header className="w-full pt-6 sm:pt-8 px-6 sm:px-12 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {/* Centered Percentage Pill & Progress Bar */}
          <div className="flex flex-col items-center">
            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1">
              {currentPercentage}% COMPLETED
            </span>
            <div className="w-32 sm:w-44 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#585CE5] to-[#84cc16] rounded-full"
                animate={{ width: `${currentPercentage}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>

          <div className="w-12" />
        </header>

        {/* ============================================================= */}
        {/* STEP 1: DATES                  */}
        {/* ============================================================= */}
        {activeStage === 'dates' && (
          <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                What are your estimated travel dates?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 flex items-center gap-1">
                <span>💡 Tentative dates work! You can change these later.</span>
              </p>

              {/* Fixed vs Flexible Toggle */}
              <div className="flex items-center gap-2 mt-6 p-1 bg-slate-100 rounded-full border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setDateType('fixed')}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    dateType === 'fixed'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Fixed Date
                </button>
                <button
                  type="button"
                  onClick={() => setDateType('flexible')}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    dateType === 'flexible'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Flexible Date
                </button>
              </div>

              {/* View A: Fixed Date Calendars (Side-by-side) */}
              {dateType === 'fixed' && (
                <div className="w-full max-w-2xl mt-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {/* Month 1 */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-bold text-slate-800">
                          {month1Data.monthName} {month1Data.year}
                        </span>
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-1 rounded-full hover:bg-slate-100 transition cursor-pointer text-slate-400 hover:text-slate-700"
                          title="Previous month"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs">
                        {/* Empty leading cells */}
                        {Array.from({ length: month1Data.firstDay }).map((_, i) => (
                          <div key={`m1-empty-${i}`} />
                        ))}
                        {Array.from({ length: month1Data.totalDays }).map((_, i) => {
                          const day = i + 1;
                          const mStr = String(month1Data.month + 1).padStart(2, '0');
                          const dStr = String(day).padStart(2, '0');
                          const dateStr = `${month1Data.year}-${mStr}-${dStr}`;

                          const isStart = selectedDates.start === dateStr;
                          const isEnd = selectedDates.end === dateStr;
                          const inRange =
                            selectedDates.start &&
                            selectedDates.end &&
                            dateStr > selectedDates.start &&
                            dateStr < selectedDates.end;

                          const inHoverRange =
                            selectedDates.start &&
                            !selectedDates.end &&
                            hoverDate &&
                            hoverDate > selectedDates.start &&
                            dateStr > selectedDates.start &&
                            dateStr <= hoverDate;

                          return (
                            <button
                              key={`m1-${day}`}
                              type="button"
                              onClick={() => handleDateClick(dateStr)}
                              onMouseEnter={() => setHoverDate(dateStr)}
                              onMouseLeave={() => setHoverDate(null)}
                              className={`h-8 rounded-lg flex items-center justify-center transition cursor-pointer font-medium ${
                                isStart || isEnd
                                  ? 'bg-[#585CE5] text-white font-bold shadow-xs'
                                  : inRange || inHoverRange
                                  ? 'bg-indigo-50 text-[#585CE5] font-semibold'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Month 2 */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-bold text-slate-800">
                          {month2Data.monthName} {month2Data.year}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="p-1 rounded-full hover:bg-slate-100 transition cursor-pointer text-slate-400 hover:text-slate-700"
                          title="Next month"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs">
                        {/* Empty leading cells */}
                        {Array.from({ length: month2Data.firstDay }).map((_, i) => (
                          <div key={`m2-empty-${i}`} />
                        ))}
                        {Array.from({ length: month2Data.totalDays }).map((_, i) => {
                          const day = i + 1;
                          const mStr = String(month2Data.month + 1).padStart(2, '0');
                          const dStr = String(day).padStart(2, '0');
                          const dateStr = `${month2Data.year}-${mStr}-${dStr}`;

                          const isStart = selectedDates.start === dateStr;
                          const isEnd = selectedDates.end === dateStr;
                          const inRange =
                            selectedDates.start &&
                            selectedDates.end &&
                            dateStr > selectedDates.start &&
                            dateStr < selectedDates.end;

                          const inHoverRange =
                            selectedDates.start &&
                            !selectedDates.end &&
                            hoverDate &&
                            hoverDate > selectedDates.start &&
                            dateStr > selectedDates.start &&
                            dateStr <= hoverDate;

                          return (
                            <button
                              key={`m2-${day}`}
                              type="button"
                              onClick={() => handleDateClick(dateStr)}
                              onMouseEnter={() => setHoverDate(dateStr)}
                              onMouseLeave={() => setHoverDate(null)}
                              className={`h-8 rounded-lg flex items-center justify-center transition cursor-pointer font-medium ${
                                isStart || isEnd
                                  ? 'bg-[#585CE5] text-white font-bold shadow-xs'
                                  : inRange || inHoverRange
                                  ? 'bg-indigo-50 text-[#585CE5] font-semibold'
                                  : 'text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Summary capsule */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <span className="font-medium">
                      Estimated duration:{' '}
                      {durationDays ? (
                        <strong className="text-slate-900">
                          {durationDays} day{durationDays > 1 ? 's' : ''}
                        </strong>
                      ) : (
                        <strong className="text-slate-400">Select dates</strong>
                      )}
                    </span>
                    <span className="text-[#585CE5] font-semibold">
                      {summaryRangeText}
                    </span>
                  </div>
                </div>
              )}

              {/* View B: Flexible Date Months Grid */}
              {dateType === 'flexible' && (
                <div className="w-full max-w-2xl mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {flexibleMonths.map((month) => {
                    const isSelected = selectedMonth === month;
                    return (
                      <button
                        key={month}
                        type="button"
                        onClick={() => setSelectedMonth(month)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-20 ${
                          isSelected
                            ? 'border-[#585CE5] bg-indigo-50/60 shadow-sm ring-2 ring-[#585CE5]/20'
                            : 'border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <span className="text-xs font-semibold text-slate-500">
                          {month.split(' ')[1]}
                        </span>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-sm font-bold ${
                              isSelected ? 'text-[#585CE5]' : 'text-slate-800'
                            }`}
                          >
                            {month.split(' ')[0]}
                          </span>
                          {isSelected && (
                            <div className="w-4 h-4 rounded-full bg-[#585CE5] text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDates({ start: null, end: null });
                      setHoverDate(null);
                      setSelectedMonth('Nov 2026');
                    }}
                    className="px-6 py-3 rounded-full text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (dateType === 'fixed' && !selectedDates.start) {
                        alert('Please select your estimated travel dates to continue.');
                        return;
                      }
                      triggerTransition('Configuring traveler requirements', () =>
                        setActiveStage('travelers')
                      );
                    }}
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 2: TRAVELERS              */}
        {/* ============================================================= */}
        {activeStage === 'travelers' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Who's going on this trip to Canada?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                You can add all travelers or continue solo.
              </p>

              {/* Traveler Card: Main Traveler */}
              <div className="w-full max-w-md mt-8 space-y-4">
                <div className="w-full p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#E57373] text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {primaryTravelerName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">
                          Main traveler
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Adult • Canada Visitor Visa
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Travelers */}
                {additionalTravelers.map((traveler, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#81C784] text-white font-bold text-sm flex items-center justify-center shrink-0">
                        {getAvatarInitials(traveler.name)}
                      </div>
                      <div className="text-left">
                        <span className="text-sm font-bold text-slate-900">
                          {traveler.name}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Traveler {idx + 2}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setAdditionalTravelers((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-slate-400 hover:text-rose-500 text-xs font-semibold p-1"
                    >
                      Remove
                    </button>
                  </motion.div>
                ))}

                {/* Add More Traveler Form inline */}
                {isAddingMore && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full p-5 bg-slate-50/80 rounded-2xl border border-dashed border-slate-300 flex flex-col gap-3"
                  >
                    <span className="text-xs font-bold text-slate-700 text-left">
                      Enter Traveler {additionalTravelers.length + 2}'s Full Name:
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. RAHUL MEHTA"
                      value={newTravelerName}
                      onChange={(e) => setNewTravelerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 outline-none focus:border-slate-900"
                    />
                    <div className="flex justify-end gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setIsAddingMore(false)}
                        className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-500 hover:bg-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (newTravelerName.trim()) {
                            setAdditionalTravelers((prev) => [
                              ...prev,
                              { name: newTravelerName.trim() },
                            ]);
                            setNewTravelerName('');
                            setIsAddingMore(false);
                          }
                        }}
                        className="px-5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold"
                      >
                        Add
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Capsule Buttons */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 px-3 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => setIsAddingMore(true)}
                    className="px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add more travelers</span>
                  </button>
                  <span className="text-xs text-slate-400 font-medium">or</span>
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Preparing applicant persona', () =>
                        setActiveStage('profile')
                      )
                    }
                    className="px-7 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>
                      Continue with {1 + additionalTravelers.length} traveler
                      {additionalTravelers.length > 0 ? 's' : ''} →
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 3: PROFILE                     */}
        {/* ============================================================= */}
        {activeStage === 'profile' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Build traveler profiles
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Build profile for correct document requirements.
              </p>

              {/* Sub-step 1: Valid US Visa check */}
              {profileSubStep === 'us_visa' && (
                <div className="w-full max-w-md mt-8 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col items-center">
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="w-9 h-9 rounded-full bg-[#E57373] text-white font-bold text-xs flex items-center justify-center">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {primaryTravelerName}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-6">
                    Do you have a valid US visa?
                  </h3>

                  <div className="w-full grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setHasUsVisa('yes')}
                      className={`py-3.5 rounded-full border text-sm font-semibold transition cursor-pointer ${
                        hasUsVisa === 'yes'
                          ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasUsVisa('no')}
                      className={`py-3.5 rounded-full border text-sm font-semibold transition cursor-pointer ${
                        hasUsVisa === 'no'
                          ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-step 2: Unemployed warning card */}
              {profileSubStep === 'unemployed_card' && (
                <div className="w-full max-w-md mt-8 p-7 bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col items-center">
                  <div className="w-full flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#E57373] text-white font-bold text-xs flex items-center justify-center">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {primaryTravelerName}
                    </span>
                  </div>

                  <div className="my-6 text-center">
                    <span className="text-slate-400 text-sm font-medium mr-1.5">is</span>
                    <span className="text-lg font-bold text-slate-900">
                      {employmentStatus}
                    </span>
                  </div>

                  <div className="w-full flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                      <AlertTriangle className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditModalStep(1);
                        setShowProfileEditModal(true);
                      }}
                      className="px-5 py-2 rounded-full border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-800 transition cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}

              {/* Sub-step 3: Updated profile card with green check */}
              {profileSubStep === 'updated_card' && (
                <div className="w-full max-w-md mt-8 p-7 bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col items-center">
                  <div className="w-full flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#E57373] text-white font-bold text-xs flex items-center justify-center">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {primaryTravelerName}
                    </span>
                  </div>

                  <div className="my-6 text-center space-y-1">
                    <p className="text-sm text-slate-600">
                      is <strong className="text-slate-900">{profileAnswers.maritalStatus.toLowerCase()}</strong>
                    </p>
                    <p className="text-sm text-slate-600">
                      and is <strong className="text-slate-900">{profileAnswers.profession.toLowerCase()}</strong>
                    </p>
                  </div>

                  <div className="w-full flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditModalStep(1);
                        setShowProfileEditModal(true);
                      }}
                      className="px-5 py-2 rounded-full border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-800 transition cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  {profileSubStep === 'us_visa' ? (
                    <button
                      type="button"
                      disabled={!hasUsVisa}
                      onClick={() => setProfileSubStep('unemployed_card')}
                      className={`px-8 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition ${
                        hasUsVisa
                          ? 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer hover:scale-105 active:scale-95'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <span>
                        {hasUsVisa === 'no' ? 'Get US visa →' : 'Continue'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        triggerTransition('Checking sponsorship eligibility', () =>
                          setActiveStage('sponsor')
                        )
                      }
                      className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <span>Save and continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 4: SPONSOR                     */}
        {/* ============================================================= */}
        {activeStage === 'sponsor' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Let us know who's sponsoring this trip
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-lg">
                A sponsor is someone who will fund the majority of this trip. Their financials are key to approval.
              </p>

              {/* Two Option Selection: Self vs Someone else */}
              <div className="w-full max-w-xl mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Option 1: Self */}
                <button
                  type="button"
                  onClick={() => setSponsorSelection('self')}
                  className={`p-5 rounded-3xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between ${
                    sponsorSelection === 'self'
                      ? 'border-[#585CE5] bg-indigo-50/50 shadow-sm ring-1 ring-[#585CE5]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E57373] text-white font-bold text-xs flex items-center justify-center">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {primaryTravelerName}
                    </span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      sponsorSelection === 'self'
                        ? 'border-[#585CE5] bg-[#585CE5] text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {sponsorSelection === 'self' && (
                      <Check className="w-3 h-3 stroke-[3]" />
                    )}
                  </div>
                </button>

                {/* Option 2: Someone else */}
                <div
                  className={`p-5 rounded-3xl border transition-all duration-200 text-left ${
                    sponsorSelection === 'other'
                      ? 'border-amber-400 bg-amber-50/40 shadow-sm ring-2 ring-amber-300/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 cursor-pointer'
                  }`}
                  onClick={() => setSponsorSelection('other')}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#BCAAA4] text-white font-bold text-xs flex items-center justify-center">
                        {getAvatarInitials(sponsorName)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-900">
                            {sponsorName}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold uppercase text-amber-600 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          SPONSOR
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        sponsorSelection === 'other'
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {sponsorSelection === 'other' && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </div>

                  {sponsorSelection === 'other' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-3 pt-2"
                    >
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          Sponsor's Name
                        </label>
                        <input
                          type="text"
                          value={sponsorName}
                          onChange={(e) => setSponsorName(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800 outline-none focus:border-slate-900"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowSponsorModal(true);
                        }}
                        className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Build profile</span>
                        {sponsorProfession && (
                          <span className="text-[10px] text-amber-300 font-normal">
                            ({sponsorProfession})
                          </span>
                        )}
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Generating document checklist', () =>
                        setActiveStage('documents')
                      )
                    }
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Continue with selected sponsor</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 5: DOCUMENTS                   */}
        {/* ============================================================= */}
        {activeStage === 'documents' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                The Essential Documents
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                These are as per the official Canada embassy requirements for visa processing
              </p>

              {/* Traveler Documents Card */}
              <div className="w-full max-w-md mt-8 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E57373] text-white font-bold text-xs flex items-center justify-center">
                      {getAvatarInitials(primaryTravelerName)}
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {primaryTravelerName}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    {uploadedCount}/4 docs uploaded
                  </span>
                </div>

                {/* Hidden File Inputs */}
                <input
                  type="file"
                  ref={fileInputPhotoRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange('photo', e)}
                />
                <input
                  type="file"
                  ref={fileInputPassportRef}
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileChange('passport', e)}
                />
                <input
                  type="file"
                  ref={fileInputUsVisaRef}
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileChange('us_visa', e)}
                />

                {/* Upload Buttons Grid */}
                <div className="w-full grid grid-cols-2 gap-3 mb-3">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => triggerFileInput('photo')}
                      disabled={uploadingDocs.photo}
                      className={`w-full py-3 px-4 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                        uploadedDocs.photo
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      {uploadingDocs.photo ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-500" />
                      ) : (
                        <UploadCloud className="w-3.5 h-3.5" />
                      )}
                      <span className="truncate max-w-[95px]">
                        {uploadingDocs.photo
                          ? 'Uploading...'
                          : docFiles.photo?.filename
                          ? 'Photo ✓'
                          : 'Photo'}
                      </span>
                      {uploadedDocs.photo && !uploadingDocs.photo && (
                        <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                      )}
                    </button>
                    {uploadedDocs.photo && !uploadingDocs.photo && (
                      <button
                        type="button"
                        onClick={(e) => removeUploadedDoc('photo', e)}
                        title="Remove photo"
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-800 hover:bg-rose-600 text-white rounded-full flex items-center justify-center text-[9px] cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => triggerFileInput('passport')}
                      disabled={uploadingDocs.passport}
                      className={`w-full py-3 px-4 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                        uploadedDocs.passport
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      {uploadingDocs.passport ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-500" />
                      ) : (
                        <UploadCloud className="w-3.5 h-3.5" />
                      )}
                      <span className="truncate max-w-[95px]">
                        {uploadingDocs.passport
                          ? 'Uploading...'
                          : docFiles.passport?.filename
                          ? 'Passport ✓'
                          : 'Passport'}
                      </span>
                      {uploadedDocs.passport && !uploadingDocs.passport && (
                        <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                      )}
                    </button>
                    {uploadedDocs.passport && !uploadingDocs.passport && (
                      <button
                        type="button"
                        onClick={(e) => removeUploadedDoc('passport', e)}
                        title="Remove passport"
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-800 hover:bg-rose-600 text-white rounded-full flex items-center justify-center text-[9px] cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => triggerFileInput('us_visa')}
                      disabled={uploadingDocs.us_visa}
                      className={`w-full py-3 px-4 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                        uploadedDocs.us_visa
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      {uploadingDocs.us_visa ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-500" />
                      ) : (
                        <UploadCloud className="w-3.5 h-3.5" />
                      )}
                      <span className="truncate">
                        {uploadingDocs.us_visa
                          ? 'Uploading US Visa...'
                          : docFiles.us_visa?.filename
                          ? `US Visa: ${docFiles.us_visa.filename}`
                          : 'US Visa'}
                      </span>
                      {uploadedDocs.us_visa && !uploadingDocs.us_visa && (
                        <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                      )}
                    </button>
                    {uploadedDocs.us_visa && !uploadingDocs.us_visa && (
                      <button
                        type="button"
                        onClick={(e) => removeUploadedDoc('us_visa', e)}
                        title="Remove US Visa"
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-800 hover:bg-rose-600 text-white rounded-full flex items-center justify-center text-[9px] cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* +1 more docs */}
                  <button
                    type="button"
                    onClick={() => setShowAddDocsModal(true)}
                    className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 text-xs font-bold text-slate-700 transition flex items-center justify-between cursor-pointer"
                  >
                    <span>+1 more docs (Bank Statement)</span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {uploadedDocs.bank_statement ? '1/1 done ✓' : '0/1 done →'}
                    </span>
                  </button>
                </div>

                <div className="my-5 flex items-center gap-3 w-full">
                  <div className="h-px bg-slate-100 flex-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">or</span>
                  <div className="h-px bg-slate-100 flex-1" />
                </div>

                {/* Upload from phone link */}
                <button
                  type="button"
                  onClick={() => setShowPhoneUploadModal(true)}
                  className="text-xs font-bold text-[#585CE5] hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Upload from phone</span>
                </button>
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Creating processing roadmap', () =>
                        setActiveStage('next_steps')
                      )
                    }
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Proceed to Appointment →</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 6: NEXT STEPS (Roadmap & Milestones)                     */}
        {/* ============================================================= */}
        {activeStage === 'next_steps' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Your Canada Visa Journey Roadmap
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                IRCC Processing timeline & amaravisa guaranteed milestones
              </p>

              {/* 4 Interactive Milestones */}
              <div className="w-full max-w-lg mt-8 space-y-4 text-left">
                {[
                  {
                    step: '01',
                    title: 'Dossier Verification & IRCC Submission',
                    time: 'Within 24 Hours',
                    desc: 'amaravisa certified immigration attorneys review your financial ties and file error-free application on IRCC Portal.',
                    badge: 'Guaranteed',
                  },
                  {
                    step: '02',
                    title: 'VFS Global Biometrics Appointment',
                    time: 'Scheduled in 3-5 Days',
                    desc: 'Digital fingerprints and biometric photo taken at your nearest VFS Canada Visa Application Centre.',
                    badge: 'Slot Locked',
                  },
                  {
                    step: '03',
                    title: 'Embassy Processing & Background Verification',
                    time: 'Average 12-18 Working Days',
                    desc: 'High Commission of Canada assesses profile and approves 10-Year Multiple Entry Visitor Visa.',
                    badge: 'Real-time Tracking',
                  },
                  {
                    step: '04',
                    title: 'Passport Stamping & Doorstep Delivery',
                    time: 'Delivery to Doorstep',
                    desc: 'Your passport with Canada sticker visa is securely dispatched via BlueDart courier directly to your home.',
                    badge: '10-Year Validity',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-start gap-4 hover:border-slate-300 transition"
                  >
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-[#585CE5] font-black text-xs flex items-center justify-center shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                      <span className="text-[10px] font-semibold text-slate-400 mt-2 block">
                        ⏱ {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Loading travel essentials', () =>
                        setActiveStage('essentials')
                      )
                    }
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Continue to Travel Essentials →</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 7: ESSENTIALS (Add-ons)                                  */}
        {/* ============================================================= */}
        {activeStage === 'essentials' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Add Travel Essentials for Canada
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Protect your trip with embassy-compliant insurance & high-speed connectivity
              </p>

              {/* 3 Add-on Cards */}
              <div className="w-full max-w-xl mt-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 space-y-3.5 text-left">
                <b>
                  Get ready for the absolute thrill of your life ! Coming
                  Soon....
                </b>
                {/* 1. Travel Insurance */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({
                      ...prev,
                      insurance: !prev.insurance,
                    }))
                  }
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start gap-4 ${
                    essentials.insurance
                      ? 'border-[#585CE5] bg-indigo-50/40 shadow-sm ring-1 ring-[#585CE5]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-2xl bg-indigo-100/80 text-[#585CE5] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">
                        Canada Travel Medical Insurance ($100,000 CAD cover)
                      </h4>
                      <span className="text-sm font-bold text-slate-900">
                        ₹1,499
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      100% compliant with Canadian border requirements. Covers emergency medical, hospitalization, and trip cancellation.
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                      essentials.insurance
                        ? 'border-[#585CE5] bg-[#585CE5] text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {essentials.insurance && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div> */}

                {/* 2. eSIM */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({ ...prev, esim: !prev.esim }))
                  }
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start gap-4 ${
                    essentials.esim
                      ? 'border-[#585CE5] bg-indigo-50/40 shadow-sm ring-1 ring-[#585CE5]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-2xl bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">
                        Canada High-Speed 5G eSIM (10 GB / 30 Days)
                      </h4>
                      <span className="text-sm font-bold text-slate-900">
                        ₹1,299
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Instant QR activation upon landing in Toronto/Vancouver. Unlimited local calls and seamless Rogers/Bell network.
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                      essentials.esim
                        ? 'border-[#585CE5] bg-[#585CE5] text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {essentials.esim && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div> */}

                {/* 3. Priority Concierge */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({
                      ...prev,
                      concierge: !prev.concierge,
                    }))
                  }
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start gap-4 ${
                    essentials.concierge
                      ? 'border-[#585CE5] bg-indigo-50/40 shadow-sm ring-1 ring-[#585CE5]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">
                        amaravisa Priority Fast-Track & Mock Prep
                      </h4>
                      <span className="text-sm font-bold text-slate-900">
                        ₹999
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Direct WhatsApp access to Senior IRCC Consultant and 1-on-1 mock interview preparation for peace of mind.
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                      essentials.concierge
                        ? 'border-[#585CE5] bg-[#585CE5] text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {essentials.concierge && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div> */}
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Checking appointment center availability', () =>
                        setActiveStage('appt')
                      )
                    }
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Continue to Appointment Booking →</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 8: APPT (VFS Biometrics Booking)                          */}
        {/* ============================================================= */}
        {activeStage === 'appt' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                Book Your VFS Canada Biometrics Appointment
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Select your preferred city and time slot for biometrics collection
              </p>

              {/* City Selection Pills */}
              <div className="w-full max-w-xl mt-8">
                <span className="text-xs font-bold text-slate-700 block text-left mb-3">
                  Select VFS Canada Visa Application Centre (VAC):
                </span>
                <div className="flex flex-wrap gap-2 justify-start">
                  {[
                    'Mumbai',
                    'New Delhi',
                    'Ahmedabad',
                    'Bengaluru',
                    'Chennai',
                    'Hyderabad',
                    'Kolkata',
                    'Pune',
                    'Chandigarh',
                    'Jalandhar',
                  ].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                        selectedCity === city
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slot & Location Card */}
              <div className="w-full max-w-xl mt-6 p-6 bg-white rounded-3xl border border-slate-200/90 shadow-sm text-left space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      VFS Global Canada VAC — {selectedCity}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Authorized Visa Application Centre for IRCC Canada
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-700 block mb-2">
                    Available Biometrics Time Slots:
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {['09:30 AM', '11:45 AM', '02:30 PM'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                          selectedSlot === slot
                            ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        <span>{slot}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Configuring expert support package', () =>
                        setActiveStage('help')
                      )
                    }
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Continue to Support Details →</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 9: HELP (Dedicated Support & Guarantees)                 */}
        {/* ============================================================= */}
        {activeStage === 'help' && (
          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center"
            >
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-slate-900 tracking-tight leading-snug">
                amaravisa Dedicated Support & Protection
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-md">
                You are backed by amaravisa's 99.2% approval track record & 24/7 dedicated visa concierge
              </p>

              {/* Guarantees Grid */}
              <div className="w-full max-w-xl mt-8 space-y-3.5 text-left">
                <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      24/7 Priority WhatsApp Hotline
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Instant direct access to your designated IRCC specialist for urgent inquiries, documents addition, and travel changes.
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      100% Service Fee Refund Guarantee
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      If your Canada visa is not approved following our recommended legal dossier, amaravisa refunds our service fee 100%.
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Pre-Submission Embassy Legal Check
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Two senior attorneys independently vet every financial document, travel itinerary, and ties proof before final lodgement.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Actions Floating Capsule */}
              <div className="fixed bottom-8 left-20 sm:left-24 right-0 flex justify-center pointer-events-none z-20">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full border border-slate-200/90 shadow-xl pointer-events-auto">
                  <button
                    type="button"
                    onClick={() =>
                      triggerTransition('Initializing secure checkout', () =>
                        setActiveStage('pay')
                      )
                    }
                    className="px-9 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Proceed to Payment →</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </main>
        )}

        {/* ============================================================= */}
        {/* STEP 10: PAY (Review & Complete Checkout)                     */}
        {/* ============================================================= */}
        {activeStage === 'pay' && !isPaid && (
          <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <ModernPaymentStage
                destinationName="Canada"
                visaTypeName={liveCaFees.visaType || 'Canada Visitor Visa (V-1)'}
                lengthOfStay="180 days"
                initialDates={{
                  start: selectedDates.start ? formatFullDate(selectedDates.start) : '21 Nov, 2026',
                  end: selectedDates.end ? formatFullDate(selectedDates.end) : '21 Feb, 2027',
                }}
                initialTravelersCount={travelerMultiplier}
                travelerNames={[primaryTravelerName, ...additionalTravelers.map((t) => t.name)]}
                baseVisaFee={liveCaFees.govtFee}
                brandFee={liveCaFees.serviceFee}
                gstFee={225}
                initialInsurancePrice={504}
                hasEssentialsFromStage={essentials.insurance}
                onPaymentSuccess={handlePaymentSuccessWithFlow}
              />
            </motion.div>
          </main>
        )}

        {activeStage === 'pay' && isPaid && (
          <main className="w-full max-w-xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 20 }}
              className="w-full bg-white p-8 rounded-3xl border border-slate-200/90 shadow-2xl flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/20">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
                Application Successfully Submitted!
              </h2>

              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-sm">
                Your payment of ₹{totalAmount.toLocaleString()} is confirmed. Your Canada Visitor Visa dossier is now in attorney preparation.
              </p>

              <div className="w-full my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Application Ref ID</span>
                  <strong className="text-[#585CE5] font-mono">AV-CA-2026-98421</strong>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Primary Applicant</span>
                  <strong className="text-slate-800">{primaryTravelerName}</strong>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Biometrics VAC</span>
                  <strong className="text-slate-800">{selectedCity} ({selectedSlot})</strong>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Expected Visa Decision</span>
                  <strong className="text-emerald-600 font-bold">Guaranteed by 24th Jan 2027</strong>
                </div>
              </div>

              <div className="w-full flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => alert('Receipt downloaded!')}
                  className="flex-1 py-3 px-4 rounded-full border border-slate-300 hover:border-slate-900 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => (window.location.href = '/canada')}
                  className="flex-1 py-3 px-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-md cursor-pointer"
                >
                  <span>Return to Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </main>
        )}
      </div>

      {/* ============================================================= */}
      {/* POST PAYMENT PUZZLE GAME                                     */}
      {/* ============================================================= */}
      {activeStage === 'puzzle_game' && isPaid && (
        <CountryWordSearchGame
          countryCode="CA"
          countryName="Canada"
          onExit={() => setActiveStage('perks_rules')}
          onAllCompleted={() => setActiveStage('perks_rules')}
        />
      )}

      {/* ============================================================= */}
      {/* POST PUZZLE RULES & PERKS VIEW                               */}
      {/* ============================================================= */}
      {activeStage === 'perks_rules' && isPaid && (
        <CountryApprovedPerksView
          countryCode="CA"
          countryName="Canada"
          onBackToDashboard={() => (window.location.href = '/canada')}
        />
      )}

      {/* ------------------------------------------------------------- */}
      {/* FLOATING amaravisa EXPERT (Bottom Right)                      */}
      {/* ------------------------------------------------------------- */}
      <PassportUploadVerificationModal
        isOpen={showPassportModal}
        onClose={() => setShowPassportModal(false)}
        travelerName={primaryTravelerName || 'BHARGAV DINESHBHAI'}
        destinationName="Canada"
        onComplete={handlePassportVerified}
      />
      <CanadaFloatingExpert />

      {/* ============================================================= */}
      {/* PROFILE EDIT MODAL                  */}
      {/* ============================================================= */}
      <AnimatePresence>
        {showProfileEditModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              {/* Modal Top Header */}
              <div className="px-6 pt-5 pb-3 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-100 font-bold text-xs text-slate-700 flex items-center justify-center">
                    {getAvatarInitials(primaryTravelerName)[0]}
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-semibold block leading-tight">
                      Updating for
                    </span>
                    <span className="text-xs font-bold text-slate-800 leading-tight">
                      {primaryTravelerName}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProfileEditModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 flex flex-col items-center text-center">
                <div className="px-3.5 py-1 rounded-full bg-indigo-50 text-[#585CE5] text-xs font-semibold mb-3 flex items-center gap-1.5">
                  <Smile className="w-3.5 h-3.5" />
                  <span>Build profile</span>
                </div>

                {/* Q1: Profession */}
                {editModalStep === 1 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      What is {primaryTravelerName}'s profession
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full relative mb-3">
                      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={professionSearch}
                        onChange={(e) => setProfessionSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs outline-none focus:border-slate-900"
                      />
                    </div>

                    <div className="w-full max-h-60 overflow-y-auto space-y-2 pr-1 no-scrollbar">
                      {[
                        'Salaried Employee',
                        'Part-Time Employee',
                        'Govt. / PSU Employee',
                        'Defence Personnel',
                        'On Sabbatical',
                        'Intern / Trainee',
                        'Freelancer',
                        'Business Owner',
                        'Self-Employed Professional',
                        'Sole Proprietor',
                        'Independent Consultant',
                        'Retired',
                        'Student',
                      ]
                        .filter((p) =>
                          p.toLowerCase().includes(professionSearch.toLowerCase())
                        )
                        .map((prof) => {
                          const isSel = profileAnswers.profession === prof;
                          return (
                            <button
                              key={prof}
                              type="button"
                              onClick={() => handleAnswerProfession(prof)}
                              className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                                isSel
                                  ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                  : 'border-slate-200 hover:border-slate-300 text-slate-800'
                              }`}
                            >
                              <span>{prof}</span>
                              {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* Q2: Marital Status */}
                {editModalStep === 2 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      What is {primaryTravelerName}'s marital status?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Single', 'Married', 'Divorced', 'Widowed'].map((status) => {
                        const isSel = profileAnswers.maritalStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => handleAnswerMaritalStatus(status)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{status}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q3: Children */}
                {editModalStep === 3 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Do you have children?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Yes', 'No'].map((val) => {
                        const isSel = profileAnswers.hasChildren === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswerChildren(val)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{val}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q4: Being Invited */}
                {editModalStep === 4 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Are you being invited?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Yes', 'No'].map((val) => {
                        const isSel = profileAnswers.isInvited === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswerInvited(val)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{val}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q5: Siblings */}
                {editModalStep === 5 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Do you have sibling(s)?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Yes', 'No'].map((val) => {
                        const isSel = profileAnswers.hasSiblings === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswerSiblings(val)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{val}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q6: Canada Refusal */}
                {editModalStep === 6 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Have you ever been refused a visa for Canada?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Yes', 'No'].map((val) => {
                        const isSel = profileAnswers.hasRefusal === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswerRefusal(val)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{val}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q7: Applied after 2019 */}
                {editModalStep === 7 && (
                  <div className="w-full flex flex-col items-center">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Have you applied for a Canada visa after 2019?
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 mb-4">
                      Documents required vary basis persona
                    </p>

                    <div className="w-full space-y-2.5">
                      {['Yes', 'No'].map((val) => {
                        const isSel = profileAnswers.hasAppliedAfter2019 === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleAnswerAppliedAfter2019(val)}
                            className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                              isSel
                                ? 'border-[#585CE5] bg-indigo-50/50 text-[#585CE5]'
                                : 'border-slate-200 hover:border-slate-300 text-slate-800'
                            }`}
                          >
                            <span>{val}</span>
                            {isSel && <Check className="w-3.5 h-3.5 text-[#585CE5]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================= */}
      {/* SPONSOR PROFILE MODAL                 */}
      {/* ============================================================= */}
      <AnimatePresence>
        {showSponsorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="px-6 pt-5 pb-3 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-100 font-bold text-xs text-slate-700 flex items-center justify-center">
                    {getAvatarInitials(sponsorName)[0]}
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-semibold block leading-tight">
                      Updating for
                    </span>
                    <span className="text-xs font-bold text-slate-800 leading-tight">
                      {sponsorName}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSponsorModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col items-center text-center">
                <div className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold mb-3 flex items-center gap-1.5">
                  <Smile className="w-3.5 h-3.5" />
                  <span>Build profile</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  What is {sponsorName}'s profession
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 mb-4">
                  Documents required vary basis persona
                </p>

                <div className="w-full relative mb-3">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={sponsorProfSearch}
                    onChange={(e) => setSponsorProfSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs outline-none focus:border-slate-900"
                  />
                </div>

                <div className="w-full max-h-60 overflow-y-auto space-y-2 pr-1 no-scrollbar">
                  {[
                    'Salaried Employee',
                    'Part-Time Employee',
                    'Govt. / PSU Employee',
                    'Defence Personnel',
                    'On Sabbatical',
                    'Intern / Trainee',
                    'Freelancer',
                    'Business Owner',
                    'Self-Employed Professional',
                    'Sole Proprietor',
                    'Independent Consultant',
                  ]
                    .filter((p) =>
                      p.toLowerCase().includes(sponsorProfSearch.toLowerCase())
                    )
                    .map((prof) => {
                      const isSel = sponsorProfession === prof;
                      return (
                        <button
                          key={prof}
                          type="button"
                          onClick={() => {
                            setSponsorProfession(prof);
                            setTimeout(() => {
                              setShowSponsorModal(false);
                            }, 200);
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                            isSel
                              ? 'border-amber-400 bg-amber-50/50 text-amber-700'
                              : 'border-slate-200 hover:border-slate-300 text-slate-800'
                          }`}
                        >
                          <span>{prof}</span>
                          {isSel && <Check className="w-3.5 h-3.5 text-amber-600" />}
                        </button>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================= */}
      {/* ADDITIONAL DOCUMENTS MODAL                  */}
      {/* ============================================================= */}
      <AnimatePresence>
        {showAddDocsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="px-6 pt-5 pb-3 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-100 font-bold text-xs text-slate-700 flex items-center justify-center">
                    {getAvatarInitials(primaryTravelerName)[0]}
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-semibold block leading-tight">
                      ADDITIONAL DOCS FOR
                    </span>
                    <span className="text-xs font-bold text-slate-800 leading-tight">
                      {primaryTravelerName}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">
                    {uploadedDocs.bank_statement ? '1/1 done' : '0/1 done'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAddDocsModal(false)}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <input
                  type="file"
                  ref={fileInputBankRef}
                  accept="application/pdf,image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange('bank_statement', e)}
                />
                <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        Bank Statement for 180 days
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {docFiles.bank_statement?.filename
                          ? `Uploaded: ${docFiles.bank_statement.filename} (${docFiles.bank_statement.size})`
                          : 'Bank statement with seal/signature'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerFileInput('bank_statement')}
                    disabled={uploadingDocs.bank_statement}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      uploadedDocs.bank_statement
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {uploadingDocs.bank_statement ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <UploadCloud className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {uploadingDocs.bank_statement
                        ? 'Uploading...'
                        : uploadedDocs.bank_statement
                        ? 'Uploaded ✓'
                        : 'Upload'}
                    </span>
                  </button>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddDocsModal(false)}
                    className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Modal: Upload From Phone via QR Code */}
        {showPhoneUploadModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#585CE5]" />
                  Upload from Phone
                </span>
                <button
                  type="button"
                  onClick={() => setShowPhoneUploadModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-5 flex flex-col items-center">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 inline-block shadow-inner">
                  {/* Real scan QR image generated dynamically with current page link */}
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=http%3A%2F%2Flocalhost%3A3000%2Fcanada%2Fapply%23documents"
                    alt="Upload QR Code"
                    className="w-40 h-40 rounded-xl"
                  />
                </div>

                <h4 className="text-sm font-bold text-slate-900 mt-4">Scan with your smartphone</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-[240px]">
                  Point your camera at this QR code to upload photos and documents directly from your phone.
                </p>

                <div className="mt-5 w-full flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        navigator.clipboard.writeText(window.location.href);
                        setCopiedPhoneLink(true);
                        setTimeout(() => setCopiedPhoneLink(false), 2000);
                      }
                    }}
                    className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedPhoneLink ? 'Link Copied! ✓' : 'Copy Mobile Upload Link'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPhoneUploadModal(false)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
