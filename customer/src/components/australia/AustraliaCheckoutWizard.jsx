"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck,
  Calendar,
  Users,
  Smile,
  Award,
  FileText,
  Compass,
  Shield,
  Headphones,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  X,
  Lock,
  UploadCloud,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  MapPin,
  Info,
  Smartphone,
  ShieldCheck,
  Sparkles,
  Wifi,
  HeartPulse,
  PhoneCall,
  MessageSquare,
  Video,
  CreditCard,
  Loader2,
  User,
  Briefcase,
} from "lucide-react";
import FloatingExpertWidget from "./FloatingExpertWidget";
import PassportUploadVerificationModal from "@/components/common/PassportUploadVerificationModal";
import PhotoFlippingLoader from "@/components/common/PhotoFlippingLoader";
import ModernPaymentStage from "@/components/common/ModernPaymentStage";
const CountryWordSearchGame = dynamic(() => import("@/components/destinations/CountryWordSearchGame"), { ssr: false });
const CountryApprovedPerksView = dynamic(() => import("@/components/destinations/CountryApprovedPerksView"), { ssr: false });
import { documentsApi } from "@/lib/api/documents";
import { leadsApi } from "@/lib/api/leads";
import { applicationsApi } from "@/lib/api/applications";

// -------------------------------------------------------------
// Intermediate "Knocking on embassy doors" Scanning Loader
// -------------------------------------------------------------
function StageTransitionLoader({ title = "Knocking on embassy doors" }) {
  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col items-center justify-center px-4 select-none">
      <div className="flex flex-col items-center space-y-7">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight text-center"
        >
          {title}
        </motion.h1>

        {/* Dotted scanning line */}
        <div className="relative w-64 sm:w-80 h-3 flex items-center justify-between overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full bg-slate-300/80 shrink-0"
            />
          ))}

          {/* Glowing lime/green traveling scanner */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-14 h-2.5 rounded-full bg-gradient-to-r from-transparent via-[#84cc16] to-transparent shadow-[0_0_14px_#84cc16] opacity-90 pointer-events-none"
            animate={{ x: [-50, 340] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Avatar Initials Helper (e.g. "MAX" -> "MA")
// -------------------------------------------------------------
function getAvatarInitials(name) {
  if (!name || !name.trim()) return "MA";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}

// -------------------------------------------------------------
// Helper: Build Month Grid (Monday-first)
// -------------------------------------------------------------
function buildMonthGrid(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, monthIndex, d));
  }
  return cells;
}

function formatShortDate(date) {
  if (!date) return "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const yr = String(date.getFullYear()).slice(-2);
  return `${date.getDate()} ${months[date.getMonth()]}, '${yr}`;
}

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// -------------------------------------------------------------
// Constants
// -------------------------------------------------------------
const APPOINTMENT_CITIES = [
  "AHMEDABAD",
  "MUMBAI",
  "NEW DELHI",
  "BENGALURU",
  "CHENNAI",
  "HYDERABAD",
  "KOLKATA",
  "PUNE",
  "CHANDIGARH",
  "KOCHI",
];

const PROFESSIONS = [
  "Salaried Employee",
  "Part-Time Employee",
  "Govt. / PSU Employee",
  "Defence Personnel",
  "On Sabbatical",
  "Self Employed / Business Owner",
  "Freelancer / Consultant",
  "Student",
  "Homemaker",
  "Retired",
  "Unemployed",
];

const MARITAL_STATUSES = ["Single", "Married", "Divorced", "Widowed"];

const TRIP_PURPOSES = [
  "Tourism / Leisure",
  "Visiting Family / Friends",
  "Business Meeting",
  "Others (events, conferences, etc.)",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// -------------------------------------------------------------
// Main AustraliaCheckoutWizard Component
// -------------------------------------------------------------
export function AustraliaCheckoutWizard() {
  const router = useRouter();

  // Left sidebar steps
  const navSteps = [
    { id: "appt", label: "Appt", icon: CalendarCheck, percentage: 0 },
    { id: "dates", label: "Dates", icon: Calendar, percentage: 0 },
    { id: "travelers", label: "Travelers", icon: Users, percentage: 0 },
    { id: "profile", label: "Profile", icon: Smile, percentage: 14 },
    { id: "sponsor", label: "Sponsor", icon: Award, percentage: 29 },
    { id: "documents", label: "Documents", icon: FileText, percentage: 43 },
    { id: "next_steps", label: "Next Steps", icon: Compass, percentage: 58 },
    { id: "essentials", label: "Essentials", icon: Shield, percentage: 75 },
    { id: "help", label: "Help", icon: Headphones, percentage: 88 },
    { id: "pay", label: "Pay", icon: ShoppingBag, percentage: 100 },
  ];

  const [activeStage, setActiveStage] = useState("appt");
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [transitionTitle, setTransitionTitle] = useState(
    "Knocking on embassy doors",
  );
  const [buttonLoading, setButtonLoading] = useState(false);

  // 1. Appt State
  const [apptCity, setApptCity] = useState("AHMEDABAD");
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [apptMonthOffset, setApptMonthOffset] = useState(0); // 0 = Nov/Dec 2026
  const [apptRangeStart, setApptRangeStart] = useState(null);
  const [apptRangeEnd, setApptRangeEnd] = useState(null);

  // 2. Dates State
  const [datesMonthOffset, setDatesMonthOffset] = useState(0); // 0 = Jan/Feb 2027
  const [travelStart, setTravelStart] = useState(null);
  const [travelEnd, setTravelEnd] = useState(null);

  // 3. Travelers State
  const [travelersSubStep, setTravelersSubStep] = useState("input"); // 'input' | 'list'
  const [travelerInput, setTravelerInput] = useState("");
  const [travelers, setTravelers] = useState([]);
  const [isAddingMore, setIsAddingMore] = useState(false);
  const [newTravelerName, setNewTravelerName] = useState("");

  // 4. Profile State (per traveler)
  const [editingTravelerIdx, setEditingTravelerIdx] = useState(0);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileStep, setProfileStep] = useState(1); // 1: profession, 2: marital, 3: refusal, 4: purpose, 5: knowAnyone
  const [professionSearch, setProfessionSearch] = useState("");

  // 5. Sponsor State
  const [sponsorType, setSponsorType] = useState(null); // 'self' | 'other' | null
  const [selectedSponsorIdx, setSelectedSponsorIdx] = useState(0);
  const [otherSponsorName, setOtherSponsorName] = useState("");
  const [otherSponsorRelation, setOtherSponsorRelation] = useState("Parent");

  // 6. Documents State
  const [uploadedDocs, setUploadedDocs] = useState({});
  const [docFiles, setDocFiles] = useState({});
  const [uploadingDocs, setUploadingDocs] = useState({});
  const [showPhoneUploadModal, setShowPhoneUploadModal] = useState(false);
  const [showPassportModal, setShowPassportModal] = useState(false);
  const fileInputRefs = useRef({});

  // 8. Essentials State
  const [essentials, setEssentials] = useState({
    insurance: true,
    esim: true,
    priority: true,
  });

  // 9. Help State
  const [helpRequestSent, setHelpRequestSent] = useState(null);

  // 10. Pay State
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [isPaying, setIsPaying] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const handlePaymentSuccessWithFlow = async () => {
    try {
      const draftRes = await applicationsApi.saveDraft({
        visa_product_id: "704af139-bd53-40ac-92e6-2c6d19463b04",
        country_code: "AU",
        travelers_count: travelerCount,
        travelers,
        essentials,
        pricing: {
          total: totalAmount,
          currency: "INR",
        },
      });
      await applicationsApi.confirmPayment({
        application_id: draftRes?.id || applicationRefId || "AU-APP-" + Date.now(),
        visa_product_id: "704af139-bd53-40ac-92e6-2c6d19463b04",
        amount: totalAmount,
        currency: "INR",
        payment_method: paymentMethod || "upi",
        travelers_count: travelerCount,
      });
    } catch (e) {
      console.log("Australia payment API handled gracefully:", e);
    } finally {
      setIsPaid(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("amaravisa_paid_AU", "true");
      }
      setActiveStage("puzzle_game");
    }
  };
  const [isPhotoFlipping, setIsPhotoFlipping] = useState(false);
  const triggerPayTransition = () => { setIsPhotoFlipping(true); };
  const [applicationRefId] = useState(
    `AMV-AU-${Math.floor(100000 + Math.random() * 900000)}`,
  );

  // Initial "Knocking on embassy doors" loader on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Load any saved eligibility answers from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("amaravisa_active_app_AU");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.eligibility?.employment) {
          // Pre-populate if available
        }
      }
    } catch (e) {}
  }, []);

  const triggerTransition = (title, nextAction, duration = 1200) => {
    setTransitionTitle(title);
    setIsTransitioning(true);
    setTimeout(() => {
      nextAction();
      setIsTransitioning(false);
    }, duration);
  };

  const currentStepConfig =
    navSteps.find((s) => s.id === activeStage) || navSteps[0];
  const currentPercentage = currentStepConfig.percentage;

  // Back button handler
  const handleBack = () => {
    const idx = navSteps.findIndex((s) => s.id === activeStage);
    if (activeStage === "travelers" && travelersSubStep === "list") {
      setTravelersSubStep("input");
      return;
    }
    if (idx > 0) {
      setActiveStage(navSteps[idx - 1].id);
    } else {
      router.push("/australia");
    }
  };

  // Calendar Selection Helper for Appt
  const handleApptDateClick = (date) => {
    // Only allow Nov 27, Nov 30, or Dec 2026 weekdays as available slots
    const isAvail = isApptDateAvailable(date);
    if (!isAvail) return;

    if (!apptRangeStart || (apptRangeStart && apptRangeEnd)) {
      setApptRangeStart(date);
      setApptRangeEnd(null);
    } else if (date < apptRangeStart) {
      setApptRangeStart(date);
      setApptRangeEnd(null);
    } else if (isSameDay(date, apptRangeStart)) {
      setApptRangeEnd(date);
    } else {
      setApptRangeEnd(date);
    }
  };

  const isApptDateAvailable = (date) => {
    if (!date) return false;
    const yr = date.getFullYear();
    const mo = date.getMonth(); // 10 = Nov, 11 = Dec
    const d = date.getDate();
    const dow = date.getDay(); // 0=Sun, 6=Sat

    if (yr === 2026 && mo === 10) {
      return d === 27 || d === 30;
    }
    if (yr === 2026 && mo === 11) {
      // Weekdays Dec 1-24 and 28-31
      if (dow === 0 || dow === 6) return false;
      if (d === 25) return false;
      return true;
    }
    if (yr >= 2027) {
      return dow !== 0 && dow !== 6;
    }
    return false;
  };

  // Calendar Selection Helper for Travel Dates
  const handleTravelDateClick = (date) => {
    if (isPastTravelDate(date)) return;
    if (!travelStart || (travelStart && travelEnd)) {
      setTravelStart(date);
      setTravelEnd(null);
    } else if (date < travelStart) {
      setTravelStart(date);
      setTravelEnd(null);
    } else {
      setTravelEnd(date);
    }
  };

  const isPastTravelDate = (date) => {
    if (!date) return true;
    // Match (2028): Jan 1-9 disabled, Jan 10 onwards enabled
    if (
      date.getFullYear() === 2027 &&
      date.getMonth() === 0 &&
      date.getDate() < 10
    ) {
      return true;
    }
    if (date.getFullYear() < 2027) return true;
    return false;
  };

  // Traveler Submit
  const handleConfirmFirstTraveler = (e) => {
    e?.preventDefault();
    const cleanName = travelerInput.trim().toUpperCase();
    if (!cleanName) return;

    const firstTraveler = {
      id: "t_1",
      name: cleanName,
      isMain: true,
      profession: "Salaried Employee",
      maritalStatus: "Married",
      refusedAustralia: "No",
      purpose: "Tourism / Leisure",
      knowAnyone: "No",
      profileCompleted: false,
    };

    setTravelers([firstTraveler]);
    setTravelersSubStep("list");
  };

  const handleAddAnotherTraveler = (e) => {
    e?.preventDefault();
    const clean = newTravelerName.trim().toUpperCase();
    if (!clean) return;
    setTravelers((prev) => [
      ...prev,
      {
        id: `t_${Date.now()}`,
        name: clean,
        isMain: false,
        profession: "Salaried Employee",
        maritalStatus: "Single",
        refusedAustralia: "No",
        purpose: "Tourism / Leisure",
        knowAnyone: "No",
        profileCompleted: false,
      },
    ]);
    setNewTravelerName("");
    setIsAddingMore(false);
  };

  // Profile Modal Handlers
  const openProfileForTraveler = (idx) => {
    setEditingTravelerIdx(idx);
    setProfileStep(1);
    setProfessionSearch("");
    setShowProfileModal(true);
  };

  const updateCurrentTravelerField = (field, value, nextStep) => {
    setTravelers((prev) =>
      prev.map((t, i) =>
        i === editingTravelerIdx ? { ...t, [field]: value } : t,
      ),
    );
    setTimeout(() => {
      if (nextStep) {
        setProfileStep(nextStep);
      } else {
        setTravelers((prev) =>
          prev.map((t, i) =>
            i === editingTravelerIdx ? { ...t, profileCompleted: true } : t,
          ),
        );
        setShowProfileModal(false);
      }
    }, 180);
  };

  // Document Upload Handler
  const handleDocUploadTrigger = (docKey) => {
    if (docKey === "passport") {
      setShowPassportModal(true);
      return;
    }
    if (fileInputRefs.current[docKey]) {
      fileInputRefs.current[docKey].click();
    }
  };

  const handlePassportVerified = (passportData) => {
    setUploadedDocs((prev) => ({ ...prev, passport: true }));
    setDocFiles((prev) => ({
      ...prev,
      passport: {
        filename: passportData.filename || "passport_front.jpg",
        size: passportData.size || "1.4 MB",
        file_url: passportData.previewUrl || null,
      },
    }));
    if (passportData.firstName) {
      setMainTraveler((prev) => ({
        ...prev,
        name: `${passportData.firstName} ${passportData.lastName || ""}`.trim(),
        passportNumber: passportData.passportNumber,
      }));
    }
  };

  const handleDocFileChange = async (docKey, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingDocs((prev) => ({ ...prev, [docKey]: true }));
    try {
      const res = await documentsApi.uploadDocument(file, docKey);
      setDocFiles((prev) => ({
        ...prev,
        [docKey]: {
          filename: file.name,
          size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
          file_url: res?.file_url || "",
        },
      }));
      setUploadedDocs((prev) => ({ ...prev, [docKey]: true }));
    } catch (err) {
      // Fallback for offline/demo mode
      setDocFiles((prev) => ({
        ...prev,
        [docKey]: {
          filename: file.name,
          size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        },
      }));
      setUploadedDocs((prev) => ({ ...prev, [docKey]: true }));
    } finally {
      setUploadingDocs((prev) => ({ ...prev, [docKey]: false }));
      if (event.target) event.target.value = "";
    }
  };

  // Helper: Request expert help callback
  const handleHelpRequest = async (channel) => {
    setHelpRequestSent(channel);
    try {
      await leadsApi.requestInstantCallback({
        fullName: travelers[0]?.name || "Australia Applicant",
        phoneNumber: "+919999999999",
        countryCode: "AUS",
        countryName: "Australia",
        currentStep: `help_${channel}`,
      });
    } catch (e) {}
    setTimeout(() => setHelpRequestSent(null), 3500);
  };

  // Calculate Fee Breakdown
  const travelerCount = Math.max(1, travelers.length);
  const [liveAuFees, setLiveAuFees] = useState({ govtFee: 11200, serviceFee: 2499 });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { visaProductsApi } = await import('@/lib/api/visaProducts');
        const products = await visaProductsApi.getProductsByCountry('AU');
        console.log('[Australia Fees] Backend response:', products);
        const first = products?.[0];
        if (mounted && first) {
          setLiveAuFees({
            govtFee: first.govtFee || 11200,
            serviceFee: first.yourServiceFee || 2499,
          });
        }
      } catch (e) {
        console.warn('[Australia Fees] Fetch error:', e);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const embassyFee = liveAuFees.govtFee * travelerCount; // ~AUD 190
  const serviceFee = liveAuFees.serviceFee * travelerCount;
  const insuranceFee = essentials.insurance ? 1499 * travelerCount : 0;
  const esimFee = essentials.esim ? 899 * travelerCount : 0;
  const priorityFee = essentials.priority ? 499 * travelerCount : 0;
  const totalAmount =
    embassyFee + serviceFee + insuranceFee + esimFee + priorityFee;

  // Render transition loader when active
  if (isTransitioning) {
    return <StageTransitionLoader title={transitionTitle} />;
  }

  // Active traveler for Profile & Docs
  const mainTraveler = travelers[0] || {
    id: "t_1",
    name: "MAX",
    isMain: true,
    profession: "Salaried Employee",
    maritalStatus: "Married",
    refusedAustralia: "No",
    purpose: "Tourism / Leisure",
    knowAnyone: "No",
    profileCompleted: true,
  };
  const editingTraveler = travelers[editingTravelerIdx] || mainTraveler;

  // Compute Appt months (base Nov 2026)
  const apptLeftDate = new Date(2026, 10 + apptMonthOffset, 1);
  const apptRightDate = new Date(2026, 11 + apptMonthOffset, 1);

  // Compute Travel Dates months (base Jan 2027)
  const travelLeftDate = new Date(2027, 0 + datesMonthOffset, 1);
  const travelRightDate = new Date(2027, 1 + datesMonthOffset, 1);

  // Docs uploaded count for main traveler
  const docsRequired = [
    {
      key: "passport",
      label: "Passport",
      sub: "Clear color scan of front and back pages",
    },
    {
      key: "bank_statement",
      label: "Bank Statement",
      sub: "Last 6 months statement with seal",
    },
  ];
  const uploadedCount = docsRequired.filter((d) => uploadedDocs[d.key]).length;

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-slate-900 flex flex-col sm:flex-row relative selection:bg-[#5057ea] selection:text-white">
      {/* ============================================================= */}
      {/* LEFT SIDEBAR STEPPER           */}
      {/* ============================================================= */}
      <aside className="w-full sm:w-[92px] bg-[#f8f9fa] border-b sm:border-b-0 sm:border-r border-slate-200/70 flex sm:flex-col items-center py-3 sm:py-5 px-4 sm:px-2 shrink-0 z-30">
        {/* Back button */}
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-200/70 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer shrink-0 sm:mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        {/* Nav Items */}
        <nav className="flex sm:flex-col items-center gap-1 sm:gap-2 overflow-x-auto sm:overflow-visible w-full justify-start sm:justify-center px-2 sm:px-0">
          {navSteps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStage === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStage(step.id)}
                className={`flex flex-col items-center justify-center py-2 px-2.5 sm:w-full rounded-xl transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#5057ea] bg-indigo-50/70"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-100/80"
                }`}
              >
                <Icon
                  className={`w-4 h-4 mb-1 ${isActive ? "stroke-[2.3]" : "stroke-[1.8]"}`}
                />
                <span
                  className={`text-[10px] leading-tight text-center ${isActive ? "font-bold" : "font-medium"}`}
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ============================================================= */}
      {/* MAIN CONTENT STAGE                                            */}
      {/* ============================================================= */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Top Progress Pill Bar */}
        {[
          "travelers",
          "profile",
          "sponsor",
          "documents",
          "next_steps",
          "essentials",
          "help",
          "pay",
        ].includes(activeStage) && (
          <div className="w-full flex flex-col items-center pt-5 pb-2 px-4">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1.5">
              {currentPercentage}% COMPLETED
            </span>
            <div className="w-40 h-1 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ec4899] via-[#8b5cf6] to-[#5057ea] transition-all duration-500 rounded-full"
                style={{ width: `${Math.max(4, currentPercentage)}%` }}
              />
            </div>
          </div>
        )}

        <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 pb-28 max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {/* ======================================================= */}
            {/* 1. APPT STAGE                   */}
            {/* ======================================================= */}
            {activeStage === "appt" && (
              <motion.div
                key="stage-appt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center"
              >
                <h1 className="text-3xl sm:text-4xl md:text-[42px] font-serif font-normal text-slate-900 tracking-tight text-center mb-4">
                  Select your{" "}
                  <span className="bg-gradient-to-r from-[#5057ea] via-[#d946ef] to-[#f97316] bg-clip-text text-transparent">
                    appointment slot
                  </span>
                </h1>

                {/* City Selector */}
                <div className="relative mb-6">
                  <button
                    type="button"
                    onClick={() => setShowCityDropdown((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase hover:text-slate-800 cursor-pointer py-1 px-2 rounded-lg"
                  >
                    <span>APPOINTMENT CITY:</span>
                    <span className="inline-flex items-center gap-1 text-slate-900 font-extrabold">
                      <MapPin className="w-3.5 h-3.5 text-slate-900" />
                      {apptCity}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  {showCityDropdown && (
                    <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40">
                      {APPOINTMENT_CITIES.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            setApptCity(city);
                            setShowCityDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs font-semibold transition ${
                            apptCity === city
                              ? "bg-indigo-50 text-[#5057ea]"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2-Month Calendar Card */}
                <div className="w-full max-w-[660px] bg-white rounded-3xl shadow-[0_8px_36px_rgba(15,23,42,0.06)] border border-slate-100 overflow-hidden">
                  <div className="p-6 sm:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative">
                      {/* Left Month */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <button
                            type="button"
                            onClick={() =>
                              setApptMonthOffset((p) => Math.max(0, p - 1))
                            }
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                            aria-label="Previous month"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <h3 className="text-sm font-bold text-slate-900">
                            {MONTH_NAMES[apptLeftDate.getMonth()]}{" "}
                            {apptLeftDate.getFullYear()}
                          </h3>
                          <div className="w-7" />
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-500 mb-2">
                          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(
                            (d) => (
                              <div key={d}>{d}</div>
                            ),
                          )}
                        </div>

                        <div className="grid grid-cols-7 gap-y-1.5 text-center">
                          {buildMonthGrid(
                            apptLeftDate.getFullYear(),
                            apptLeftDate.getMonth(),
                          ).map((date, idx) => {
                            if (!date) return <div key={idx} className="h-9" />;
                            const avail = isApptDateAvailable(date);
                            const isStart = isSameDay(date, apptRangeStart);
                            const isEnd = isSameDay(date, apptRangeEnd);
                            const inRange =
                              apptRangeStart &&
                              apptRangeEnd &&
                              date > apptRangeStart &&
                              date < apptRangeEnd;

                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={!avail}
                                onClick={() => handleApptDateClick(date)}
                                className={`relative h-9 flex flex-col items-center justify-center text-xs transition ${
                                  isStart || isEnd
                                    ? "bg-black text-white font-bold rounded-full z-10"
                                    : inRange
                                      ? "bg-slate-100 text-slate-900 font-semibold"
                                      : avail
                                        ? "text-[#5057ea] font-semibold hover:bg-indigo-50 rounded-full cursor-pointer"
                                        : "text-slate-300 cursor-not-allowed"
                                }`}
                              >
                                <span>{date.getDate()}</span>
                                {avail && !isStart && !isEnd && (
                                  <span className="w-1 h-1 rounded-full bg-[#5057ea] mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right Month */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-7" />
                          <h3 className="text-sm font-bold text-slate-900">
                            {MONTH_NAMES[apptRightDate.getMonth()]}{" "}
                            {apptRightDate.getFullYear()}
                          </h3>
                          <button
                            type="button"
                            onClick={() => setApptMonthOffset((p) => p + 1)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                            aria-label="Next month"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-500 mb-2">
                          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(
                            (d) => (
                              <div key={d}>{d}</div>
                            ),
                          )}
                        </div>

                        <div className="grid grid-cols-7 gap-y-1.5 text-center">
                          {buildMonthGrid(
                            apptRightDate.getFullYear(),
                            apptRightDate.getMonth(),
                          ).map((date, idx) => {
                            if (!date) return <div key={idx} className="h-9" />;
                            const avail = isApptDateAvailable(date);
                            const isStart = isSameDay(date, apptRangeStart);
                            const isEnd = isSameDay(date, apptRangeEnd);
                            const inRange =
                              apptRangeStart &&
                              apptRangeEnd &&
                              date > apptRangeStart &&
                              date < apptRangeEnd;

                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={!avail}
                                onClick={() => handleApptDateClick(date)}
                                className={`relative h-9 flex flex-col items-center justify-center text-xs transition ${
                                  isStart || isEnd
                                    ? "bg-black text-white font-bold rounded-full z-10"
                                    : inRange
                                      ? "bg-slate-100 text-slate-900 font-semibold"
                                      : avail
                                        ? "text-[#5057ea] font-semibold hover:bg-indigo-50 rounded-full cursor-pointer"
                                        : "text-slate-300 cursor-not-allowed"
                                }`}
                              >
                                <span>{date.getDate()}</span>
                                {avail && !isStart && !isEnd && (
                                  <span className="w-1 h-1 rounded-full bg-[#5057ea] mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Confirmation window banner */}
                  {apptRangeStart && (
                    <div className="bg-[#eef1ff] px-5 py-2.5 flex items-center justify-center gap-2 text-xs text-slate-700 font-medium">
                      <Info className="w-3.5 h-3.5 text-[#5057ea]" />
                      <span>
                        Your appointment will be confirmed within this selected
                        window
                      </span>
                    </div>
                  )}
                </div>

                {/* Continue Button */}
                <div className="mt-10">
                  <button
                    type="button"
                    disabled={!apptRangeStart || buttonLoading}
                    onClick={() => {
                      setButtonLoading(true);
                      setTimeout(() => {
                        setButtonLoading(false);
                        triggerTransition("Knocking on embassy doors", () => {
                          setActiveStage("dates");
                        });
                      }, 350);
                    }}
                    className={`min-w-[240px] py-3.5 px-10 rounded-full text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
                      apptRangeStart
                        ? "bg-[#1f242d] hover:bg-black text-white shadow-md active:scale-95"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {buttonLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      "Continue"
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 2. DATES STAGE                  */}
            {/* ======================================================= */}
            {activeStage === "dates" && (
              <motion.div
                key="stage-dates"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-full max-w-[660px] bg-white rounded-3xl shadow-[0_8px_36px_rgba(15,23,42,0.06)] border border-slate-100 p-6 sm:p-8">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 text-center mb-6">
                    What are your estimated travel dates?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {/* Left Month */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={() =>
                            setDatesMonthOffset((p) => Math.max(0, p - 1))
                          }
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <h3 className="text-sm font-bold text-slate-900">
                          {MONTH_NAMES[travelLeftDate.getMonth()]}{" "}
                          {travelLeftDate.getFullYear()}
                        </h3>
                        <div className="w-7" />
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-500 mb-2">
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-y-1.5 text-center">
                        {buildMonthGrid(
                          travelLeftDate.getFullYear(),
                          travelLeftDate.getMonth(),
                        ).map((date, idx) => {
                          if (!date) return <div key={idx} className="h-9" />;
                          const disabled = isPastTravelDate(date);
                          const isStart = isSameDay(date, travelStart);
                          const isEnd = isSameDay(date, travelEnd);
                          const inRange =
                            travelStart &&
                            travelEnd &&
                            date > travelStart &&
                            date < travelEnd;

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={disabled}
                              onClick={() => handleTravelDateClick(date)}
                              className={`h-9 flex items-center justify-center text-xs transition ${
                                isStart || isEnd
                                  ? "bg-black text-white font-bold rounded-full z-10"
                                  : inRange
                                    ? "bg-slate-100 text-slate-900 font-semibold"
                                    : disabled
                                      ? "text-slate-300 cursor-not-allowed"
                                      : "text-slate-800 font-medium hover:bg-slate-100 rounded-full cursor-pointer"
                              }`}
                            >
                              {date.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Month */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-7" />
                        <h3 className="text-sm font-bold text-slate-900">
                          {MONTH_NAMES[travelRightDate.getMonth()]}{" "}
                          {travelRightDate.getFullYear()}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setDatesMonthOffset((p) => p + 1)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-500 mb-2">
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-y-1.5 text-center">
                        {buildMonthGrid(
                          travelRightDate.getFullYear(),
                          travelRightDate.getMonth(),
                        ).map((date, idx) => {
                          if (!date) return <div key={idx} className="h-9" />;
                          const disabled = isPastTravelDate(date);
                          const isStart = isSameDay(date, travelStart);
                          const isEnd = isSameDay(date, travelEnd);
                          const inRange =
                            travelStart &&
                            travelEnd &&
                            date > travelStart &&
                            date < travelEnd;

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={disabled}
                              onClick={() => handleTravelDateClick(date)}
                              className={`h-9 flex items-center justify-center text-xs transition ${
                                isStart || isEnd
                                  ? "bg-black text-white font-bold rounded-full z-10"
                                  : inRange
                                    ? "bg-slate-100 text-slate-900 font-semibold"
                                    : disabled
                                      ? "text-slate-300 cursor-not-allowed"
                                      : "text-slate-800 font-medium hover:bg-slate-100 rounded-full cursor-pointer"
                              }`}
                            >
                              {date.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom action row inside card */}
                  <div className="mt-8 pt-4 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setTravelStart(null);
                        setTravelEnd(null);
                      }}
                      className="px-6 py-2.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Reset
                    </button>

                    {travelStart && (
                      <div className="text-center">
                        <span className="text-[11px] font-semibold text-emerald-600 block">
                          Travel dates
                        </span>
                        <span className="text-xs font-bold text-slate-900 underline decoration-slate-300 underline-offset-4">
                          {formatShortDate(travelStart)}
                          {travelEnd ? ` → ${formatShortDate(travelEnd)}` : ""}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={!travelStart || buttonLoading}
                      onClick={() => {
                        setButtonLoading(true);
                        setTimeout(() => {
                          setButtonLoading(false);
                          setActiveStage("travelers");
                        }, 300);
                      }}
                      className={`px-7 py-2.5 rounded-full text-xs font-semibold transition flex items-center justify-center min-w-[100px] ${
                        travelStart
                          ? "bg-[#1f242d] hover:bg-black text-white cursor-pointer"
                          : "bg-slate-200 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      {buttonLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        "Continue"
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 3. TRAVELERS STAGE              */}
            {/* ======================================================= */}
            {activeStage === "travelers" && (
              <motion.div
                key="stage-travelers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center"
              >
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Who&apos;s going on this trip to Australia?
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                  You can add all travelers or continue solo
                </p>

                {travelersSubStep === "input" ? (
                  <form
                    onSubmit={handleConfirmFirstTraveler}
                    className="w-full max-w-md mt-24 flex flex-col items-center space-y-6"
                  >
                    <input
                      type="text"
                      value={travelerInput}
                      onChange={(e) => setTravelerInput(e.target.value)}
                      placeholder="Enter traveler's first name"
                      autoFocus
                      className="w-full text-center text-xl sm:text-2xl font-medium text-slate-800 placeholder:text-slate-400 bg-transparent border-b border-dashed border-slate-300 focus:border-[#5057ea] focus:outline-none pb-3 transition"
                    />

                    <button
                      type="submit"
                      disabled={!travelerInput.trim()}
                      className={`px-12 py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                        travelerInput.trim()
                          ? "bg-[#1f242d] hover:bg-black text-white shadow-md"
                          : "bg-slate-400/70 text-white cursor-not-allowed"
                      }`}
                    >
                      Continue →
                    </button>
                  </form>
                ) : (
                  <div className="w-full flex flex-col items-center mt-14 space-y-14">
                    {/* Traveler Cards Grid */}
                    <div className="flex flex-wrap items-center justify-center gap-5">
                      {travelers.map((trav, idx) => (
                        <div
                          key={trav.id}
                          className="w-56 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col items-center space-y-3"
                        >
                          <div className="w-12 h-12 rounded-full bg-[#c97e7e] text-white font-bold text-sm flex items-center justify-center shadow-inner">
                            {getAvatarInitials(trav.name)}
                          </div>
                          <div className="text-xs font-bold text-slate-900 uppercase">
                            {trav.name}
                          </div>
                          {trav.isMain && (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                              Main traveler
                            </span>
                          )}
                          <div className="w-full text-left border border-slate-200 rounded-xl px-3 py-1.5">
                            <span className="text-[10px] text-slate-400 block">
                              Name
                            </span>
                            <input
                              type="text"
                              value={trav.name}
                              onChange={(e) => {
                                const val = e.target.value.toUpperCase();
                                setTravelers((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, name: val } : item,
                                  ),
                                );
                              }}
                              className="w-full text-xs font-bold text-slate-900 focus:outline-none uppercase"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add More Travelers Inline Form */}
                    {isAddingMore && (
                      <form
                        onSubmit={handleAddAnotherTraveler}
                        className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm"
                      >
                        <input
                          type="text"
                          value={newTravelerName}
                          onChange={(e) => setNewTravelerName(e.target.value)}
                          placeholder="Co-traveler first name"
                          className="px-3 py-1.5 text-xs font-medium text-slate-800 focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-lg bg-[#5057ea] text-white text-xs font-bold cursor-pointer"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsAddingMore(false)}
                          className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </form>
                    )}

                    {/* Bottom dual action bar */}
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsAddingMore(true)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 text-[#5057ea] hover:bg-indigo-50/40 text-xs font-bold shadow-sm transition cursor-pointer"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#5057ea] text-white flex items-center justify-center">
                          <Plus className="w-3 h-3" />
                        </span>
                        <span>Add more travelers</span>
                      </button>

                      <span className="text-[10px] font-bold text-slate-400 px-1">
                        OR
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveStage("profile");
                          openProfileForTraveler(0);
                        }}
                        className="px-7 py-3 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition cursor-pointer"
                      >
                        Continue with {travelers.length}{" "}
                        {travelers.length === 1 ? "traveler" : "travelers"} →
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 4. PROFILE STAGE                */}
            {/* ======================================================= */}
            {activeStage === "profile" && (
              <motion.div
                key="stage-profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center"
              >
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Build traveler profiles
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                  Build profile for correct document requirements.
                </p>

                {/* Traveler Profile Summary Cards */}
                <div className="flex flex-wrap items-center justify-center gap-5 mt-14 mb-12">
                  {(travelers.length > 0 ? travelers : [mainTraveler]).map(
                    (trav, idx) => (
                      <div
                        key={trav.id}
                        className="w-60 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col justify-between min-h-[190px]"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#c97e7e] text-white font-bold text-xs flex items-center justify-center">
                            {getAvatarInitials(trav.name)}
                          </div>
                          <span className="text-xs font-bold text-slate-900 uppercase">
                            {trav.name}
                          </span>
                        </div>

                        <div className="my-5 text-xs text-slate-500 leading-relaxed">
                          is{" "}
                          <strong className="text-slate-900 font-semibold">
                            {trav.maritalStatus.toLowerCase()}
                          </strong>
                          <br />
                          and is{" "}
                          <strong className="text-slate-900 font-semibold">
                            {trav.profession.toLowerCase()}
                          </strong>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <button
                            type="button"
                            onClick={() => openProfileForTraveler(idx)}
                            className="px-4 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ),
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStage("sponsor")}
                  className="px-14 py-3.5 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition cursor-pointer"
                >
                  Save and continue
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 5. SPONSOR STAGE                */}
            {/* ======================================================= */}
            {activeStage === "sponsor" && (
              <motion.div
                key="stage-sponsor"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center"
              >
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Let us know who&apos;s sponsoring this trip
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-md">
                  A sponsor is someone who will fund the majority of this trip.
                  Their financials are key to approval.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 mt-16 mb-14">
                  {/* Self / Main Traveler Pill */}
                  <button
                    type="button"
                    onClick={() => setSponsorType("self")}
                    className={`min-w-[210px] px-4 py-3 rounded-2xl bg-white border transition-all flex items-center justify-between gap-4 cursor-pointer shadow-xs ${
                      sponsorType === "self"
                        ? "border-amber-400 ring-1 ring-amber-400/50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-8 h-8 rounded-full bg-[#c97e7e] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {getAvatarInitials(mainTraveler.name)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 uppercase">
                          {mainTraveler.name}
                        </div>
                        {sponsorType === "self" && (
                          <div className="text-[10px] font-bold text-amber-600 flex items-center gap-1 mt-0.5">
                            <span>●</span> SPONSOR
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        sponsorType === "self"
                          ? "border-black"
                          : "border-slate-400"
                      }`}
                    >
                      {sponsorType === "self" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>

                  <div className="hidden sm:block h-10 w-px border-l border-dashed border-slate-300 mx-1" />

                  {/* Someone Else Pill */}
                  <button
                    type="button"
                    onClick={() => setSponsorType("other")}
                    className={`min-w-[210px] px-4 py-3 rounded-2xl bg-white border transition-all flex items-center justify-between gap-4 cursor-pointer shadow-xs ${
                      sponsorType === "other"
                        ? "border-amber-400 ring-1 ring-amber-400/50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                        <Plus className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Someone else
                        </div>
                        {sponsorType === "other" && (
                          <div className="text-[10px] font-bold text-amber-600 flex items-center gap-1 mt-0.5">
                            <span>●</span> SPONSOR
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        sponsorType === "other"
                          ? "border-black"
                          : "border-slate-400"
                      }`}
                    >
                      {sponsorType === "other" && (
                        <div className="w-2.5 h-2.5 rounded-full bg-black" />
                      )}
                    </div>
                  </button>
                </div>

                {/* Optional sponsor details if "Someone else" is selected */}
                {sponsorType === "other" && (
                  <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-col sm:flex-row gap-3 text-left">
                    <input
                      type="text"
                      value={otherSponsorName}
                      onChange={(e) => setOtherSponsorName(e.target.value)}
                      placeholder="Sponsor full name"
                      className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-[#5057ea]"
                    />
                    <select
                      value={otherSponsorRelation}
                      onChange={(e) => setOtherSponsorRelation(e.target.value)}
                      className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none"
                    >
                      <option value="Parent">Parent</option>
                      <option value="Spouse">Spouse</option>
                      <option value="Sibling">Sibling</option>
                      <option value="Employer">Employer</option>
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  disabled={!sponsorType || buttonLoading}
                  onClick={() => {
                    setButtonLoading(true);
                    setTimeout(() => {
                      setButtonLoading(false);
                      triggerTransition("Knocking on embassy doors", () => {
                        setActiveStage("documents");
                      });
                    }, 350);
                  }}
                  className={`px-12 py-3.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center min-w-[230px] ${
                    sponsorType
                      ? "bg-[#1f242d] hover:bg-black text-white shadow-md"
                      : "bg-slate-400/70 text-white cursor-not-allowed"
                  }`}
                >
                  {buttonLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Continue with selected sponsor"
                  )}
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 6. DOCUMENTS STAGE                    */}
            {/* ======================================================= */}
            {activeStage === "documents" && (
              <motion.div
                key="stage-documents"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center"
              >
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  The Essential Documents
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-md">
                  These are as per the official Australia embassy requirements
                  for visa processing
                </p>

                {/* Document Upload Card */}
                <div className="w-full max-w-[270px] bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 mt-8 text-left">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-9 h-9 rounded-full bg-[#c97e7e] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {getAvatarInitials(mainTraveler.name)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 uppercase">
                        {mainTraveler.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {uploadedCount}/{docsRequired.length} docs uploaded
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {docsRequired.map((doc) => {
                      const isDone = uploadedDocs[doc.key];
                      const isUploading = uploadingDocs[doc.key];
                      const fileInfo = docFiles[doc.key];

                      return (
                        <div key={doc.key}>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            ref={(el) => (fileInputRefs.current[doc.key] = el)}
                            onChange={(e) => handleDocFileChange(doc.key, e)}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => handleDocUploadTrigger(doc.key)}
                            className={`w-full px-3.5 py-3 rounded-xl border text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                              isDone
                                ? "bg-emerald-50/50 border-emerald-200"
                                : "bg-[#f4f5f7] hover:bg-slate-200/70 border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                  isDone
                                    ? "bg-emerald-500 text-white"
                                    : "bg-indigo-100/80 text-[#5057ea]"
                                }`}
                              >
                                {isUploading ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : isDone ? (
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                ) : (
                                  <UploadCloud className="w-3.5 h-3.5" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-800 truncate">
                                  {doc.label}
                                </div>
                                {fileInfo && (
                                  <div className="text-[10px] text-emerald-700 truncate">
                                    {fileInfo.filename} ({fileInfo.size})
                                  </div>
                                )}
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* OR Upload from phone */}
                <div className="mt-5 flex flex-col items-center space-y-2">
                  <span className="text-[10px] font-bold text-slate-400">
                    OR
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPhoneUploadModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5057ea] hover:underline cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Upload from phone</span>
                  </button>
                </div>

                {/* Proceed to checkout */}
                <button
                  type="button"
                  onClick={() => {
                    triggerTransition(
                      "Verifying Australia visa roadmap",
                      () => {
                        setActiveStage("next_steps");
                      },
                    );
                  }}
                  className="mt-10 px-10 py-3.5 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition inline-flex items-center gap-2 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Proceed to checkout →</span>
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 7. NEXT STEPS STAGE (Custom Australia Roadmap)          */}
            {/* ======================================================= */}
            {activeStage === "next_steps" && (
              <motion.div
                key="stage-next-steps"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-serif font-normal text-slate-900">
                    Next steps for your Australia visa
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Here is what happens after you submit your Subclass 600
                    application.
                  </p>
                </div>

                <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-5 text-left">
                  {[
                    {
                      step: "01",
                      title: "Certified amaravisa Compliance Audit",
                      desc: "An Australia visa specialist audits your documents and financial ties within 24 hours against 2026 Department of Home Affairs rules.",
                    },
                    {
                      step: "02",
                      title: "Official ImmiAccount Portal Lodgement",
                      desc: "Your Australia Subclass 600 Visitor Visa is lodged electronically through the Australian Government ImmiAccount system.",
                    },
                    {
                      step: "03",
                      title: `VFS Biometrics Confirmation (${apptCity})`,
                      desc: "We lock in your biometrics slot in your selected window and send you the official VFS appointment letter.",
                    },
                    {
                      step: "04",
                      title: "Digital Australia Visa Grant PDF",
                      desc: "Your approved Australia e-Visa grant notice is delivered straight to your email and amaravisa dashboard. No passport sticker needed.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#5057ea] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </div>
                      <div>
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
                  onClick={() => setActiveStage("essentials")}
                  className="px-12 py-3.5 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition cursor-pointer"
                >
                  Continue to essentials →
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 8. ESSENTIALS STAGE (Australia Add-ons)                 */}
            {/* ======================================================= */}
            {activeStage === "essentials" && (
              <motion.div
                key="stage-essentials"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-serif font-normal text-slate-900">
                    Australia travel essentials
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Protect your trip across Sydney, Melbourne &amp; Gold Coast.
                  </p>
                </div>

                <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 space-y-3.5 text-left">
                  <b>
                    Get ready for the absolute thrill of your life ! Coming
                    Soon....
                  </b>
                  {/* Insurance */}
                  {/* <div
                    onClick={() =>
                      setEssentials((p) => ({ ...p, insurance: !p.insurance }))
                    }
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.insurance
                        ? 'border-[#5057ea] bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                        <HeartPulse className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                            Australia Travel &amp; Medical Insurance
                          </h4>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                            Recommended
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          $100,000 emergency medical cover, flight delays &amp; lost baggage protection.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹1,499
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.insurance
                          ? 'bg-[#5057ea] border-[#5057ea] text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.insurance && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}

                  {/* eSIM */}
                  {/* <div
                    onClick={() => setEssentials((p) => ({ ...p, esim: !p.esim }))}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.esim
                        ? 'border-[#5057ea] bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Wifi className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          Unlimited 5G Australia eSIM (Telstra / Optus)
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Instant QR activation upon arrival in Australia. Zero roaming fees.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹899
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.esim
                          ? 'bg-[#5057ea] border-[#5057ea] text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.esim && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}

                  {/* Priority Processing */}
                  {/* <div
                    onClick={() =>
                      setEssentials((p) => ({ ...p, priority: !p.priority }))
                    }
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-4 ${
                      essentials.priority
                        ? 'border-[#5057ea] bg-indigo-50/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          amaravisa Priority Express Lodgement
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          Same-day file audit, dedicated Australia visa officer &amp; priority slot alerts.
                        </p>
                        <span className="text-xs font-bold text-slate-800 mt-1 block">
                          + ₹499
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-1 ${
                        essentials.priority
                          ? 'bg-[#5057ea] border-[#5057ea] text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {essentials.priority && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div> */}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStage("help")}
                  className="px-12 py-3.5 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition cursor-pointer"
                >
                  Continue →
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 9. HELP STAGE (Australia Visa Concierge)                */}
            {/* ======================================================= */}
            {activeStage === "help" && (
              <motion.div
                key="stage-help"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center space-y-7"
              >
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-serif font-normal text-slate-900">
                    Australia Visa Support &amp; Concierge
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Have questions before paying? Connect with our certified
                    Australia desk 24/7.
                  </p>
                </div>

                <div className="w-full max-w-lg grid grid-cols-1 gap-3.5 text-left">
                  {[
                    {
                      id: "phone",
                      icon: PhoneCall,
                      color: "bg-indigo-50 text-[#5057ea]",
                      title: "Request Priority Phone Callback",
                      desc: "Our Australia Subclass 600 specialist calls you within 10 minutes.",
                    },
                    {
                      id: "whatsapp",
                      icon: MessageSquare,
                      color: "bg-emerald-50 text-emerald-600",
                      title: "WhatsApp Visa Concierge",
                      desc: "Instant document review & status updates directly on WhatsApp.",
                    },
                    {
                      id: "video",
                      icon: Video,
                      color: "bg-amber-50 text-amber-600",
                      title: "Live Video Walkthrough",
                      desc: "1-on-1 screen-share verification before ImmiAccount submission.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSent = helpRequestSent === item.id;
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-4 shadow-xs"
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center shrink-0`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                              {item.title}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleHelpRequest(item.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
                            isSent
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                          }`}
                        >
                          {isSent ? "Requested ✓" : "Connect"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={triggerPayTransition}
                  className="px-12 py-3.5 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold shadow-md transition cursor-pointer"
                >
                  Proceed to payment →
                </button>
              </motion.div>
            )}

            {/* ======================================================= */}
            {/* 10. PAY STAGE (Australia Visa Checkout & Success)       */}
            {/* ======================================================= */}
            {activeStage === "pay" && (
              <motion.div
                key="stage-pay"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center text-center space-y-6"
              >
                {!isPaid ? (
                  <ModernPaymentStage
                    destinationName="Australia"
                    visaTypeName="Australia Visitor Visa (Subclass 600)"
                    lengthOfStay="90 days"
                    initialDates={{
                      start: travelStart ? formatDate(travelStart) : "21 Nov, 2026",
                      end: travelEnd ? formatDate(travelEnd) : "21 Feb, 2027",
                    }}
                    initialTravelersCount={travelerCount}
                    travelerNames={travelers.map((t) => t.name)}
                    baseVisaFee={liveAuFees.govtFee}
                    brandFee={liveAuFees.serviceFee}
                    gstFee={225}
                    initialInsurancePrice={504}
                    hasEssentialsFromStage={essentials.insurance}
                    onPaymentSuccess={handlePaymentSuccessWithFlow}
                  />
                ) : (
                  /* Success State */
                  <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-lg p-8 flex flex-col items-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h2 className="text-2xl font-serif text-slate-900">
                      Australia Visa Application Submitted!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      Your Australia Visitor Visa (Subclass 600) file for{" "}
                      <strong>{mainTraveler.name}</strong> has been received and
                      assigned to a certified Australia visa specialist.
                    </p>
                    <div className="w-full bg-slate-50 rounded-xl p-4 text-xs space-y-2 text-left border border-slate-100">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Application ID</span>
                        <span className="font-bold text-slate-900">
                          {applicationRefId}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Biometrics City</span>
                        <span className="font-bold text-slate-900">
                          {apptCity}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Amount Paid</span>
                        <span className="font-bold text-emerald-600">
                          ₹{totalAmount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => router.push("/australia")}
                      className="w-full py-3 rounded-xl bg-[#1f242d] hover:bg-black text-white text-xs font-bold transition cursor-pointer"
                    >
                      Back to Australia Visa Home
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ============================================================= */}
      {/* PROFILE QUESTIONNAIRE MODAL           */}
      {/* ============================================================= */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-[540px] bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 pt-5 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                  {editingTraveler.name.slice(0, 1)}
                </div>
                <div className="text-left">
                  <div className="text-[11px] text-slate-400">Updating for</div>
                  <div className="text-xs font-bold text-slate-900 uppercase">
                    {editingTraveler.name}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Badge */}
            <div className="flex justify-center mt-1 mb-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-800">
                <Smile className="w-4 h-4 text-[#5057ea]" />
                <span>Build profile</span>
              </div>
            </div>

            {/* Question Content */}
            <div className="px-6 sm:px-10 pb-8">
              {/* Step 1: Profession */}
              {profileStep === 1 && (
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    What is {editingTraveler.name}&apos;s profession
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    Documents required vary basis persona
                  </p>

                  <div className="relative mb-3">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={professionSearch}
                      onChange={(e) => setProfessionSearch(e.target.value)}
                      placeholder="Search..."
                      className="w-full pl-10 pr-4 py-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-[#5057ea]"
                    />
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {PROFESSIONS.filter((p) =>
                      p.toLowerCase().includes(professionSearch.toLowerCase()),
                    ).map((prof) => {
                      const isSel = editingTraveler.profession === prof;
                      return (
                        <button
                          key={prof}
                          type="button"
                          onClick={() =>
                            updateCurrentTravelerField("profession", prof, 2)
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "border-[#5057ea] bg-indigo-50/30 text-slate-900"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Briefcase className="w-4 h-4 text-[#5057ea]" />
                            <span>{prof}</span>
                          </div>
                          {isSel && (
                            <Check className="w-4 h-4 text-[#5057ea]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Marital Status */}
              {profileStep === 2 && (
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    What is {editingTraveler.name}&apos;s marital status?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-5">
                    Documents required vary basis persona
                  </p>

                  <div className="space-y-2.5">
                    {MARITAL_STATUSES.map((status) => {
                      const isSel = editingTraveler.maritalStatus === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() =>
                            updateCurrentTravelerField(
                              "maritalStatus",
                              status,
                              3,
                            )
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "border-[#5057ea] bg-indigo-50/30 text-slate-900"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Users className="w-4 h-4 text-[#5057ea]" />
                            <span>{status}</span>
                          </div>
                          {isSel && (
                            <Check className="w-4 h-4 text-[#5057ea]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Refused visa for Australia? */}
              {profileStep === 3 && (
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    Have you ever been refused a visa for Australia?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-5">
                    Documents required vary basis persona
                  </p>

                  <div className="space-y-2.5">
                    {["Yes", "No"].map((ans) => {
                      const isSel = editingTraveler.refusedAustralia === ans;
                      return (
                        <button
                          key={ans}
                          type="button"
                          onClick={() =>
                            updateCurrentTravelerField(
                              "refusedAustralia",
                              ans,
                              4,
                            )
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "border-[#5057ea] bg-indigo-50/30 text-slate-900"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <User className="w-4 h-4 text-[#5057ea]" />
                            <span>{ans}</span>
                          </div>
                          {isSel && (
                            <Check className="w-4 h-4 text-[#5057ea]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Main purpose of trip */}
              {profileStep === 4 && (
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    What&apos;s the main purpose of {editingTraveler.name}
                    &apos;s trip?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-5">
                    Documents required vary basis persona
                  </p>

                  <div className="space-y-2.5">
                    {TRIP_PURPOSES.map((purpose) => {
                      const isSel = editingTraveler.purpose === purpose;
                      return (
                        <button
                          key={purpose}
                          type="button"
                          onClick={() =>
                            updateCurrentTravelerField("purpose", purpose, 5)
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "border-[#5057ea] bg-indigo-50/30 text-slate-900"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Compass className="w-4 h-4 text-[#5057ea]" />
                            <span>{purpose}</span>
                          </div>
                          {isSel && (
                            <Check className="w-4 h-4 text-[#5057ea]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 5: Know anyone in Australia? */}
              {profileStep === 5 && (
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    Do you know anyone in Australia ?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-5">
                    Documents required vary basis persona
                  </p>

                  <div className="space-y-2.5">
                    {["Yes", "No"].map((ans) => {
                      const isSel = editingTraveler.knowAnyone === ans;
                      return (
                        <button
                          key={ans}
                          type="button"
                          onClick={() =>
                            updateCurrentTravelerField("knowAnyone", ans, null)
                          }
                          className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition cursor-pointer ${
                            isSel
                              ? "border-[#5057ea] bg-indigo-50/30 text-slate-900"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <User className="w-4 h-4 text-[#5057ea]" />
                            <span>{ans}</span>
                          </div>
                          {isSel && (
                            <Check className="w-4 h-4 text-[#5057ea]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* UPLOAD FROM PHONE QR MODAL                                    */}
      {/* ============================================================= */}
      {showPhoneUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 text-center space-y-4 relative">
            <button
              type="button"
              onClick={() => setShowPhoneUploadModal(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#5057ea] flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Upload from your phone
            </h3>
            <p className="text-xs text-slate-500">
              Scan this code with your phone camera to snap and upload your
              Passport &amp; Bank Statement directly.
            </p>
            <div className="w-40 h-40 mx-auto bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-center">
              <div className="grid grid-cols-5 gap-1.5 p-3">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-xs ${
                      i % 2 === 0 || i % 3 === 0
                        ? "bg-slate-900"
                        : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPhoneUploadModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#1f242d] text-white text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* PASSPORT UPLOAD & VERIFICATION FLOW MODAL                    */}
      {/* ============================================================= */}
      <PassportUploadVerificationModal
        isOpen={showPassportModal}
        onClose={() => setShowPassportModal(false)}
        travelerName={mainTraveler?.name || "BHARGAV DINESHBHAI"}
        destinationName="Australia"
        onComplete={handlePassportVerified}
      />

      {/* ============================================================= */}
      {/* FLOATING AUSTRALIA EXPERT WIDGET (All Screens)                */}
      {/* ============================================================= */}
      <FloatingExpertWidget />
    </div>
  );
}
