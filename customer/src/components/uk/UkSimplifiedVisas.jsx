'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkSimplifiedVisas() {
  const destinations = UK_DATA.simplifiedCountries;
  const total = destinations.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-move left smoothly every 1.5 seconds with center card focus and side card half blur
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 1500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const cardWidth = 260; // px
  const cardGap = 20; // px
  const stepSize = cardWidth + cardGap;

  // Tripled list for infinite looping track
  const trackItems = [...destinations, ...destinations, ...destinations];
  const offset = (currentIndex + total) * stepSize;

  return (
    <section id="uk-simplified-visas" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
              <Sparkles className="w-3 h-3 mr-1" />
              Bonus Travel Perks
            </span>
            <span className="text-xs text-slate-400">8 Countries Unlocked</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Simplified Visas with UK Visa
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Holding a valid UK Standard Visitor Visa grants visa-free or visa-on-arrival entry to 8 international destinations.
          </p>
        </div>

        {/* Navigation arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition shadow-xs active:scale-95"
            aria-label="Previous destination"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition shadow-xs active:scale-95"
            aria-label="Next destination"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Smooth Carousel Container */}
      <div
        className="relative w-full overflow-hidden py-4 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Foggy Blur */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-30 pointer-events-none" />

        {/* Right Foggy Blur */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-30 pointer-events-none" />

        {/* Carousel Track */}
        <div className="w-full flex justify-center">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              gap: `${cardGap}px`,
              transform: `translateX(calc(50% - ${offset + cardWidth / 2}px))`,
            }}
          >
            {trackItems.map((dest, idx) => {
              const virtualIndex = idx - total;
              const isCenter = virtualIndex === currentIndex;

              return (
                <div
                  key={`${dest.country}-${idx}`}
                  style={{ width: `${cardWidth}px` }}
                  className={`shrink-0 rounded-3xl overflow-hidden bg-white border border-slate-200/90 flex flex-col transition-all duration-700 ease-out ${
                    isCenter
                      ? 'opacity-100 scale-100 blur-0 shadow-xl z-20 ring-2 ring-[#585CE5]/25'
                      : 'opacity-40 scale-95 blur-[2.5px] shadow-xs z-10'
                  }`}
                >
                  {/* Photo Container */}
                  <div className="relative w-full h-56 sm:h-60 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.country}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    {/* Benefit Badge */}
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-md text-slate-900 text-xs font-extrabold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] uppercase font-black tracking-wider text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded">
                        {dest.badge}
                      </span>
                    </div>

                    {/* Country Name */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-xl font-extrabold text-white tracking-tight drop-shadow-md">
                        {dest.country}
                      </h3>
                      <span className="text-xs text-white/80 font-medium">
                        {dest.type}
                      </span>
                    </div>
                  </div>

                  {/* Card Description Footer */}
                  <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Enter {dest.country} without separate visa procedures with your active UK visa.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
