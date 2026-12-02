'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Calendar,
  Users,
  Check,
  Plus,
  Minus,
  X,
  CreditCard,
  QrCode,
  Building2,
  ChevronRight,
  ChevronDown,
  Gift,
  ArrowLeft,
  Upload,
  RefreshCw,
  Clock,
  Sparkles,
  CheckCircle2,
  Lock,
  Pencil,
  Plane,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function ModernPaymentStage({
  destinationName = 'Australia',
  visaTypeName = 'Tourist Visa',
  lengthOfStay = '30 days',
  initialDates = { start: '21 Nov, 2026', end: '21 Feb, 2027' },
  initialTravelersCount = 1,
  travelerNames = ['BHARGAV DINESHBHAI'],
  baseVisaFee = 5450,
  brandFee = 1250,
  gstFee = 225,
  initialInsurancePrice = 504,
  hasEssentialsFromStage = false,
  onPaymentSuccess,
}) {
  // 1. Dates & Travelers State
  const [stayLength, setStayLength] = useState(lengthOfStay);
  const [dates, setDates] = useState(initialDates);
  const [travelersCount, setTravelersCount] = useState(initialTravelersCount);
  const [travelersList, setTravelersList] = useState(travelerNames);

  // Modals for editing dates & travelers
  const [showDatesModal, setShowDatesModal] = useState(false);
  const [showTravelersModal, setShowTravelersModal] = useState(false);
  const [newTravelerName, setNewTravelerName] = useState('');

  // 2. Insurance / Essentials State
  const [hasInsurance, setHasInsurance] = useState(hasEssentialsFromStage);
  const [insuranceDays, setInsuranceDays] = useState(7);
  const [showInsuranceModal, setShowInsuranceModal] = useState(false);

  // 3. Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // 4. Payment Popups State
  // modalStep: null | 'methods' | 'upi_qr' | 'success'
  const [paymentModalStep, setPaymentModalStep] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState('upi_qr'); // 'upi_qr' | 'card' | 'netbanking'

  // 5. UPI QR Code State & Custom Update Option
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [showQrUpdateModal, setShowQrUpdateModal] = useState(false);
  const [customQrInput, setCustomQrInput] = useState('');
  const [qrTimer, setQrTimer] = useState(600); // 10 minutes in seconds
  const qrFileInputRef = useRef(null);

  // Load custom QR code from localStorage if previously updated
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedQr = localStorage.getItem('amaravisa_custom_qr');
      if (savedQr) {
        setQrCodeUrl(savedQr);
      } else {
        // High quality default SVG QR for amaravisa UPI payments
        setQrCodeUrl(
          'https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=upi%3A%2F%2Fpay%3Fpa%3Damaravisa%40icici%26pn%3DAmaravisa%2520India%2520Private%2520Limited%26cu%3DINR'
        );
      }
    }
  }, []);

  // Timer countdown for UPI QR
  useEffect(() => {
    if (paymentModalStep !== 'upi_qr') return;
    setQrTimer(600);
    const interval = setInterval(() => {
      setQrTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [paymentModalStep]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Fees calculation
  const insurancePricePerPerson = hasInsurance ? initialInsurancePrice * (insuranceDays / 7) : 0;
  const totalVisaFees = baseVisaFee * travelersCount;
  const totalBrandFees = brandFee * travelersCount;
  const totalGst = gstFee * travelersCount;
  const totalInsurance = Math.round(insurancePricePerPerson * travelersCount);
  const discountAmount = appliedCoupon ? 500 : 0;
  const grandTotal = Math.max(0, totalVisaFees + totalBrandFees + totalGst + totalInsurance - discountAmount);

  // Apply Coupon
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (couponCode.trim().toUpperCase() === 'AMARA500' || couponCode.trim().toUpperCase() === 'VISA500') {
      setAppliedCoupon(couponCode.trim().toUpperCase());
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try VISA500');
    }
  };

  // QR Code Image File Upload
  const handleCustomQrFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setQrCodeUrl(result);
      if (typeof window !== 'undefined') {
        localStorage.setItem('amaravisa_custom_qr', result);
      }
      setShowQrUpdateModal(false);
    };
    reader.readAsDataURL(file);
  };

  const handleCustomQrUrlSubmit = (e) => {
    e.preventDefault();
    if (!customQrInput.trim()) return;
    setQrCodeUrl(customQrInput.trim());
    if (typeof window !== 'undefined') {
      localStorage.setItem('amaravisa_custom_qr', customQrInput.trim());
    }
    setShowQrUpdateModal(false);
    setCustomQrInput('');
  };

  const handleResetDefaultQr = () => {
    const defaultUrl =
      'https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=upi%3A%2F%2Fpay%3Fpa%3Damaravisa%40icici%26pn%3DAmaravisa%2520India%2520Private%2520Limited%26cu%3DINR';
    setQrCodeUrl(defaultUrl);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('amaravisa_custom_qr');
    }
    setShowQrUpdateModal(false);
  };

  // Trigger Complete Payment
  const handleSimulatePaymentSuccess = () => {
    setPaymentModalStep(null);
    if (onPaymentSuccess) {
      onPaymentSuccess({
        amount: grandTotal,
        travelersCount,
        hasInsurance,
        destination: destinationName,
      });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 text-slate-900">
      {/* ============================================================ */}
      {/* 1. TOP HEADER & DELIVERY DATE                                */}
      {/* ============================================================ */}
      <div className="text-center space-y-1 mb-7">
        <p className="text-xs sm:text-sm font-medium text-slate-500">
          Get your {destinationName} Visa by
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900 tracking-tight">
          19 November, 2026
        </h1>
      </div>

      {/* ============================================================ */}
      {/* 2. TRIP METADATA STRIP (Length, Dates, Travelers)            */}
      {/* ============================================================ */}
      <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 sm:p-4 mb-9 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Length of stay */}
        <div className="flex flex-col text-left pl-2">
          <span className="text-[11px] text-slate-400 font-medium">Length of Stay</span>
          <span className="font-bold text-slate-800">{stayLength}</span>
        </div>

        <div className="h-8 w-px bg-slate-200 hidden sm:block" />

        {/* Valid from -> Valid till (Editable) */}
        <button
          type="button"
          onClick={() => setShowDatesModal(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition cursor-pointer text-left group"
          title="Click to change travel dates"
        >
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400 font-medium">Valid from</span>
            <span className="font-bold text-slate-800">{dates.start}</span>
          </div>
          <Plane className="w-3.5 h-3.5 text-[#5057ea] mx-1 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400 font-medium">Valid Till</span>
            <span className="font-bold text-slate-800">{dates.end}</span>
          </div>
          <Pencil className="w-3 h-3 text-slate-400 group-hover:text-[#5057ea] ml-1 shrink-0" />
        </button>

        <div className="h-8 w-px bg-slate-200 hidden sm:block" />

        {/* Travelers Count (Editable) */}
        <button
          type="button"
          onClick={() => setShowTravelersModal(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition cursor-pointer text-left group pr-2"
          title="Click to update travelers"
        >
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400 font-medium">No. of Travelers</span>
            <span className="font-bold text-slate-800 flex items-center gap-1">
              {travelersCount}
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800" />
            </span>
          </div>
        </button>
      </div>

      {/* ============================================================ */}
      {/* 3. TWO COLUMN MAIN CONTENT                                   */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ------------------------------------------------------------ */}
        {/* LEFT COLUMN: UPGRADE YOUR TRIP (INSURANCE / ESSENTIALS)       */}
        {/* ------------------------------------------------------------ */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 text-left">
            Upgrade your trip
          </h2>

          {/* Travel Coverage Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-5 sm:p-6 text-left relative overflow-hidden transition hover:shadow-md">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-[#5057ea] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    $50,000 Travel Coverage
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Baggage loss <span className="text-slate-300">|</span> flight delay <span className="text-slate-300">|</span>{' '}
                    <button
                      type="button"
                      onClick={() => setShowInsuranceModal(true)}
                      className="text-[#5057ea] font-semibold hover:underline cursor-pointer"
                    >
                      more
                    </button>
                  </p>
                </div>
              </div>

              {/* Price & Toggle Button */}
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-base font-bold text-slate-900">
                  ₹{initialInsurancePrice}
                </span>
                <button
                  type="button"
                  onClick={() => setHasInsurance((prev) => !prev)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                    hasInsurance
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'bg-[#5057ea] text-white hover:bg-indigo-700'
                  }`}
                  title={hasInsurance ? 'Remove Coverage' : 'Add Coverage'}
                >
                  {hasInsurance ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[3]" />
                  )}
                </button>
              </div>
            </div>

            {/* Travel Coverage Date Interval Bar */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Valid from {dates.start}</span>
              </div>
              <Plane className="w-3.5 h-3.5 text-slate-400" />
              <div className="font-medium">
                <span>Valid Till 27 Nov, 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* RIGHT COLUMN: PRICE BREAKDOWN & PAY NOW CARD                 */}
        {/* ------------------------------------------------------------ */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-200/50 p-6 sm:p-7 text-left space-y-6">
            {/* Header / Big Price */}
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                You Pay Now
              </p>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                ₹{grandTotal.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Fee Breakdown List */}
            <div className="space-y-3 pb-5 border-b border-slate-100 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Visa Fees</span>
                <span className="font-semibold text-slate-900">
                  ₹{totalVisaFees.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span className="flex items-center gap-1">
                  amaravisa Fees <ChevronDown className="w-3 h-3 text-slate-400" />
                </span>
                <span className="font-semibold text-slate-900">
                  ₹{totalBrandFees.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>GST</span>
                <span className="font-semibold text-slate-900">
                  ₹{totalGst.toLocaleString('en-IN')}
                </span>
              </div>

              {hasInsurance && (
                <div className="flex justify-between text-emerald-700">
                  <span>Travel Coverage ({insuranceDays} days)</span>
                  <span className="font-semibold">
                    +₹{totalInsurance.toLocaleString('en-IN')}
                  </span>
                </div>
              )}

              {appliedCoupon && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Coupon Discount ({appliedCoupon})</span>
                  <span>-₹500</span>
                </div>
              )}
            </div>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="space-y-1.5">
              <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-50 border border-slate-200 focus-within:border-[#5057ea] transition">
                <div className="pl-2 text-slate-400">
                  <Gift className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Have a coupon code?"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setCouponError('');
                  }}
                  className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponError && (
                <p className="text-[11px] text-rose-500 font-medium pl-1">{couponError}</p>
              )}
              {appliedCoupon && (
                <p className="text-[11px] text-emerald-600 font-medium pl-1">
                  Coupon applied successfully!
                </p>
              )}
            </form>

            {/* Total Amount Row */}
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-bold text-slate-900">Total Amount</span>
              <span className="text-xl font-extrabold text-slate-900">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Bottom Actions Row: Yellow Pay & Black Pay Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaymentModalStep('methods')}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-[#f59e0b] hover:bg-[#d97706] active:scale-[0.99] text-slate-950 text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 transition cursor-pointer text-center"
              >
                Pay ₹{grandTotal.toLocaleString('en-IN')} to Submit
              </button>

              <button
                type="button"
                onClick={() => setPaymentModalStep('methods')}
                className="py-3.5 px-5 rounded-2xl bg-[#0f172a] hover:bg-black active:scale-[0.99] text-white text-xs sm:text-sm font-bold shadow-md transition cursor-pointer flex items-center gap-2"
                title="Open Payment Methods"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. MODAL: EDIT TRAVEL DATES                                  */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showDatesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-sm w-full text-left space-y-5 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#5057ea]" />
                  Update Travel Dates
                </h3>
                <button
                  type="button"
                  onClick={() => setShowDatesModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Valid From Date
                  </label>
                  <input
                    type="text"
                    value={dates.start}
                    onChange={(e) => setDates({ ...dates, start: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] text-xs font-bold text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Valid Till Date
                  </label>
                  <input
                    type="text"
                    value={dates.end}
                    onChange={(e) => setDates({ ...dates, end: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] text-xs font-bold text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Length of Stay
                  </label>
                  <input
                    type="text"
                    value={stayLength}
                    onChange={(e) => setStayLength(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] text-xs font-bold text-slate-800 outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDatesModal(false)}
                className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
              >
                Save Dates
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 5. MODAL: UPDATE TRAVELERS                                   */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showTravelersModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full text-left space-y-5 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#5057ea]" />
                  Travelers ({travelersCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowTravelersModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Travelers List */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {travelersList.map((name, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-indigo-50 text-[#5057ea] font-bold text-xs flex items-center justify-center">
                        {index + 1}
                      </div>
                      <span className="text-xs font-bold text-slate-800">{name}</span>
                    </div>
                    {travelersList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = travelersList.filter((_, i) => i !== index);
                          setTravelersList(updated);
                          setTravelersCount(updated.length);
                        }}
                        className="text-slate-400 hover:text-rose-600 transition"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Add New Traveler Form */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add traveler name..."
                  value={newTravelerName}
                  onChange={(e) => setNewTravelerName(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 outline-none focus:border-[#5057ea]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newTravelerName.trim()) {
                      const updated = [...travelersList, newTravelerName.trim().toUpperCase()];
                      setTravelersList(updated);
                      setTravelersCount(updated.length);
                      setNewTravelerName('');
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#5057ea] text-white text-xs font-bold hover:bg-indigo-700 transition cursor-pointer"
                >
                  Add
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowTravelersModal(false)}
                className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
              >
                Confirm Travelers
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 6. MODAL: ESSENTIAL BENEFITS LIST POPUP                      */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showInsuranceModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center shadow-2xl border border-slate-100 relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowInsuranceModal(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Shield Icon & Title */}
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#5057ea] flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                $50K Travel Coverage
              </h3>

              {/* Care Partner Badge */}
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 text-[11px] text-slate-700">
                <span className="font-bold text-amber-700">care</span>
                <span>Provided by Care health insurance</span>
                <span className="text-slate-300">|</span>
                <a href="#provider" onClick={(e) => e.preventDefault()} className="text-[#5057ea] hover:underline font-medium">
                  view provider info
                </a>
              </div>

              {/* Date Interval Bar with Duration Modifier */}
              <div className="mt-5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <span>Valid from {dates.start}</span>
                  <Plane className="w-3.5 h-3.5 text-slate-400" />
                  <span>Valid Till 27 Nov, 2026</span>
                </div>
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-slate-200 font-bold text-slate-800 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setInsuranceDays((d) => Math.max(3, d - 1))}
                    className="text-slate-400 hover:text-slate-800 px-1"
                  >
                    -
                  </button>
                  <span>{insuranceDays} days</span>
                  <button
                    type="button"
                    onClick={() => setInsuranceDays((d) => d + 1)}
                    className="text-slate-400 hover:text-slate-800 px-1"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* What's Included Table */}
              <div className="mt-6 text-left">
                <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">
                  <span>What&apos;s Included</span>
                  <span>Amount Insured</span>
                </div>
                <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {[
                    { label: 'Emergency Medical Cover', amount: '$50,000' },
                    { label: 'Loss of Passport', amount: '$300' },
                    { label: 'Loss of Checked in Baggage', amount: '$300' },
                    { label: 'Repatriation of Mortal Remains', amount: '$7,000' },
                    { label: 'Medical Evacuation', amount: '$50,000' },
                    { label: 'Pre-Existing Disease Cover in Life Threatening Medical Condition', amount: '$5,000' },
                  ].map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-bold text-slate-900 shrink-0">{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => {
                    setHasInsurance(true);
                    setShowInsuranceModal(false);
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#047857] hover:bg-[#065f46] text-white font-bold text-sm shadow-md shadow-emerald-700/20 transition cursor-pointer"
                >
                  Add Insurance for {insuranceDays} days
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 7. MODAL: PAYMENT METHODS                                    */}
      {/* ============================================================ */}
      <AnimatePresence>
        {paymentModalStep === 'methods' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.22 }}
              className="bg-white rounded-3xl max-w-sm sm:max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden text-left"
            >
              {/* Blue Header Bar */}
              <div className="bg-[#5057ea] text-white px-6 py-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setPaymentModalStep(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <h3 className="text-sm sm:text-base font-bold">Payment Methods</h3>
                <button
                  type="button"
                  onClick={() => setPaymentModalStep(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Brand & Price Strip */}
              <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-black tracking-tight text-slate-900">amaravisa</span>
                  <Plane className="w-3.5 h-3.5 text-[#5057ea]" />
                </div>
                <div className="text-lg font-bold text-slate-900">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Methods List */}
              <div className="p-6 space-y-4">
                {/* Method 1: UPI QR */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    UPI QR
                  </span>
                  <div
                    onClick={() => setSelectedMethod('upi_qr')}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                      selectedMethod === 'upi_qr'
                        ? 'border-[#5057ea] bg-indigo-50/30 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-800">
                        Pay using UPI QR code
                      </span>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedMethod === 'upi_qr'
                          ? 'border-[#5057ea] bg-[#5057ea]'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedMethod === 'upi_qr' && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Method 2: Cards */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Cards
                  </span>
                  <div
                    onClick={() => setSelectedMethod('card')}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                      selectedMethod === 'card'
                        ? 'border-[#5057ea] bg-indigo-50/30 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#5057ea] flex items-center justify-center shrink-0">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-800">
                        Credit / Debit Card
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </div>

                {/* Method 3: Netbanking */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Netbanking
                  </span>
                  <div
                    onClick={() => setSelectedMethod('netbanking')}
                    className={`p-4 rounded-2xl border transition cursor-pointer space-y-3 ${
                      selectedMethod === 'netbanking'
                        ? 'border-[#5057ea] bg-indigo-50/30 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-slate-600">
                      <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#5057ea]">
                        <span className="block text-sky-600 font-extrabold text-xs">SBI</span>
                        <span>SBI</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#5057ea]">
                        <span className="block text-blue-700 font-extrabold text-xs">HDFC</span>
                        <span>HDFC</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#5057ea]">
                        <span className="block text-amber-700 font-extrabold text-xs">ICICI</span>
                        <span>ICICI</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#5057ea]">
                        <span className="block text-rose-700 font-extrabold text-xs">Axis</span>
                        <span>Axis</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[#5057ea] font-semibold hover:underline">
                        Other Banks
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Proceed to Pay Button */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => {
                    if (selectedMethod === 'upi_qr') {
                      setPaymentModalStep('upi_qr');
                    } else {
                      handleSimulatePaymentSuccess();
                    }
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#5057ea] hover:bg-[#434ac9] active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition cursor-pointer"
                >
                  Proceed to Pay
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 8. MODAL: UPI QR CODE SCREEN (With Real-Time Update Option)   */}
      {/* ============================================================ */}
      <AnimatePresence>
        {paymentModalStep === 'upi_qr' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.22 }}
              className="bg-white rounded-3xl max-w-sm sm:max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden text-center relative"
            >
              {/* Blue Header Bar */}
              <div className="bg-[#5057ea] text-white px-6 py-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setPaymentModalStep('methods')}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <h3 className="text-sm sm:text-base font-bold">UPI QR</h3>
                <button
                  type="button"
                  onClick={() => setPaymentModalStep(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* QR Code Container */}
              <div className="p-6 sm:p-7 flex flex-col items-center">
                {/* QR Box with Update Option Button */}
                <div className="relative group p-4 rounded-3xl bg-white border-2 border-slate-100 shadow-md">
                  <img
                    src={qrCodeUrl}
                    alt="UPI Payment QR Code"
                    className="w-56 h-56 rounded-xl object-contain mx-auto"
                  />

                  {/* Option to update QR Code */}
                  <button
                    type="button"
                    onClick={() => setShowQrUpdateModal(true)}
                    className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white text-[10px] font-bold flex items-center gap-1 shadow-md transition cursor-pointer opacity-80 hover:opacity-100"
                    title="Change or upload custom QR Code"
                  >
                    <Pencil className="w-2.5 h-2.5" />
                    <span>Update QR</span>
                  </button>
                </div>

                <p className="text-xs font-bold text-slate-800 mt-4 tracking-wide">
                  Scan QR and Pay
                </p>

                {/* Popular UPI Apps Icons */}
                <div className="flex items-center justify-center gap-2 mt-3">
                  {['PhonePe', 'GPay', 'Paytm', 'BHIM', 'CRED', 'AmazonPay'].map((app, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-[9px] font-bold text-slate-600 shadow-2xs"
                      title={app}
                    >
                      {app.slice(0, 2)}
                    </div>
                  ))}
                </div>

                {/* Instructional Text */}
                <p className="text-xs text-slate-500 mt-4 max-w-xs leading-relaxed">
                  Scan the QR from your mobile using any UPI app such as PhonePe, Google Pay, Paytm, CRED, Amazon Pay, BHIM etc.
                </p>

                {/* Progress / Timer Bar */}
                <div className="w-full mt-6 space-y-2">
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#5057ea]"
                      initial={{ width: '100%' }}
                      animate={{ width: `${(qrTimer / 600) * 100}%` }}
                      transition={{ duration: 1, ease: 'linear' }}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Approve payment within: {formatTimer(qrTimer)}</span>
                  </div>
                </div>

                {/* Confirm / Simulate Button */}
                <div className="w-full mt-6">
                  <button
                    type="button"
                    onClick={handleSimulatePaymentSuccess}
                    className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>I have scanned &amp; completed payment</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* 9. MODAL: UPDATE QR CODE (Admin / User Configurable)          */}
      {/* ============================================================ */}
      <AnimatePresence>
        {showQrUpdateModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-sm w-full text-left space-y-4 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-[#5057ea]" />
                  Update Payment QR Code
                </h3>
                <button
                  type="button"
                  onClick={() => setShowQrUpdateModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                ref={qrFileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleCustomQrFileUpload}
              />

              {/* Upload Image Option */}
              <button
                type="button"
                onClick={() => qrFileInputRef.current?.click()}
                className="w-full py-3 px-4 rounded-xl border border-dashed border-slate-300 hover:border-[#5057ea] bg-slate-50 hover:bg-indigo-50/30 text-xs font-semibold text-slate-700 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#5057ea]" />
                <span>Upload QR Image from Computer</span>
              </button>

              <div className="flex items-center gap-2">
                <div className="h-px bg-slate-200 flex-1" />
                <span className="text-[10px] text-slate-400 font-bold uppercase">Or enter URL</span>
                <div className="h-px bg-slate-200 flex-1" />
              </div>

              {/* URL or UPI string form */}
              <form onSubmit={handleCustomQrUrlSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Paste QR image URL or UPI link..."
                  value={customQrInput}
                  onChange={(e) => setCustomQrInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#5057ea] text-xs font-medium text-slate-800 outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  Save QR Code
                </button>
              </form>

              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResetDefaultQr}
                  className="w-full text-center text-[11px] text-slate-400 hover:text-slate-700 hover:underline cursor-pointer"
                >
                  Reset to Default amaravisa QR
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

