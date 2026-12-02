"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ChevronRight, ChevronLeft, X } from "lucide-react";

const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=2400&q=85",
    title: "Toronto Skyline & Waterfront",
  },
  {
    url: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=2400&q=85",
    title: "Banff National Park & Lake Louise",
  },
  {
    url: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=2400&q=85",
    title: "Vancouver Harbour & Coastal Mountains",
  },
  {
    url: "https://images.unsplash.com/photo-1588733103629-b77afe0425ce?auto=format&fit=crop&w=2400&q=85",
    title: "Niagara Falls, Ontario",
  },
  {
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=85",
    title: "Moraine Lake & Canadian Rockies",
  },
];

// -------------------------------------------------------------
// Canada Departure Calendar Component
// -------------------------------------------------------------
function CanadaDepartureCalendar({
  onProceed,
  onClose,
  earliestDate = { year: 2027, month: 0, day: 22 },
}) {
  // Base month state: monthIndex 0 is January 2027
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date(2027, 0, 1));
  // In 1, February 22nd is selected
  const [selectedDate, setSelectedDate] = useState({ year: 2027, month: 1, day: 22 });

  const month1Year = currentMonthDate.getFullYear();
  const month1Index = currentMonthDate.getMonth();

  const month2Date = new Date(month1Year, month1Index + 1, 1);
  const month2Year = month2Date.getFullYear();
  const month2Index = month2Date.getMonth();

  const handlePrevMonth = () => {
    // Prevent navigating before January 2027
    if (month1Year === 2027 && month1Index <= 0) return;
    setCurrentMonthDate(new Date(month1Year, month1Index - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(month1Year, month1Index + 1, 1));
  };

  const isPrevDisabled = month1Year === 2027 && month1Index <= 0;

  const daysOfWeek = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const renderMonth = (year, monthIndex, isFirstMonth) => {
    const firstDay = new Date(year, monthIndex, 1);
    // Monday start: 0 = Mon, 6 = Sun
    const startDay = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const monthName = firstDay.toLocaleString("en-US", { month: "long" });

    const blanks = Array.from({ length: startDay });
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
      <div className="flex-1 min-w-0">
        {/* Month Header*/}
        <div className="flex items-center justify-between mb-4 px-1">
          {isFirstMonth ? (
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={isPrevDisabled}
              className={`p-1.5 rounded-full transition cursor-pointer ${
                isPrevDisabled
                  ? "opacity-25 cursor-not-allowed text-slate-300"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-8 hidden md:block" />
          )}

          <h3 className="text-sm sm:text-base font-bold text-slate-800 tracking-tight">
            {monthName}, {year}
          </h3>

          {!isFirstMonth ? (
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-8 hidden md:block" />
          )}
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 mb-2 text-center">
          {daysOfWeek.map((day) => (
            <span
              key={day}
              className="text-[11px] sm:text-xs font-semibold text-slate-400 select-none"
            >
              {day}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-y-1 sm:gap-y-1.5 text-center text-xs sm:text-sm">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="h-8 sm:h-9" />
          ))}

          {days.map((day) => {
            const dateObj = new Date(year, monthIndex, day);
            const earliestObj = new Date(
              earliestDate.year,
              earliestDate.month,
              earliestDate.day
            );
            const isPast = dateObj < earliestObj;

            const isSelected =
              selectedDate &&
              selectedDate.year === year &&
              selectedDate.month === monthIndex &&
              selectedDate.day === day;

            return (
              <div
                key={day}
                className="flex items-center justify-center h-8 sm:h-9"
              >
                {isPast ? (
                  <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-slate-300 font-normal select-none cursor-not-allowed">
                    {day}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDate({ year, month: monthIndex, day })
                    }
                    className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-xs sm:text-sm transition-all cursor-pointer ${
                      isSelected
                        ? "bg-slate-200 text-slate-900 font-bold shadow-sm ring-1 ring-slate-300 scale-105"
                        : "text-slate-800 font-medium hover:bg-slate-100"
                    }`}
                  >
                    {day}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-[760px] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-white/60 p-5 sm:p-7 md:p-8 relative">
      {/* Close button to smoothly return to hero text */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        aria-label="Close calendar"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Title*/}
      <h2 className="text-lg sm:text-2xl font-bold text-slate-900 text-center mb-5 sm:mb-6 tracking-tight">
        Select your departure date
      </h2>

      {/* Two-Month Calendar Grid*/}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start relative">
        {/* Month 1: January 2027 */}
        {renderMonth(month1Year, month1Index, true)}

        {/* Thin vertical divider between months */}
        <div className="hidden md:block w-[1px] bg-slate-200/90 self-stretch my-2" />

        {/* Month 2: February 2027 */}
        {renderMonth(month2Year, month2Index, false)}
      </div>

      {/* Proceed Button*/}
      <div className="mt-6 sm:mt-7 flex flex-col items-center">
        <button
          type="button"
          onClick={() => onProceed?.(selectedDate)}
          className="w-full max-w-[280px] py-3 sm:py-3.5 rounded-full bg-[#585CE5] hover:bg-[#474bc9] text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-500/25 active:scale-98 transition flex items-center justify-center cursor-pointer"
        >
          Proceed
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Main Canada Hero Component
// -------------------------------------------------------------
export function CanadaHero({
  guaranteeDate = "22 Jan 2027",
  onCheckDocuments,
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleProceed = (selectedDate) => {
    const el = document.getElementById("documents-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (onCheckDocuments) {
      onCheckDocuments(selectedDate);
    }
  };

  return (
    <section className="w-full max-w-[1240px] mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-4 pb-0 sm:pb-4">
      <div className="relative w-full min-h-[460px] sm:min-h-[500px] md:h-[540px] lg:h-[580px] rounded-none sm:rounded-3xl lg:rounded-[32px] overflow-hidden shadow-2xl select-none group flex items-center justify-center text-center px-4 sm:px-6">
        {/* Rotating 5 Background Images with Smooth Cross-Fade Transition */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.url}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
                isActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105 pointer-events-none"
              }`}
              style={{
                backgroundImage: `url('${slide.url}')`,
              }}
              aria-hidden={!isActive}
            />
          );
        })}

        {/* Ambient Frosted Blur Overlay when Calendar is open */}
        <div
          className={`absolute inset-0 z-20 transition-all duration-500 pointer-events-none ${
            showCalendar
              ? "bg-black/50 backdrop-blur-md"
              : "bg-gradient-to-t from-black/75 via-black/45 to-black/30"
          }`}
        />
        <div className="absolute inset-0 z-20 bg-radial from-transparent via-transparent to-black/60 pointer-events-none" />

        {/* Hero Interactive Content with Smooth Transition */}
        <div className="relative z-30 w-full h-full flex items-center justify-center p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {!showCalendar ? (
              <motion.div
                key="canada-hero-main"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="flex flex-col items-center justify-center max-w-2xl mx-auto space-y-6"
              >
                <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                  Canada Visa for Indians
                </h1>

                {/* Guaranteed Date Pill */}
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium shadow-xl hover:bg-black/50 transition-colors">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    Visa by{" "}
                    <strong className="font-semibold text-white">
                      {guaranteeDate}
                    </strong>
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={() => setShowCalendar(true)}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-semibold text-base shadow-xl hover:shadow-indigo-500/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer group/btn"
                >
                  <span>Check Required Documents</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="canada-hero-calendar"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex justify-center py-2"
              >
                <CanadaDepartureCalendar
                  onProceed={handleProceed}
                  onClose={() => setShowCalendar(false)}
                  earliestDate={{ year: 2027, month: 0, day: 22 }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Caption on Bottom Right */}
        {!showCalendar && (
          <div className="absolute bottom-4 right-6 z-30 text-[11px] sm:text-xs text-white/70 font-medium hidden sm:block drop-shadow">
            {HERO_SLIDES[currentSlide]?.title}
          </div>
        )}
      </div>
    </section>
  );
}
