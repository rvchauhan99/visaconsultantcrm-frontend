'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, User, Building, CheckCircle2, Receipt, Phone, MessageSquare, ChevronDown, Check } from 'lucide-react';
import { FeeBreakdownModal } from './CanadaModals';
import { useCountryVisaVariants } from '@/hooks/useCountryVisaVariants';

export function CanadaStickyCard({ onStartApplication }) {
  const [travellers, setTravellers] = useState(1);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const { variants, defaultVariant } = useCountryVisaVariants('CA');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isVariantOpen, setIsVariantOpen] = useState(false);
  const [fees, setFees] = useState({
    govt: 12400,
    service: 7500,
  });

  useEffect(() => {
    if (defaultVariant) {
      setSelectedVariant(defaultVariant);
      setFees({
        govt: Number(defaultVariant.govtFee) || 12400,
        service: Number(defaultVariant.yourServiceFee) || 7500,
      });
      try {
        sessionStorage.setItem('ca_selected_visa_product', JSON.stringify(defaultVariant));
      } catch (e) {}
    }
  }, [defaultVariant]);

  const handleSelectVariant = (v) => {
    setSelectedVariant(v);
    setIsVariantOpen(false);
    setFees({
      govt: Number(v.govtFee) || 12400,
      service: Number(v.yourServiceFee) || 7500,
    });
    try {
      sessionStorage.setItem('ca_selected_visa_product', JSON.stringify(v));
    } catch (e) {}
  };

  const GOVT_FEE_PER_PERSON = fees.govt;
  const AMARA_FEE_PER_PERSON = fees.service;
  const TOTAL_PER_PERSON = GOVT_FEE_PER_PERSON + AMARA_FEE_PER_PERSON;

  const totalGovt = GOVT_FEE_PER_PERSON * travellers;
  const totalAmara = AMARA_FEE_PER_PERSON * travellers;
  const grandTotal = TOTAL_PER_PERSON * travellers;

  const handleDecrease = () => {
    if (travellers > 1) setTravellers(travellers - 1);
  };

  const handleIncrease = () => {
    if (travellers < 10) setTravellers(travellers + 1);
  };

  return (
    <>
      <div className="w-full lg:sticky lg:top-24 space-y-4">
        {/* Main Card */}
        <div className="bg-[#EEF2F9] rounded-[26px] p-4 sm:p-5 border border-slate-200/90 shadow-sm">
          {/* Top Guarantee Pill */}
          <div className="flex items-center gap-2 mb-4 px-1">
            <div className="w-5 h-5 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-600">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-800">
              Visa by 22nd Jan, 12:29 am
            </span>
          </div>

          {/* Inner White Box */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm space-y-4">
            {/* Variant / Visa Type Selector (shown when multiple variants exist) */}
            {variants.length > 1 && (
              <div className="relative border-b border-slate-100 pb-3">
                <span className="text-[10.5px] font-semibold text-slate-400 block mb-1">
                  Visa Type
                </span>
                <button
                  type="button"
                  onClick={() => setIsVariantOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-bold text-slate-900 cursor-pointer"
                >
                  <span className="truncate">{selectedVariant?.visaType || 'Select Visa Type'}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${isVariantOpen ? 'rotate-180' : ''}`} />
                </button>
                {isVariantOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white border border-slate-200 rounded-2xl shadow-xl p-1.5 space-y-1 max-h-52 overflow-y-auto">
                    {variants.map((v) => {
                      const isSel = selectedVariant?.variantId === v.variantId;
                      return (
                        <button
                          key={v.variantId || v.visaType}
                          type="button"
                          onClick={() => handleSelectVariant(v)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            isSel ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <span className="truncate">{v.visaType}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono text-[11px] font-bold">
                              ₹{Number(v.totalPerVisa).toLocaleString('en-IN')}
                            </span>
                            {isSel && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Travellers Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-slate-800 font-semibold text-sm">
                <User className="w-4 h-4 text-slate-500" />
                <span>Travellers</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={travellers <= 1}
                  className={`w-7 h-7 rounded-full flex items-center justify-center border text-sm font-bold transition ${
                    travellers <= 1
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer active:scale-95'
                  }`}
                >
                  -
                </button>
                <span className="w-4 text-center font-bold text-slate-900 text-sm">
                  {travellers}
                </span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  disabled={travellers >= 10}
                  className="w-7 h-7 rounded-full flex items-center justify-center border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-bold transition cursor-pointer active:scale-95"
                >
                  +
                </button>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3.5 space-y-3">
              {/* Government Fees Row */}
              <div className="flex items-center justify-between text-sm">
                <div 
                  onClick={() => setShowFeeModal(true)}
                  className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 cursor-pointer group transition"
                  title="Click to view official IRCC fees breakdown"
                >
                  <Building className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition" />
                  <span className="underline decoration-dotted underline-offset-4 font-medium text-[13px]">
                    Government Fees
                  </span>
                </div>
                <span className="font-semibold text-slate-900 text-sm">
                  ₹{totalGovt.toLocaleString('en-IN')}
                </span>
              </div>

              {/* amaravisa Fees Row */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 fill-blue-50" />
                  <span className="font-medium text-[13px]">amaravisa Fees</span>
                </div>
                <span className="font-semibold text-slate-900 text-sm">
                  ₹{totalAmara.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Total Amount Row */}
            <div className="border-t border-slate-100 pt-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
                <Receipt className="w-4 h-4 text-slate-500" />
                <span>Total Amount</span>
              </div>
              <span className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Start Application CTA */}
            <button
              type="button"
              onClick={onStartApplication}
              className="w-full py-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              Start Application
            </button>
          </div>
        </div>

        {/* Have Queries? Section */}
        <div className="px-2 pt-2 flex flex-col sm:flex-row lg:flex-col items-start justify-between gap-3 text-left">
          <div>
            <h4 className="text-xs font-bold text-slate-800">Have Queries?</h4>
            <p className="text-[11px] text-slate-500">Documents, process, price, etc.</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto lg:w-full justify-start">
            {/* WhatsApp Link */}
            <a
              href="https://wa.me/919785252897?text=Hi%20amaravisa,%20I%20have%20queries%20about%20Canada%20Visa%20application"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center hover:bg-emerald-100 transition hover:scale-105 shrink-0"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-600" />
            </a>

            {/* Phone Call Button */}
            <a
              href="tel:+919785252897"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-full border border-indigo-200 bg-white hover:bg-indigo-50/50 text-[#585CE5] text-xs font-semibold shadow-sm transition hover:scale-[1.02]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 97852 52897</span>
            </a>
          </div>
        </div>
      </div>

      <FeeBreakdownModal
        isOpen={showFeeModal}
        onClose={() => setShowFeeModal(false)}
      />
    </>
  );
}
