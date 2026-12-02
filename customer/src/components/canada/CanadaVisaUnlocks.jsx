'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CanadaVisaUnlocks() {
  const destinations = [
    {
      id: 1,
      country: 'South Korea',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80', // Seoul skyline & Namsan Tower
      desc: 'Transit visa-free up to 30 days when flying to/from Canada',
    },
    {
      id: 2,
      country: 'Georgia',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80', // Tbilisi Old Town river
      desc: 'Enter visa-free for up to 90 days with your valid Canada sticker',
    },
    {
      id: 3,
      country: 'Philippines',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80', // Palawan / El Nido lagoon
      desc: '14 days visa-free entry directly at immigration checkpoints',
    },
    {
      id: 4,
      country: 'Mexico',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80', // Cancun Caribbean coastline
      desc: 'Stay up to 180 days visa-free for tourism with valid Canada visa',
    },
    {
      id: 5,
      country: 'Singapore',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80', // Marina Bay Sands skyline
      desc: '96-hour visa-free transit facility (VFTF) on arrival in Singapore',
    },
    {
      id: 6,
      country: 'Costa Rica',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80', // Costa Rica Arenal rainforest
      desc: 'Up to 30 days entry without applying for separate tourist visa',
    },
    {
      id: 7,
      country: 'Panama',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80', // Panama City & Pacific coastline
      desc: 'Up to 30 days visa-free entry for multiple-entry Canada visa holders',
    },
    {
      id: 8,
      country: 'Qatar',
      benefit: 'Visa Free',
      benefitTag: 'FREE',
      image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=800&q=80', // Doha Corniche skyline
      desc: 'Visa waiver on arrival with minimum 30 days valid Canadian visa',
    },
  ];

  // We loop infinitely through the destinations
  const [currentIndex, setCurrentIndex] = useState(1); // Start with Georgia at center
  const [isPaused, setIsPaused] = useState(false);
  const total = destinations.length;

  // Auto-move left smoothly every 1.8 seconds (each transition takes 0.6s)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 1800);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  // Card dimensions for calculation
  const cardWidth = 260; // px
  const cardGap = 20; // px
  const stepSize = cardWidth + cardGap; // 280px

  // Triple the list to create a seamless infinite track
  const trackItems = [...destinations, ...destinations, ...destinations];
  const offset = (currentIndex + total) * stepSize;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Simplified visas with Canada visa
          </h2>
          <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Your Canada visa unlocks several popular destinations.
          </p>
        </div>

        {/* Manual Navigation Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition shadow-sm active:scale-95"
            aria-label="Previous destination"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition shadow-sm active:scale-95"
            aria-label="Next destination"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel Viewport Container */}
      <div
        className="relative w-full overflow-hidden py-4 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Foggy Blur/Gradient Edge */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-30 pointer-events-none" />

        {/* Right Foggy Blur/Gradient Edge */}
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-30 pointer-events-none" />

        {/* Sliding Track */}
        <div className="w-full flex justify-center">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              gap: `${cardGap}px`,
              transform: `translateX(calc(50% - ${offset + cardWidth / 2}px))`,
            }}
          >
            {trackItems.map((dest, idx) => {
              // Normalize index to determine if this card is currently in the center
              const virtualIndex = idx - total;
              const isCenter = virtualIndex === currentIndex;

              return (
                <div
                  key={`${dest.id}-${idx}`}
                  style={{ width: `${cardWidth}px` }}
                  className={`shrink-0 rounded-3xl overflow-hidden bg-white border border-slate-200/90 flex flex-col transition-all duration-700 ease-out ${
                    isCenter
                      ? 'opacity-100 scale-100 blur-0 shadow-xl z-20 ring-2 ring-[#585CE5]/20'
                      : 'opacity-40 scale-95 blur-[2px] shadow-sm z-10'
                  }`}
                >
                  {/* Photo Container */}
                  <div className="relative w-full h-56 sm:h-60 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.country}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />

                    {/* FREE Visa Free Pill Badge */}
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-md text-slate-900 text-xs font-extrabold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] uppercase font-black tracking-wider text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded">
                        {dest.benefitTag}
                      </span>
                      <span>{dest.benefit}</span>
                    </div>

                    {/* Country Name */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-xl font-extrabold text-white tracking-tight drop-shadow-md">
                        {dest.country}
                      </h3>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {dest.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress Dots Indicator */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {destinations.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === i ? 'w-6 bg-[#585CE5]' : 'w-1.5 bg-slate-200 hover:bg-slate-300'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
