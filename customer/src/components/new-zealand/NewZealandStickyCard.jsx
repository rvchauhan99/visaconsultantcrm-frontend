'use client';

import React, { useState, useEffect } from 'react';
import { Minus, Plus, ShieldCheck, ArrowRight, Landmark, Clock, CreditCard, Phone, MessageSquare, ChevronDown, Check } from 'lucide-react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';
import { useCountryVisaVariants } from '@/hooks/useCountryVisaVariants';

export function NewZealandStickyCard({ onStartApplication }) {
  const [travelers, setTravelers] = useState(1);
  const { pricing } = NEW_ZEALAND_DATA;
  const [livePricing, setLivePricing] = useState(pricing);
  const { variants, defaultVariant } = useCountryVisaVariants('NZ');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isVariantOpen, setIsVariantOpen] = useState(false);

  useEffect(() => {
    if (defaultVariant) {
      setSelectedVariant(defaultVariant);
      setLivePricing((prev) => {
        const govt = Number(defaultVariant.govtFee) || prev.govtFee;
        const service = Number(defaultVariant.yourServiceFee) || prev.serviceFee;
        return {
          ...prev,
          govtFee: govt,
          serviceFee: service,
          totalAmount: govt + service,
        };
      });
      try {
        sessionStorage.setItem('nz_selected_visa_product', JSON.stringify(defaultVariant));
      } catch (e) {}
    }
  }, [defaultVariant]);

  const handleSelectVariant = (v) => {
    setSelectedVariant(v);
    setIsVariantOpen(false);
    setLivePricing((prev) => {
      const govt = Number(v.govtFee) || prev.govtFee;
      const service = Number(v.yourServiceFee) || prev.serviceFee;
      return {
        ...prev,
        govtFee: govt,
        serviceFee: service,
        totalAmount: govt + service,
      };
    });
    try {
      sessionStorage.setItem('nz_selected_visa_product', JSON.stringify(v));
    } catch (e) {}
  };

  const handleIncrement = () => setTravelers((prev) => Math.min(prev + 1, 9));
  const handleDecrement = () => setTravelers((prev) => Math.max(prev - 1, 1));

  const govtFee = livePricing.govtFee * travelers;
  const serviceFee = livePricing.serviceFee * travelers;
  const totalAmount = livePricing.totalAmount * travelers;

  return (
    <div className="w-full bg-[#F5F7FB] border border-[#E4E9F2] rounded-[24px] p-6 shadow-xl transition-all duration-300">
      {/* 1. Guarantee Header Pill */}
      <div className="flex items-center gap-2 mb-6 text-sm font-semibold text-[#3B42C4]">
        <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#3B42C4]" />
        </div>
        <span>{pricing.guaranteeText}</span>
      </div>

      {/* 2. Variant / Visa Type Selector (shown when multiple variants exist) */}
      {variants.length > 1 && (
        <div className="relative py-2 border-b border-slate-200/80 mb-4">
          <span className="text-[11px] font-semibold text-slate-400 block mb-1">
            Visa Type
          </span>
          <button
            type="button"
            onClick={() => setIsVariantOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-900 cursor-pointer"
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
                      isSel ? 'bg-indigo-50 text-[#3B42C4]' : 'hover:bg-slate-50 text-slate-700'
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

      {/* 3. Travellers Counter */}
      <div className="flex items-center justify-between py-2 border-b border-slate-200/80 mb-6">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-base">
          <svg className="w-5 h-5 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Travellers</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDecrement}
            disabled={travelers <= 1}
            className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center transition ${
              travelers <= 1 ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-800 active:scale-95 cursor-pointer'
            }`}
            aria-label="Decrease travelers"
          >
            <Minus className="w-3.5 h-3.5 text-slate-700" />
          </button>
          <span className="w-5 text-center font-bold text-slate-900 text-base">{travelers}</span>
          <button
            onClick={handleIncrement}
            disabled={travelers >= 9}
            className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center transition ${
              travelers >= 9 ? 'opacity-40 cursor-not-allowed' : 'hover:border-slate-800 active:scale-95 cursor-pointer'
            }`}
            aria-label="Increase travelers"
          >
            <Plus className="w-3.5 h-3.5 text-slate-700" />
          </button>
        </div>
      </div>

      {/* 3. Hero Price Banner */}
      <div className="text-center my-6">
        <div className="text-4xl sm:text-[42px] font-black text-slate-900 tracking-tight">
          ₹{govtFee.toLocaleString('en-IN')}
        </div>
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
          TO BE PAID NOW
        </div>
      </div>

      {/* 4. Main CTA Button */}
      <button
        onClick={onStartApplication}
        className="w-full py-4 px-6 rounded-2xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-base shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 mb-6"
      >
        <span>Start Application</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* 5. Fee Breakdown Line Items */}
      <div className="space-y-4 pt-2 pb-5 border-b border-slate-200/80">
        {/* Pay Now (Government Fees) */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-2.5">
            <Landmark className="w-4 h-4 text-slate-700 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Pay Now</div>
              <div className="text-xs text-slate-500 underline decoration-dotted">Government Fees</div>
            </div>
          </div>
          <span className="font-bold text-slate-900 text-sm">
            ₹{govtFee.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Pay on approval (amaravisa Fees) */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-slate-700 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Pay on approval</div>
              <div className="text-xs text-slate-500 underline decoration-dotted">amaravisa Fees</div>
            </div>
          </div>
          <span className="font-bold text-slate-900 text-sm">
            ₹{serviceFee.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Total Amount */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-200">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-4 h-4 text-slate-700 shrink-0" />
            <span className="text-sm font-bold text-slate-900">Total Amount</span>
          </div>
          <span className="font-black text-slate-900 text-base">
            ₹{totalAmount.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* 6. amaravisa Protect Card (Dark Blue Card) */}
      <div className="mt-6 rounded-2xl bg-[#132247] p-4 text-white relative overflow-hidden shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <span className="font-extrabold text-sm tracking-tight">amaravisa Protect</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white">
            Included
          </span>
        </div>

        <div className="space-y-1 text-xs text-slate-200">
          <p>
            If Visa Delayed — <strong className="text-white font-semibold">No amaravisa Fee</strong>
          </p>
          <p>
            If Not Approved — <strong className="text-white font-semibold">100% Refund</strong>
          </p>
          <p className="text-[10.5px] text-slate-400 pt-1 leading-relaxed">
            This includes any visa and appointment fees that is collected
          </p>
        </div>
      </div>

      {/* 7. Have Queries Footer */}
      <div className="mt-6 pt-2">
        <div className="text-xs font-semibold text-slate-900">Have Queries?</div>
        <div className="text-xs text-slate-500 mb-3">Documents, process, price, etc.</div>

        <div className="flex items-center gap-2">
          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919785252897"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-emerald-600 hover:border-emerald-500 hover:bg-emerald-50 transition shrink-0"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          {/* Phone Button */}
          <a
            href="tel:+919785252897"
            className="flex-1 py-2 px-3 rounded-full border border-blue-600 text-blue-600 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-blue-50 transition"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+91 97852 52897</span>
          </a>
        </div>
      </div>
    </div>
  );
}
