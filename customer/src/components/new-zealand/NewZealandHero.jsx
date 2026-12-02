'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowDown } from 'lucide-react';
import { NEW_ZEALAND_DATA } from '@/data/destinations/new-zealand';

export function NewZealandHero({ guaranteeDate = '03 Nov 2026' }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = NEW_ZEALAND_DATA.heroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToDocuments = () => {
    const el = document.getElementById('nz-requirements-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="w-full max-w-[1240px] mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-4 pb-0 sm:pb-6">
      <div className="relative w-full h-[420px] sm:h-[480px] md:h-[540px] lg:h-[580px] rounded-none sm:rounded-[32px] overflow-hidden shadow-2xl flex flex-col items-center justify-center text-center px-6 group">
        {/* Rotating 5 Background Images with Smooth Cross-Fade Transition */}
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.url}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-105 pointer-events-none'
              }`}
              style={{
                backgroundImage: `url('${slide.url}')`,
              }}
              aria-hidden={!isActive}
            />
          );
        })}

        {/* Subtle Dark Vignette Overlay for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/30 z-[2]" />

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-[54px] font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
            New Zealand Visa for Indians
          </h1>

          {/* Guaranteed Date Pill */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-sm sm:text-base font-medium shadow-xl hover:bg-black/50 transition-colors">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              Visa by <strong className="font-semibold text-white">{guaranteeDate}</strong>
            </span>
          </div>

          {/* CTA Button */}
          <button
            onClick={scrollToDocuments}
            className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-semibold text-base shadow-xl hover:shadow-indigo-500/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Check Required Documents</span>
            <ArrowDown className="w-4 h-4 text-white/80 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
