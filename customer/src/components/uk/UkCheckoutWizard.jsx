"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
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
  Trash2,
  Briefcase,
  Store,
  User,
  GraduationCap,
  Home,
  CheckSquare,
  Ticket,
  Send,
} from "lucide-react";
import { UkFloatingExpert } from "./UkFloatingExpert";
import PassportUploadVerificationModal from "@/components/common/PassportUploadVerificationModal";
import PhotoFlippingLoader from "@/components/common/PhotoFlippingLoader";
import ModernPaymentStage from "@/components/common/ModernPaymentStage";
const CountryWordSearchGame = dynamic(() => import("@/components/destinations/CountryWordSearchGame"), { ssr: false });
const CountryApprovedPerksView = dynamic(() => import("@/components/destinations/CountryApprovedPerksView"), { ssr: false });
import { documentsApi } from "@/lib/api/documents";
import { applicationsApi } from "@/lib/api/applications";
import { leadsApi } from "@/lib/api/leads";

// -------------------------------------------------------------
// Intermediate Elegant Scanning Loader
// -------------------------------------------------------------
function StageTransitionLoader({ title = "Knocking on embassy doors" }) {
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

        {/* Dotted scanning line */}
        <div className="relative w-64 sm:w-80 h-3 flex items-center justify-between overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full bg-slate-200/90 shrink-0"
            />
          ))}

          {/* Glowing lime traveling scanner */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-14 h-2.5 rounded-full bg-gradient-to-r from-transparent via-[#84cc16] to-transparent shadow-[0_0_14px_#84cc16] opacity-90 pointer-events-none"
            animate={{
              x: [-50, 340],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Helper to get initials from name (e.g. "MAX" -> "M")
// -------------------------------------------------------------
function getAvatarInitial(name) {
  if (!name || !name.trim()) return "M";
  return name.trim()[0].toUpperCase();
}

function formatFullDate(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length < 3) return dateStr;
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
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
  return `${d} ${months[m - 1]} ${y}`;
}

export function UkCheckoutWizard({
  initialEmployment = "Self-Employed Professional",
  initialBankBalance = "over_8l",
  initialFunding = "no",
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
  const [activeStage, setActiveStage] = useState("dates");

  // Intermediate loader
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTitle, setTransitionTitle] = useState(
    "Comparing to approved applicants",
  );

  const triggerTransition = (title, nextAction) => {
    setTransitionTitle(title);
    setIsTransitioning(true);
    setTimeout(() => {
      nextAction();
      setIsTransitioning(false);
    }, 1100);
  };

  // -------------------------------------------------------------
  // Step 1: Dates State (Flexible vs Fixed Date)
  // -------------------------------------------------------------
  const [dateType, setDateType] = useState("flexible"); // 'flexible' | 'fixed'
  const [selectedMonth, setSelectedMonth] = useState("January 2027");
  const [selectedDates, setSelectedDates] = useState({
    start: "2027-01-15",
    end: "2027-01-30",
  });
  const [calendarViewDate, setCalendarViewDate] = useState(
    new Date(2027, 0, 1),
  );

  const flexibleMonths = [
    { month: "November", year: "2026" },
    { month: "December", year: "2026" },
    { month: "January", year: "2027" },
    { month: "March", year: "2027" },
    { month: "April", year: "2027" },
    { month: "May", year: "2027" },
    { month: "June", year: "2027" },
    { month: "July", year: "2027" },
    { month: "August", year: "2027" },
    { month: "September", year: "2027" },
    { month: "October", year: "2027" },
  ];

  const handlePrevMonth = () => {
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setCalendarViewDate(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  const month1Data = useMemo(() => {
    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const monthName = calendarViewDate.toLocaleDateString("en-US", {
      month: "long",
    });
    return { year, month, firstDay, totalDays, monthName };
  }, [calendarViewDate]);

  const month2Data = useMemo(() => {
    const nextDate = new Date(
      calendarViewDate.getFullYear(),
      calendarViewDate.getMonth() + 1,
      1,
    );
    const year = nextDate.getFullYear();
    const month = nextDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const monthName = nextDate.toLocaleDateString("en-US", { month: "long" });
    return { year, month, firstDay, totalDays, monthName };
  }, [calendarViewDate]);

  const handleDateClick = (dateStr) => {
    if (!selectedDates.start || (selectedDates.start && selectedDates.end)) {
      setSelectedDates({ start: dateStr, end: null });
    } else if (selectedDates.start && !selectedDates.end) {
      if (dateStr < selectedDates.start) {
        setSelectedDates({ start: dateStr, end: null });
      } else {
        setSelectedDates({ start: selectedDates.start, end: dateStr });
      }
    }
  };

  // -------------------------------------------------------------
  // Step 2: Travelers State (Matches Frames 04s - 21s)
  // -------------------------------------------------------------
  const [primaryTravelerName, setPrimaryTravelerName] = useState("MAX");
  const [additionalTravelers, setAdditionalTravelers] = useState([]);
  const [isTravelerSubmitting, setIsTravelerSubmitting] = useState(false);

  const handleAddTraveler = () => {
    setAdditionalTravelers((prev) => [
      ...prev,
      { id: Date.now(), name: "", avatarBg: "#88B29C" },
    ]);
  };

  const handleRemoveTraveler = (id) => {
    setAdditionalTravelers((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUpdateAdditionalTravelerName = (id, name) => {
    setAdditionalTravelers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name } : t)),
    );
  };

  const totalTravelersCount = 1 + additionalTravelers.length;

  const handleContinueTravelers = () => {
    setIsTravelerSubmitting(true);
    setTimeout(() => {
      setIsTravelerSubmitting(false);
      setActiveStage("profile");
    }, 700);
  };

  // -------------------------------------------------------------
  // Step 3: Profile State & Questions Modal (Matches Frames 22s - 68s)
  // -------------------------------------------------------------
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileModalStep, setProfileModalStep] = useState(1);
  const [professionSearch, setProfessionSearch] = useState("");
  const [isProfileSaved, setIsProfileSaved] = useState(false);
  const [isProfileSaving, setIsProfileSaving] = useState(false);

  const [profileData, setProfileData] = useState({
    profession: "Self-Employed Professional",
    additionalIncome: "Yes",
    visaRejected: "No",
    maritalStatus: "Married",
    visitedUK: "Yes",
  });

  const professionOptions = [
    { label: "Salaried Employee", icon: User },
    { label: "Part-Time Employee", icon: User },
    { label: "Govt. / PSU Employee", icon: User },
    { label: "Defence Personnel", icon: User },
    { label: "Business Owner", icon: Store },
    { label: "Self-Employed Professional", icon: User },
    { label: "Sole Proprietor", icon: User },
    { label: "Independent Consultant", icon: User },
    { label: "Student", icon: GraduationCap },
    { label: "Retired", icon: User },
    { label: "Homemaker", icon: Home },
    { label: "Unemployed / Other", icon: Briefcase },
  ];

  const filteredProfessions = professionOptions.filter((p) =>
    p.label.toLowerCase().includes(professionSearch.toLowerCase().trim()),
  );

  // Profile Modal Question Handlers
  const handleSelectProfession = (prof) => {
    setProfileData((prev) => ({ ...prev, profession: prof }));
    setTimeout(() => {
      setProfileModalStep(2);
    }, 200);
  };

  const handleSelectAdditionalIncome = (ans) => {
    setProfileData((prev) => ({ ...prev, additionalIncome: ans }));
    setTimeout(() => {
      setProfileModalStep(3);
    }, 200);
  };

  const handleSelectVisaRejected = (ans) => {
    setProfileData((prev) => ({ ...prev, visaRejected: ans }));
    setTimeout(() => {
      setProfileModalStep(4);
    }, 200);
  };

  const handleSelectMaritalStatus = (status) => {
    setProfileData((prev) => ({ ...prev, maritalStatus: status }));
    setTimeout(() => {
      setProfileModalStep(5);
    }, 200);
  };

  const handleSelectVisitedUK = (ans) => {
    setProfileData((prev) => ({ ...prev, visitedUK: ans }));
    setIsProfileSaving(true);
    setTimeout(() => {
      setIsProfileSaving(false);
      setIsProfileSaved(true);
      setShowProfileModal(false);
    }, 800);
  };

  // -------------------------------------------------------------
  // Step 4: Sponsor State (25%)
  // -------------------------------------------------------------
  const [sponsorType, setSponsorType] = useState("self"); // 'self' | 'other'
  const [sponsorDetails, setSponsorDetails] = useState({
    name: "Family Sponsor",
    relationship: "Parent",
    profession: "Business Owner",
  });

  // -------------------------------------------------------------
  // Step 5: Documents State (38%)
  // -------------------------------------------------------------
  const [uploadedDocs, setUploadedDocs] = useState({
    passport_front: false,
    passport_back: false,
    photo: false,
    bank_statement: false,
    profession_proof: false,
    additional_income_proof: false,
    marriage_cert: false,
    uk_visa_copy: false,
  });

  const [docFiles, setDocFiles] = useState({});
  const [uploadingDocKey, setUploadingDocKey] = useState(null);
  const [showPhoneQrModal, setShowPhoneQrModal] = useState(false);
  const [showPassportModal, setShowPassportModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fileInputRef = useRef(null);
  const [activeUploadDocKey, setActiveUploadDocKey] = useState(null);

  const handleTriggerUpload = (docKey) => {
    setActiveUploadDocKey(docKey);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !activeUploadDocKey) return;

    setUploadingDocKey(activeUploadDocKey);
    try {
      const uploadRes = await documentsApi.uploadDocument(
        file,
        activeUploadDocKey,
      );
      setDocFiles((prev) => ({
        ...prev,
        [activeUploadDocKey]: {
          name: file.name,
          size: (file.size / 1024).toFixed(0) + " KB",
          url: uploadRes.file_url || null,
        },
      }));
      setUploadedDocs((prev) => ({ ...prev, [activeUploadDocKey]: true }));
    } catch (e) {
      const fallbackUrl =
        typeof window !== "undefined" && window.URL
          ? URL.createObjectURL(file)
          : null;
      setDocFiles((prev) => ({
        ...prev,
        [activeUploadDocKey]: {
          name: file.name,
          size: (file.size / 1024).toFixed(0) + " KB",
          url: fallbackUrl,
        },
      }));
      setUploadedDocs((prev) => ({ ...prev, [activeUploadDocKey]: true }));
    } finally {
      setUploadingDocKey(null);
      if (event.target) event.target.value = "";
    }
  };

  const handleRemoveDoc = (docKey, e) => {
    if (e) e.stopPropagation();
    setUploadedDocs((prev) => ({ ...prev, [docKey]: false }));
    setDocFiles((prev) => {
      const copy = { ...prev };
      delete copy[docKey];
      return copy;
    });
  };

  // Dynamic documents checklist tailored to user's UK profile answers
  const requiredDocumentsList = useMemo(() => {
    const list = [
      {
        key: "passport_front",
        title: "Original Passport (Front page)",
        desc: "Clear scan showing photo, name & passport number with at least 6 months validity",
        required: true,
      },
      {
        key: "passport_back",
        title: "Passport (Address & Back page)",
        desc: "Page showing parents, spouse, and permanent residential address",
        required: true,
      },
      {
        key: "photo",
        title: "Passport-size Photograph",
        desc: "Recent color photo (35x45mm) on clean white background, taken within 6 months",
        required: true,
      },
      {
        key: "bank_statement",
        title: "6-Month Bank Account Statements",
        desc: "Official bank statements showing regular cash flow, closing balance with seal & stamp",
        required: true,
      },
    ];

    // Profession specific document
    if (
      profileData.profession.includes("Self-Employed") ||
      profileData.profession.includes("Business")
    ) {
      list.push({
        key: "profession_proof",
        title: "Business Registration / GST / ITR-V",
        desc: "Certificate of incorporation, GST return or ITR acknowledgment of the last 2 years",
        required: true,
      });
    } else if (
      profileData.profession.includes("Salaried") ||
      profileData.profession.includes("Govt")
    ) {
      list.push({
        key: "profession_proof",
        title: "Salary Slips & Employment Letter / NOC",
        desc: "Last 3 months salary slips with official company seal and leave sanction letter",
        required: true,
      });
    }

    // Additional source of income proof
    if (profileData.additionalIncome === "Yes") {
      list.push({
        key: "additional_income_proof",
        title: "Additional Income Proof / Property / Investments",
        desc: "Rental agreement, dividend certificates, mutual funds or fixed deposit receipts",
        required: false,
      });
    }

    // Marriage certificate
    if (profileData.maritalStatus === "Married") {
      list.push({
        key: "marriage_cert",
        title: "Marriage Certificate",
        desc: "Official government marriage certificate proving marital status",
        required: false,
      });
    }

    // Visited UK proof
    if (profileData.visitedUK === "Yes") {
      list.push({
        key: "uk_visa_copy",
        title: "Previous UK Visa Copy / Entry-Exit Stamps",
        desc: "Copy of previous UK standard visitor visa vignette or immigration entry stamps",
        required: false,
      });
    }

    return list;
  }, [profileData]);

  // -------------------------------------------------------------
  // Step 7: Essentials State (63%)
  // -------------------------------------------------------------
  const [essentials, setEssentials] = useState({
    insurance: true,
    prioritySlot: true,
    concierge: true,
  });

  // -------------------------------------------------------------
  // Step 8: VFS / TLScontact Appointment Selection (75%)
  // -------------------------------------------------------------
  const ukVfsCities = [
    "Mumbai (South)",
    "Mumbai (BKC)",
    "New Delhi",
    "Bengaluru",
    "Chennai",
    "Hyderabad",
    "Kolkata",
    "Ahmedabad",
    "Pune",
    "Kochi",
    "Chandigarh",
    "Jalandhar",
    "Jaipur",
    "Goa",
  ];
  const [selectedCity, setSelectedCity] = useState("Mumbai (BKC)");
  const [selectedSlotTime, setSelectedSlotTime] = useState("10:00 AM");
  const [selectedApptDate, setSelectedApptDate] = useState("2027-01-08");

  // -------------------------------------------------------------
  // Step 10: Payment State & Fee Calculation (100%)
  // -------------------------------------------------------------
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [isPaidSuccess, setIsPaidSuccess] = useState(false);
  const handlePaymentSuccessWithFlow = () => {
    setIsPaidSuccess(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('amaravisa_paid_UK', 'true');
    }
    setActiveStage('puzzle_game');
  };
  const [isPhotoFlipping, setIsPhotoFlipping] = useState(false);
  const triggerPayTransition = () => { setIsPhotoFlipping(true); };
  const [bookingRefId, setBookingRefId] = useState("UK-2027-88492");

  const [selectedUkProduct, setSelectedUkProduct] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const stored = sessionStorage.getItem('uk_selected_visa_product');
        if (stored && mounted) {
          setSelectedUkProduct(JSON.parse(stored));
        }
        const { visaProductsApi } = await import('@/lib/api/visaProducts');
        const products = await visaProductsApi.getProductsByCountry('GB');
        if (mounted && Array.isArray(products) && products.length > 0 && !stored) {
          const def = products.find((pr) => (pr.visaType || '').toLowerCase() === 'tourism') || products[0];
          setSelectedUkProduct(def);
        }
      } catch (e) {}
    })();
    return () => { mounted = false; };
  }, []);

  const ukEmbassyFee = selectedUkProduct?.govtFee ?? 18178; // £115 UKVI fee
  const vfsBiometricsFee = 3950;
  const amaraServiceFee = selectedUkProduct?.yourServiceFee ?? 4950;
  const insuranceFee = essentials.insurance ? 1299 : 0;
  const priorityFee = essentials.prioritySlot ? 1999 : 0;
  const conciergeFee = essentials.concierge ? 999 : 0;

  const totalAmount =
    (ukEmbassyFee +
      vfsBiometricsFee +
      amaraServiceFee +
      insuranceFee +
      priorityFee +
      conciergeFee) *
    totalTravelersCount;

  const handleConfirmPayment = async () => {
    setIsPaymentProcessing(true);
    try {
      const draftData = {
        destination: "GB",
        country_code: "GB",
        country_name: "United Kingdom",
        visa_type: "TOURIST",
        travelers_count: totalTravelersCount,
        primary_traveler: primaryTravelerName,
        travel_dates:
          dateType === "flexible" ? { month: selectedMonth } : selectedDates,
        profile: profileData,
        sponsor: { type: sponsorType, ...sponsorDetails },
        vfs_appointment: {
          city: selectedCity,
          date: selectedApptDate,
          time: selectedSlotTime,
        },
        essentials,
        pricing: {
          total: totalAmount,
          currency: "INR",
        },
      };

      await applicationsApi.saveDraft(draftData);
      await applicationsApi.confirmPayment({
        application_id: "UK-APP-" + Date.now(),
        amount: totalAmount,
        currency: "INR",
        payment_method: paymentMethod,
      });
    } catch (e) {
      console.log("Payment API handled gracefully");
    } finally {
      setTimeout(() => {
        setIsPaymentProcessing(false);
        setIsPaidSuccess(true);
      }, 900);
    }
  };

  // -------------------------------------------------------------
  // Navigation Steps List
  // -------------------------------------------------------------
  const navSteps = [
    { id: "dates", label: "Dates", icon: Calendar, percentage: 0 },
    { id: "travelers", label: "Travelers", icon: Users, percentage: 0 },
    { id: "profile", label: "Profile", icon: Smile, percentage: 13 },
    { id: "sponsor", label: "Sponsor", icon: Star, percentage: 25 },
    { id: "documents", label: "Documents", icon: FileText, percentage: 38 },
    { id: "next_steps", label: "Next Steps", icon: Compass, percentage: 50 },
    { id: "essentials", label: "Essentials", icon: Plane, percentage: 63 },
    { id: "appt", label: "Appt", icon: CalendarCheck, percentage: 75 },
    { id: "help", label: "Help", icon: Headphones, percentage: 88 },
    { id: "pay", label: "Pay", icon: ShoppingBag, percentage: 100 },
  ];

  const currentStepConfig =
    navSteps.find((s) => s.id === activeStage) || navSteps[0];
  const currentPercentage = currentStepConfig.percentage;

  const handleBack = () => {
    if (activeStage === "dates") {
      if (onBackToReport) onBackToReport();
    } else if (activeStage === "travelers") {
      setActiveStage("dates");
    } else if (activeStage === "profile") {
      setActiveStage("travelers");
    } else if (activeStage === "sponsor") {
      setActiveStage("profile");
    } else if (activeStage === "documents") {
      setActiveStage("sponsor");
    } else if (activeStage === "next_steps") {
      setActiveStage("documents");
    } else if (activeStage === "essentials") {
      setActiveStage("next_steps");
    } else if (activeStage === "appt") {
      setActiveStage("essentials");
    } else if (activeStage === "help") {
      setActiveStage("appt");
    } else if (activeStage === "pay") {
      setActiveStage("help");
    }
  };

  if (isPhotoFlipping) {
    return (
      <PhotoFlippingLoader
        targetDestination="United Kingdom"
        onComplete={() => {
          setIsPhotoFlipping(false);
          setActiveStage("pay");
        }}
      />
    );
  }

  if (isTransitioning) {
    return <StageTransitionLoader title={transitionTitle} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 flex select-none relative font-sans">
      {/* Hidden File Input for Document Upload */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileUpload}
        accept=".pdf,.jpg,.jpeg,.png"
      />

      {/* ------------------------------------------------------------- */}
      {/* LEFT VERTICAL STEPPER SIDEBAR (Matching Video 00:00 - 01:08) */}
      {/* ------------------------------------------------------------- */}
      <aside className="w-20 sm:w-24 border-r border-slate-100 bg-white shrink-0 min-h-screen flex flex-col items-center py-6 fixed left-0 top-0 bottom-0 z-30">
        {/* Back Button at top */}
        <button
          type="button"
          onClick={handleBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors p-2 rounded-lg cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        {/* Stepper Items */}
        <div className="flex flex-col items-center gap-5 sm:gap-6 mt-8 sm:mt-10 overflow-y-auto max-h-[calc(100vh-120px)] no-scrollbar py-2">
          {navSteps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStage === step.id;
            const isPassed =
              navSteps.findIndex((s) => s.id === step.id) <
              navSteps.findIndex((s) => s.id === activeStage);

            return (
              <div
                key={step.id}
                onClick={() => {
                  if (isPassed) setActiveStage(step.id);
                }}
                className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#585CE5]"
                    : isPassed
                      ? "text-slate-700 hover:text-slate-900"
                      : "text-slate-400"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-indigo-50 text-[#585CE5] shadow-xs"
                      : isPassed
                        ? "bg-slate-50 text-slate-700"
                        : "bg-transparent text-slate-400"
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="text-[10px] font-medium tracking-tight">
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
      <div className="flex-1 pl-20 sm:pl-24 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <header className="w-full pt-4 pb-2 px-6 sm:px-12 flex items-center justify-between">
          <div className="w-10" />

          {/* Progress Indicator matching video */}
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">
              {currentPercentage}% COMPLETED
            </span>
            <div className="w-48 sm:w-64 h-1 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#585CE5] to-[#EC4899] rounded-full"
                animate={{ width: `${currentPercentage}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Top Right Locale / Language Pill */}
          <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#585CE5] flex items-center justify-center text-xs font-bold border border-indigo-100">
            文A
          </div>
        </header>

        {/* ----------------------------------------------------------- */}
        {/* STAGE 1: DATES (Video 00:00 - 00:03)                        */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "dates" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-4 max-w-4xl mx-auto w-full">
            {/* Top Date Mode Selector */}
            <div className="flex flex-col items-center w-full space-y-6">
              <div className="inline-flex p-1 bg-slate-100/90 rounded-full border border-slate-200">
                <button
                  type="button"
                  onClick={() => setDateType("fixed")}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    dateType === "fixed"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Fixed Date
                </button>
                <button
                  type="button"
                  onClick={() => setDateType("flexible")}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    dateType === "flexible"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Flexible Date
                </button>
              </div>

              {/* Flexible Date Notice Banner */}
              {dateType === "flexible" && (
                <div className="w-full max-w-2xl bg-indigo-50/60 border border-indigo-100/80 rounded-2xl p-4 flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-indigo-100 text-[#585CE5] flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                    i
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">
                      Pick the month you are planning to travel
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      We'll deliver your visa before the 4th of the same month.
                      You can edit your dates later too.
                    </p>
                  </div>
                </div>
              )}

              {/* Month Grid for Flexible Date (Matches Video Frame 00s) */}
              {dateType === "flexible" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full max-w-2xl mt-4">
                  {flexibleMonths.map((item) => {
                    const fullLabel = `${item.month} ${item.year}`;
                    const isSelected = selectedMonth === fullLabel;
                    return (
                      <button
                        key={fullLabel}
                        type="button"
                        onClick={() => setSelectedMonth(fullLabel)}
                        className={`p-4 rounded-2xl border transition-all text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? "border-[#585CE5] bg-indigo-50/40 shadow-sm ring-1 ring-[#585CE5]"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <Calendar
                          className={`w-5 h-5 ${
                            isSelected ? "text-[#585CE5]" : "text-slate-500"
                          }`}
                        />
                        <span className="text-sm font-bold text-slate-900">
                          {item.month}
                        </span>
                        <span className="text-xs text-slate-500">
                          {item.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Fixed Date Dual Month Calendar */}
              {dateType === "fixed" && (
                <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl p-6 shadow-xs mt-2">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-slate-900">
                      {month1Data.monthName} {month1Data.year}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-2 rounded-full hover:bg-slate-100 text-slate-600 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
                    <span>Su</span>
                    <span>Mo</span>
                    <span>Tu</span>
                    <span>We</span>
                    <span>Th</span>
                    <span>Fr</span>
                    <span>Sa</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: month1Data.firstDay }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-9" />
                    ))}
                    {Array.from({ length: month1Data.totalDays }).map(
                      (_, i) => {
                        const day = i + 1;
                        const dateStr = `${month1Data.year}-${String(
                          month1Data.month + 1,
                        ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                        const isStart = selectedDates.start === dateStr;
                        const isEnd = selectedDates.end === dateStr;
                        const isInRange =
                          selectedDates.start &&
                          selectedDates.end &&
                          dateStr > selectedDates.start &&
                          dateStr < selectedDates.end;

                        return (
                          <button
                            key={dateStr}
                            type="button"
                            onClick={() => handleDateClick(dateStr)}
                            className={`h-9 rounded-xl text-xs font-medium transition cursor-pointer flex items-center justify-center ${
                              isStart || isEnd
                                ? "bg-[#585CE5] text-white font-bold"
                                : isInRange
                                  ? "bg-indigo-50 text-[#585CE5]"
                                  : "hover:bg-slate-100 text-slate-800"
                            }`}
                          >
                            {day}
                          </button>
                        );
                      },
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions matching Video Frame 00s */}
            <div className="w-full max-w-2xl flex items-center justify-between pt-8 pb-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedMonth("January 2027");
                  setSelectedDates({ start: "2027-01-15", end: "2027-01-30" });
                }}
                className="px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                Reset
              </button>

              <button
                type="button"
                onClick={() => setActiveStage("travelers")}
                className="px-8 py-3 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md active:scale-95 cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 2: TRAVELERS (Video 00:04 - 00:21)                    */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "travelers" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Who's going on this trip to United Kingdom?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                You can add all travelers or continue solo
              </p>

              {/* Traveler Cards Grid */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-8 w-full max-w-3xl">
                {/* Main Traveler Card */}
                <div className="w-64 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col items-center space-y-4 relative">
                  <div className="w-16 h-16 rounded-full bg-[#E28B96] text-white text-xl font-bold flex items-center justify-center shadow-inner">
                    {getAvatarInitial(primaryTravelerName)}
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {primaryTravelerName || "M"}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-100">
                    Main traveler
                  </span>

                  <div className="w-full text-left pt-2">
                    <label className="text-[11px] font-bold text-[#E28B96] block mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={primaryTravelerName}
                      onChange={(e) => setPrimaryTravelerName(e.target.value)}
                      placeholder="Enter traveler's first name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#585CE5] focus:ring-1 focus:ring-[#585CE5]"
                    />
                  </div>
                </div>

                {/* Additional Travelers Cards */}
                {additionalTravelers.map((traveler, idx) => (
                  <div
                    key={traveler.id}
                    className="w-64 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col items-center space-y-4 relative animate-in fade-in zoom-in-95 duration-200"
                  >
                    <div
                      className="w-16 h-16 rounded-full text-white text-xl font-bold flex items-center justify-center shadow-inner"
                      style={{ backgroundColor: traveler.avatarBg }}
                    >
                      {traveler.name ? getAvatarInitial(traveler.name) : "?"}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        Traveler {idx + 2}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTraveler(traveler.id)}
                        className="p-1 rounded-full text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                        title="Remove traveler"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="w-full text-left pt-2">
                      <label className="text-[11px] font-bold text-slate-500 block mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        value={traveler.name}
                        onChange={(e) =>
                          handleUpdateAdditionalTravelerName(
                            traveler.id,
                            e.target.value,
                          )
                        }
                        placeholder="Enter traveler's first name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#585CE5] focus:ring-1 focus:ring-[#585CE5]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Traveler Action Bar (Matches Video Frame 07s & 14s) */}
            <div className="w-full max-w-2xl flex items-center justify-center gap-4 pt-10 pb-4">
              <button
                type="button"
                onClick={handleAddTraveler}
                className="px-6 py-3 rounded-full border border-[#585CE5] text-[#585CE5] hover:bg-indigo-50 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add more travelers
              </button>

              <span className="text-xs text-slate-300 font-bold">| OR |</span>

              <button
                type="button"
                onClick={handleContinueTravelers}
                disabled={isTravelerSubmitting}
                className="px-8 py-3 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md active:scale-95 flex items-center gap-2 cursor-pointer min-w-[200px] justify-center"
              >
                {isTravelerSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <>
                    <span>
                      Continue with {totalTravelersCount} traveler
                      {totalTravelersCount > 1 ? "s" : ""}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 3: PROFILE (Video 00:22 - 00:68)                      */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "profile" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Build traveler profiles
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Build profile for correct document requirements.
              </p>

              {/* Traveler Profile Card */}
              <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col items-center space-y-5 mt-6">
                <div className="w-16 h-16 rounded-full bg-[#E28B96] text-white text-xl font-bold flex items-center justify-center shadow-inner">
                  {getAvatarInitial(primaryTravelerName)}
                </div>

                <div className="text-center">
                  <span className="text-base font-bold text-slate-900 block">
                    {primaryTravelerName || "MAX"}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5 block">
                    {isProfileSaved
                      ? profileData.profession
                      : "Profile details needed for visa eligibility"}
                  </span>
                </div>

                {isProfileSaved ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Profile complete</span>
                  </div>
                ) : (
                  <div className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold border border-amber-100">
                    Profile incomplete
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setProfileModalStep(1);
                    setShowProfileModal(true);
                  }}
                  className="px-6 py-2.5 rounded-full bg-indigo-50 hover:bg-indigo-100 text-[#585CE5] text-xs font-bold transition flex items-center gap-2 cursor-pointer"
                >
                  <Smile className="w-4 h-4" />
                  <span>
                    {isProfileSaved ? "Edit profile" : "Build profile"}
                  </span>
                </button>
              </div>
            </div>

            {/* Bottom Button matching video */}
            <div className="w-full max-w-md pt-8 pb-4">
              <button
                type="button"
                onClick={() => setActiveStage("sponsor")}
                disabled={!isProfileSaved}
                className={`w-full py-3.5 rounded-full text-xs font-bold tracking-wide transition shadow-md ${
                  isProfileSaved
                    ? "bg-slate-900 hover:bg-black text-white cursor-pointer active:scale-95"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Save and continue
              </button>
            </div>

            {/* --------------------------------------------------------- */}
            {/* PROFILE MODAL (Exact match to Frames 25s - 68s)          */}
            {/* --------------------------------------------------------- */}
            <AnimatePresence>
              {showProfileModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto no-scrollbar"
                  >
                    {/* Modal Top Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center">
                          {getAvatarInitial(primaryTravelerName)}
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-[11px] text-slate-400 font-medium">
                            Updating for
                          </span>
                          <span className="text-xs font-bold text-slate-900">
                            {primaryTravelerName || "MAX"}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowProfileModal(false)}
                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Centered Pill Badge */}
                    <div className="flex justify-center mt-4">
                      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-indigo-50 text-[#585CE5] text-xs font-bold">
                        <Smile className="w-4 h-4" />
                        <span>Build profile</span>
                      </div>
                    </div>

                    {/* Question 1: Profession (Video Frames 27s - 32s) */}
                    {profileModalStep === 1 && (
                      <div className="mt-4 text-center">
                        <h3 className="text-xl sm:text-2xl font-serif text-slate-900">
                          What is {primaryTravelerName || "MAX"}'s profession
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Documents required vary basis persona
                        </p>

                        {/* Search Bar */}
                        <div className="relative mt-4 mb-3">
                          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={professionSearch}
                            onChange={(e) =>
                              setProfessionSearch(e.target.value)
                            }
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#585CE5]"
                          />
                        </div>

                        {/* Options Stack */}
                        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                          {filteredProfessions.map((item) => {
                            const Icon = item.icon;
                            const isSelected =
                              profileData.profession === item.label;
                            return (
                              <button
                                key={item.label}
                                type="button"
                                onClick={() =>
                                  handleSelectProfession(item.label)
                                }
                                className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                                  isSelected
                                    ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-7 h-7 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center">
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <span className="text-xs font-bold text-slate-800">
                                    {item.label}
                                  </span>
                                </div>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-[#585CE5]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Question 2: Additional Source of Income (Video Frames 33s - 38s) */}
                    {profileModalStep === 2 && (
                      <div className="mt-4 text-center">
                        <h3 className="text-xl sm:text-2xl font-serif text-slate-900">
                          Do you have an additional source of income?
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Documents required vary basis persona
                        </p>

                        <div className="space-y-3 mt-6">
                          {["Yes", "No"].map((ans) => {
                            const isSelected =
                              profileData.additionalIncome === ans;
                            return (
                              <button
                                key={ans}
                                type="button"
                                onClick={() =>
                                  handleSelectAdditionalIncome(ans)
                                }
                                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                                  isSelected
                                    ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-7 h-7 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center">
                                    <User className="w-4 h-4" />
                                  </div>
                                  <span className="text-sm font-bold text-slate-800">
                                    {ans}
                                  </span>
                                </div>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-[#585CE5]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Question 3: Visa Rejection History (Video Frames 39s - 44s) */}
                    {profileModalStep === 3 && (
                      <div className="mt-4 text-center">
                        <h3 className="text-xl sm:text-2xl font-serif text-slate-900">
                          Have you ever had a visa application rejected for any
                          destination?
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Documents required vary basis persona
                        </p>

                        <div className="space-y-3 mt-6">
                          {["Yes", "No"].map((ans) => {
                            const isSelected = profileData.visaRejected === ans;
                            return (
                              <button
                                key={ans}
                                type="button"
                                onClick={() => handleSelectVisaRejected(ans)}
                                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                                  isSelected
                                    ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-7 h-7 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center">
                                    <User className="w-4 h-4" />
                                  </div>
                                  <span className="text-sm font-bold text-slate-800">
                                    {ans}
                                  </span>
                                </div>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-[#585CE5]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Question 4: Marital Status (Video Frames 45s - 48s) */}
                    {profileModalStep === 4 && (
                      <div className="mt-4 text-center">
                        <h3 className="text-xl sm:text-2xl font-serif text-slate-900">
                          What is {primaryTravelerName || "MAX"}'s marital
                          status?
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Documents required vary basis persona
                        </p>

                        <div className="space-y-2.5 mt-6">
                          {["Single", "Married", "Divorced", "Widowed"].map(
                            (status) => {
                              const isSelected =
                                profileData.maritalStatus === status;
                              return (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() =>
                                    handleSelectMaritalStatus(status)
                                  }
                                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                                    isSelected
                                      ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                      : "border-slate-200 hover:border-slate-300 bg-white"
                                  }`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center">
                                      <User className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-800">
                                      {status}
                                    </span>
                                  </div>
                                  {isSelected && (
                                    <Check className="w-4 h-4 text-[#585CE5]" />
                                  )}
                                </button>
                              );
                            },
                          )}
                        </div>
                      </div>
                    )}

                    {/* Question 5: Prior Travel to UK (Video Frames 49s - 68s) */}
                    {profileModalStep === 5 && (
                      <div className="mt-4 text-center">
                        <h3 className="text-xl sm:text-2xl font-serif text-slate-900">
                          Have you ever been to United Kingdom ?
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Documents required vary basis persona
                        </p>

                        <div className="space-y-3 mt-6">
                          <button
                            type="button"
                            onClick={() => handleSelectVisitedUK("Yes")}
                            className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                              profileData.visitedUK === "Yes"
                                ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                : "border-slate-200 hover:border-slate-300 bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Ticket className="w-5 h-5 text-[#585CE5]" />
                              <span className="text-sm font-bold text-slate-800">
                                Yes
                              </span>
                            </div>
                            {profileData.visitedUK === "Yes" && (
                              <Check className="w-4 h-4 text-[#585CE5]" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectVisitedUK("No")}
                            className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                              profileData.visitedUK === "No"
                                ? "border-[#585CE5] bg-indigo-50/50 shadow-xs ring-1 ring-[#585CE5]"
                                : "border-slate-200 hover:border-slate-300 bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Plane className="w-5 h-5 text-[#585CE5]" />
                              <span className="text-sm font-bold text-slate-800">
                                No
                              </span>
                            </div>
                            {profileData.visitedUK === "No" && (
                              <Check className="w-4 h-4 text-[#585CE5]" />
                            )}
                          </button>
                        </div>

                        {/* Spinner underneath when saving (Matching Video Frame 68s) */}
                        {isProfileSaving && (
                          <div className="flex justify-center mt-6">
                            <Loader2 className="w-6 h-6 animate-spin text-[#585CE5]" />
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 4: SPONSOR (25%)                                      */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "sponsor" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Who will be paying for this trip to United Kingdom?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                UKVI requires clear proof of financial maintenance
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl mt-6">
                <button
                  type="button"
                  onClick={() => setSponsorType("self")}
                  className={`p-6 rounded-3xl border text-left flex flex-col gap-3 transition cursor-pointer ${
                    sponsorType === "self"
                      ? "border-[#585CE5] bg-indigo-50/40 ring-1 ring-[#585CE5]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Self-Funded
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      I am paying for my entire trip expenses from my personal
                      account
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSponsorType("other")}
                  className={`p-6 rounded-3xl border text-left flex flex-col gap-3 transition cursor-pointer ${
                    sponsorType === "other"
                      ? "border-[#585CE5] bg-indigo-50/40 ring-1 ring-[#585CE5]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Sponsored Trip
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      My trip is funded by family, relative, employer or
                      business sponsor
                    </p>
                  </div>
                </button>
              </div>

              {sponsorType === "other" && (
                <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 text-left space-y-4 mt-4 animate-in fade-in duration-200">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Sponsor Information
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">
                        Sponsor Name
                      </label>
                      <input
                        type="text"
                        value={sponsorDetails.name}
                        onChange={(e) =>
                          setSponsorDetails((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">
                        Relationship
                      </label>
                      <input
                        type="text"
                        value={sponsorDetails.relationship}
                        onChange={(e) =>
                          setSponsorDetails((prev) => ({
                            ...prev,
                            relationship: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="w-full max-w-xl pt-8 pb-4">
              <button
                type="button"
                onClick={() => setActiveStage("documents")}
                className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Continue to documents
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 5: DOCUMENTS (38%)                                    */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "documents" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Upload documents for {primaryTravelerName || "MAX"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Customized for your {profileData.profession} profile
              </p>

              {/* Document items list */}
              <div className="w-full max-w-2xl space-y-3 mt-6">
                {requiredDocumentsList.map((doc) => {
                  const isUploaded = uploadedDocs[doc.key];
                  const fileInfo = docFiles[doc.key];
                  const isUploading = uploadingDocKey === doc.key;

                  return (
                    <div
                      key={doc.key}
                      className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between shadow-xs transition hover:border-slate-300"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                            isUploaded
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-indigo-50 text-[#585CE5]"
                          }`}
                        >
                          {isUploaded ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <FileText className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-slate-900">
                              {doc.title}
                            </h4>
                            {doc.required && (
                              <span className="text-[10px] text-rose-500 font-semibold">
                                *Required
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                            {doc.desc}
                          </p>
                          {isUploaded && fileInfo && (
                            <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-1">
                              {fileInfo.name} ({fileInfo.size})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isUploaded ? (
                          <button
                            type="button"
                            onClick={(e) => handleRemoveDoc(doc.key, e)}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                            title="Remove file"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleTriggerUpload(doc.key)}
                            disabled={isUploading}
                            className="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#585CE5] text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                          >
                            {isUploading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <UploadCloud className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {isUploading ? "Uploading..." : "Upload"}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Upload via Phone Card */}
              <div className="w-full max-w-2xl bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-center justify-between mt-4">
                <div className="flex items-center gap-3 text-left">
                  <Smartphone className="w-5 h-5 text-[#585CE5]" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">
                      Upload easily from your phone
                    </h5>
                    <p className="text-[11px] text-slate-500">
                      Scan QR code to take pictures of documents
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPhoneQrModal(true)}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-white transition cursor-pointer"
                >
                  Scan QR
                </button>
              </div>
            </div>

            <div className="w-full max-w-2xl pt-8 pb-4 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Documents can also be uploaded later from your amaravisa
                dashboard
              </span>
              <button
                type="button"
                onClick={() => setActiveStage("next_steps")}
                className="px-8 py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 6: NEXT STEPS (50%)                                   */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "next_steps" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                How amaravisa secures your UK visa
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                100% money back guarantee if your visa is not approved
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mt-8">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 text-left space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    1
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Expert UKVI Review
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Former British High Commission visa experts verify your
                    documentation
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 text-left space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    2
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">
                    VFS Slot Booking
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    We secure your preferred biometric appointment slot at your
                    nearest center
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 text-left space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    3
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Visa Delivery
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Your passport with UK visa vignette delivered right to your
                    doorstep
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-2xl pt-8 pb-4">
              <button
                type="button"
                onClick={() => setActiveStage("essentials")}
                className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Proceed to travel essentials
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 7: ESSENTIALS (63%)                                   */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "essentials" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Recommended UK travel essentials
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Enhance your trip peace of mind and speed up appointment booking
              </p>

              <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 space-y-3 mt-6 text-left">
                <b>
                  Get ready for the absolute thrill of your life ! Coming
                  Soon....
                </b>
                {/* Insurance Card */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({
                      ...prev,
                      insurance: !prev.insurance,
                    }))
                  }
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                    essentials.insurance
                      ? "border-[#585CE5] bg-indigo-50/30"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <HeartPulse className="w-5 h-5 text-rose-500" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">
                        UK Comprehensive Travel Insurance ($50k coverage)
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Covers medical emergencies, baggage loss & cancellations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-900">
                      ₹1,299
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center ${
                        essentials.insurance
                          ? "bg-[#585CE5] text-white"
                          : "border border-slate-300"
                      }`}
                    >
                      {essentials.insurance && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>
                </div> */}

                {/* Priority Appointment Card */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({
                      ...prev,
                      prioritySlot: !prev.prioritySlot,
                    }))
                  }
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                    essentials.prioritySlot
                      ? "border-[#585CE5] bg-indigo-50/30"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="w-5 h-5 text-amber-500" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">
                        Priority Appointment Slot Lock
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Guarantees next-day appointment booking at your
                        preferred VFS centre
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-900">
                      ₹1,999
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center ${
                        essentials.prioritySlot
                          ? "bg-[#585CE5] text-white"
                          : "border border-slate-300"
                      }`}
                    >
                      {essentials.prioritySlot && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>
                </div> */}

                {/* Concierge Card */}
                {/* <div
                  onClick={() =>
                    setEssentials((prev) => ({
                      ...prev,
                      concierge: !prev.concierge,
                    }))
                  }
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                    essentials.concierge
                      ? "border-[#585CE5] bg-indigo-50/30"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Headphones className="w-5 h-5 text-indigo-500" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">
                        Dedicated 24/7 UK Visa Concierge
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Personal case officer handles your entire form filling &
                        appointment
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-900">
                      ₹999
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center ${
                        essentials.concierge
                          ? "bg-[#585CE5] text-white"
                          : "border border-slate-300"
                      }`}
                    >
                      {essentials.concierge && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>
                </div> */}
              </div>
            </div>

            <div className="w-full max-w-xl pt-8 pb-4">
              <button
                type="button"
                onClick={() => setActiveStage("appt")}
                className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Continue to appointment booking
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 8: APPOINTMENT SELECTION (75%)                        */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "appt" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Select your UK visa biometric center
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                19 official VFS Global UK Visa Application Centers across India
              </p>

              <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 shadow-xs text-left space-y-5 mt-6">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Select City / Center
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ukVfsCities.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedCity(city)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition cursor-pointer ${
                          selectedCity === city
                            ? "border-[#585CE5] bg-indigo-50/50 text-[#585CE5] ring-1 ring-[#585CE5]"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {[
                      "09:00 AM",
                      "10:00 AM",
                      "11:30 AM",
                      "01:00 PM",
                      "02:30 PM",
                      "04:00 PM",
                    ].map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedSlotTime(time)}
                        className={`p-2 rounded-xl border text-xs font-semibold text-center transition cursor-pointer ${
                          selectedSlotTime === time
                            ? "border-[#585CE5] bg-indigo-50/50 text-[#585CE5] ring-1 ring-[#585CE5]"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-xl pt-8 pb-4">
              <button
                type="button"
                onClick={triggerPayTransition}
                className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Proceed to fee checkout
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 9: HELP & ADVISORY (88%)                              */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "help" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            <div className="w-full flex flex-col items-center text-center space-y-2 mt-4">
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight">
                Need guidance before paying?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Our UKVI accredited immigration consultants are ready to assist
                you
              </p>

              <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 shadow-xs text-left space-y-4 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center font-bold">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Direct WhatsApp & Phone Consultation
                    </h4>
                    <p className="text-xs text-slate-500">
                      Average response time: 2 minutes
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Have questions about your bank maintenance, previous travel
                    records, or spouse documentation? Our senior UK visa case
                    managers review every single detail before submission.
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-xl pt-8 pb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveStage("appt")}
                className="px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                Back to Appt
              </button>

              <button
                type="button"
                onClick={triggerPayTransition}
                className="px-8 py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer active:scale-95"
              >
                Continue to payment
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------- */}
        {/* STAGE 10: PAY (100%) & CONFIRMATION                         */}
        {/* ----------------------------------------------------------- */}
        {activeStage === "pay" && (
          <div className="flex-1 flex flex-col items-center justify-between px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
            {!isPaidSuccess ? (
              <ModernPaymentStage
                destinationName="United Kingdom"
                visaTypeName={selectedUkProduct?.visaType || "UK Standard Visitor Visa (6 Months)"}
                lengthOfStay="180 days"
                initialDates={{
                  start: '21 Nov, 2026',
                  end: '21 May, 2027',
                }}
                initialTravelersCount={totalTravelersCount}
                travelerNames={[primaryTravelerName, ...additionalTravelers.map((t) => t.name)]}
                baseVisaFee={ukEmbassyFee}
                brandFee={amaraServiceFee}
                gstFee={0}
                initialInsurancePrice={504}
                hasEssentialsFromStage={essentials.insurance}
                onPaymentSuccess={handlePaymentSuccessWithFlow}
              />
            ) : (
              /* Success / Confirmation Screen */
              <div className="w-full max-w-xl flex flex-col items-center text-center space-y-5 my-auto animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    Application Confirmed
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-slate-900 tracking-tight mt-3">
                    UK Standard Visitor Visa Application Initiated!
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Booking Reference ID:{" "}
                    <span className="font-mono font-bold text-slate-900">
                      {bookingRefId}
                    </span>
                  </p>
                </div>

                <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 text-left space-y-3 shadow-xs">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Main Traveler</span>
                    <span className="font-bold text-slate-900">
                      {primaryTravelerName || "MAX"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Target Travel Date</span>
                    <span className="font-bold text-slate-900">
                      {selectedMonth}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">
                      Selected Biometrics Center
                    </span>
                    <span className="font-bold text-slate-900">
                      {selectedCity}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">
                      Guaranteed Decision Delivery
                    </span>
                    <span className="font-bold text-emerald-600">
                      Before 4th of travel month
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined")
                        window.location.href = "/uk";
                    }}
                    className="flex-1 py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold tracking-wide transition shadow-md cursor-pointer"
                  >
                    Return to UK Visa Portal
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Expert Pill (Bottom-Right) matching Video */}
      <PassportUploadVerificationModal
        isOpen={showPassportModal}
        onClose={() => setShowPassportModal(false)}
        travelerName={primaryTravelerName || 'BHARGAV DINESHBHAI'}
        destinationName="United Kingdom"
        onComplete={handlePassportVerified}
      />
      <UkFloatingExpert />

      {/* Phone QR Upload Modal */}
      {showPhoneQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowPhoneQrModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center mx-auto">
              <QrCode className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                Upload from Mobile
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Scan this QR code with your phone camera to take pictures of
                your documents
              </p>
            </div>

            {/* Simulated QR Code Box */}
            <div className="w-48 h-48 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl mx-auto flex flex-col items-center justify-center p-3">
              <QrCode className="w-32 h-32 text-slate-800" />
              <span className="text-[10px] text-slate-500 mt-1">
                Point your phone camera here
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2000);
              }}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>
                {copiedLink ? "Link copied!" : "Copy mobile upload link"}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
