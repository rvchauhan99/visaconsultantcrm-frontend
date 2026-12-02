"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  Zap,
  ChevronDown,
  Plus,
  Minus,
  Check,
  MessageSquare,
  Phone,
  Clock,
  User,
  Landmark,
  Shield,
} from "lucide-react";
import { UK_DATA } from "@/data/destinations/uk";
import { formatINR } from "@/lib/utils";
import { useCountryVisaVariants } from "@/hooks/useCountryVisaVariants";

export function UkStickyCard({
  onStartApplication,
  onApply,
  selectedTab = "standard",
  onTabChange,
}) {
  const { pricing } = UK_DATA;
  const [livePricing, setLivePricing] = useState(pricing);
  const [activeTab, setActiveTab] = useState(selectedTab);
  const [travelers, setTravelers] = useState(1);
  const [isValidityOpen, setIsValidityOpen] = useState(false);
  const { variants: ukVisaOptions, defaultVariant } = useCountryVisaVariants("GB");
  const [selectedVisaOption, setSelectedVisaOption] = useState(null);
  const [selectedValidity, setSelectedValidity] =
    useState("Tourism · 180 Days");

  useEffect(() => {
    if (defaultVariant) {
      setSelectedVisaOption(defaultVariant);
      setSelectedValidity(
        defaultVariant.label ||
          defaultVariant.visaType ||
          defaultVariant.title ||
          "180 Days · Multi-entry",
      );
      setLivePricing((prev) => ({
        ...prev,
        standard: {
          ...prev.standard,
          govtFee: defaultVariant.govtFee ?? prev.standard.govtFee,
          serviceFee: defaultVariant.yourServiceFee ?? prev.standard.serviceFee,
        },
      }));
      try {
        sessionStorage.setItem(
          "uk_selected_visa_product",
          JSON.stringify(defaultVariant),
        );
      } catch (e) {}
    }
  }, [defaultVariant]);

  const handleSelectVisaOption = (opt) => {
    setSelectedVisaOption(opt);
    setSelectedValidity(
      opt.label || opt.variants?.[0]?.label || opt.visaType || opt.title,
    );
    setIsValidityOpen(false);
    setLivePricing((prev) => ({
      ...prev,
      standard: {
        ...prev.standard,
        govtFee: opt.govtFee ?? prev.standard.govtFee,
        serviceFee: opt.yourServiceFee ?? prev.standard.serviceFee,
      },
    }));
    try {
      sessionStorage.setItem("uk_selected_visa_product", JSON.stringify(opt));
    } catch (e) {}
  };

  const handleTabSwitch = (tabKey) => {
    setActiveTab(tabKey);
    if (onTabChange) onTabChange(tabKey);
  };

  const currentPlan = livePricing[activeTab] || livePricing.standard;
  const govtFeeTotal = currentPlan.govtFee * travelers;
  const serviceFeeTotal = currentPlan.serviceFee * travelers;
  const totalAmount = govtFeeTotal + serviceFeeTotal;

  const handleApplyClick = () => {
    if (onStartApplication) onStartApplication();
    else if (onApply) onApply();
  };

  return (
    <aside className="w-full max-w-[390px] mx-auto lg:max-w-none space-y-3.5 select-none">
      {/* 1. Risk-Free Visa Banner*/}
      <div className="relative rounded-2xl bg-gradient-to-r from-slate-50 via-indigo-50/50 to-slate-50 border border-slate-200/90 p-3.5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1E1B4B] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Shield className="w-4.5 h-4.5 fill-[#818CF8] text-[#818CF8]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-xs font-black text-slate-900 tracking-tight">
                Risk-Free Visa
              </h4>
              <span className="px-1.5 py-0.2 rounded-full bg-[#1E1B4B] text-white text-[9.5px] font-extrabold uppercase tracking-wide">
                100% Guaranteed
              </span>
            </div>
            <p className="text-[11px] text-slate-600 leading-tight mt-0.5">
              Get approved, or receive 100% of your government fee refunded!
            </p>
          </div>
        </div>
      </div>

      {/* 2. Main Booking Box with Fixed Dimensions & Zero-Shift Tab Switcher */}
      <div className="w-full rounded-[26px] bg-[#EEF2FA] border border-[#D7E0F7] p-2.5 sm:p-3 shadow-md shadow-indigo-950/5">
        {/* PREMIUM DUAL-TAB SWITCHER */}
        {/* Fixed height (44px) so switching tabs NEVER alters card height or width */}
        <div className="w-full h-11 flex items-center gap-1.5 mb-2.5 p-1 rounded-xl bg-[#E2E8F7] border border-[#CBD8F5]/80">
          {/* Tab 1: Standard Processing (24th Nov) */}
          <button
            type="button"
            onClick={() => handleTabSwitch("standard")}
            suppressHydrationWarning={true}
            className={`flex-1 h-full rounded-lg px-2 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "standard"
                ? "bg-white text-[#312E81] shadow-xs border border-white font-extrabold"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
            }`}
          >
            <ShieldCheck
              className={`w-3.5 h-3.5 shrink-0 ${activeTab === "standard" ? "text-[#585CE5]" : "text-slate-400"}`}
            />
            <span className="whitespace-nowrap tracking-tight">
              {activeTab === "standard" ? "Visa by 24 Nov" : "24 Nov"}
            </span>
            {activeTab === "standard" && (
              <span className="text-[9.5px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1 py-0.2 rounded shrink-0">
                22d faster
              </span>
            )}
          </button>

          {/* Tab 2: Express Priority (2nd Nov) */}
          <button
            type="button"
            onClick={() => handleTabSwitch("express")}
            suppressHydrationWarning={true}
            className={`flex-1 h-full rounded-lg px-2 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "express"
                ? "bg-white text-[#312E81] shadow-xs border border-white font-extrabold"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
            }`}
          >
            <Zap
              className={`w-3.5 h-3.5 shrink-0 ${activeTab === "express" ? "text-amber-500 fill-amber-500" : "text-slate-400"}`}
            />
            <span className="whitespace-nowrap tracking-tight">
              {activeTab === "express" ? "Visa by 2 Nov" : "Express (2 Nov)"}
            </span>
            {activeTab === "express" && (
              <span className="text-[9.5px] font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1 py-0.2 rounded shrink-0">
                5-Day
              </span>
            )}
          </button>
        </div>

        {/* Inner Card Body with Fixed Component Heights (Zero Layout Shift) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-2xs space-y-4">
          {/* Visa Type / Validity Row with Fixed Height */}
          <div className="relative h-11 flex flex-col justify-center">
            <span className="text-[10.5px] font-semibold text-slate-400 leading-none mb-1 block">
              {ukVisaOptions.length > 0 ? "Visa Type" : "Validity"}
            </span>
            <button
              type="button"
              onClick={() => setIsValidityOpen(!isValidityOpen)}
              suppressHydrationWarning={true}
              className="w-full flex items-center justify-between text-left py-0.5 text-xs sm:text-sm font-bold text-slate-900 group cursor-pointer"
            >
              <span className="truncate">{selectedValidity}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform shrink-0 ${isValidityOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isValidityOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-40 bg-white border border-slate-200 rounded-2xl shadow-xl p-1.5 space-y-1 max-h-60 overflow-y-auto">
                {ukVisaOptions.length > 0
                  ? ukVisaOptions.map((opt) => {
                      if (process.env.NODE_ENV !== "production") {
                        console.log("Opt  = ", opt);
                      }
                      const label =
                        opt.label ||
                        opt.variants?.[0]?.label ||
                        opt.visaType ||
                        opt.title;
                      const isSel =
                        (selectedVisaOption?.variantId &&
                          selectedVisaOption.variantId === opt.variantId) ||
                        selectedValidity === label;
                      return (
                        <button
                          key={opt.variantId || opt.id || label}
                          type="button"
                          onClick={() => handleSelectVisaOption(opt)}
                          suppressHydrationWarning={true}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            isSel
                              ? "bg-indigo-50 text-[#585CE5]"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <span className="truncate">{label}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono text-[11px] font-bold">
                              {formatINR(opt.totalPerVisa)}
                            </span>
                            {isSel && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })
                  : [
                      "180 Days · Multi-entry",
                      "2 Years · Multi-entry",
                      "5 Years · Multi-entry",
                      "10 Years · Multi-entry",
                    ].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => {
                          setSelectedValidity(v);
                          setIsValidityOpen(false);
                        }}
                        suppressHydrationWarning={true}
                        className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer ${
                          selectedValidity === v
                            ? "bg-indigo-50 text-[#585CE5]"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <span>{v}</span>
                        {selectedValidity === v && (
                          <Check className="w-3.5 h-3.5" />
                        )}
                      </button>
                    ))}
              </div>
            )}
          </div>

          <div className="h-px bg-slate-100" />

          {/* Travellers Selector with Fixed Height */}
          <div className="h-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">
                Travellers
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTravelers((prev) => Math.max(1, prev - 1))}
                disabled={travelers <= 1}
                suppressHydrationWarning={true}
                className="w-7 h-7 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 flex items-center justify-center transition cursor-pointer active:scale-95"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span
                className="w-5 text-center text-xs sm:text-sm font-bold text-slate-900"
                suppressHydrationWarning={true}
              >
                {travelers}
              </span>
              <button
                type="button"
                onClick={() => setTravelers((prev) => Math.min(9, prev + 1))}
                suppressHydrationWarning={true}
                className="w-7 h-7 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Line Item Fees with Smooth Value Transitions */}
          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="h-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Landmark className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold text-slate-700 underline decoration-dotted decoration-slate-300">
                  Government Fees
                </span>
              </div>
              <span className="font-bold text-slate-900 transition-colors duration-200 font-mono">
                {formatINR(govtFeeTotal)}
              </span>
            </div>

            <div className="h-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#585CE5]" />
                <span className="font-semibold text-slate-700 underline decoration-dotted decoration-slate-300">
                  amaravisa Fees
                </span>
              </div>
              <span className="font-bold text-slate-900 transition-colors duration-200 font-mono">
                {formatINR(serviceFeeTotal)}
              </span>
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Total Amount Row with Fixed Height */}
          <div className="h-9 flex items-center justify-between pt-0.5">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">💳</span>
              <span className="text-xs sm:text-sm font-bold text-slate-900">
                Total Amount
              </span>
            </div>
            <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight transition-colors duration-200 font-mono">
              {formatINR(totalAmount)}
            </span>
          </div>

          {/* Primary CTA Button*/}
          <button
            type="button"
            onClick={handleApplyClick}
            suppressHydrationWarning={true}
            className="w-full h-12 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] active:scale-98 text-white font-bold text-sm shadow-md shadow-[#585CE5]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Check Eligibility</span>
          </button>
        </div>
      </div>

      {/* 3. Have Queries Row with WhatsApp & Phone Helpline */}
      <div className="flex items-center justify-between gap-3 px-1 pt-0.5">
        <div>
          <h5 className="text-xs font-bold text-slate-900 leading-tight">
            Have Queries?
          </h5>
          <p className="text-[10.5px] text-slate-500 leading-tight">
            Documents, process, price, etc.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919785252897"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200/90 flex items-center justify-center transition shadow-2xs"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </a>

          {/* Phone Helpline Pill */}
          <a
            href="tel:+919785252897"
            className="px-2.5 py-1.5 rounded-full border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100 text-[#585CE5] text-xs font-bold flex items-center gap-1.5 transition shadow-2xs"
          >
            <Phone className="w-3 h-3" />
            <span>+91 97852 52897</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
