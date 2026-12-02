'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const PHOTO_CARDS = [
  {
    id: 1,
    title: 'Pragser Wildsee, Italy',
    location: 'Pragser Wildsee,',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    fallbackBg: 'linear-gradient(135deg, #2b5876, #4e4376)',
    initialRotation: 12
  },
  {
    id: 2,
    title: 'Albuquerque, USA',
    location: 'Albuquerque,',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    fallbackBg: 'linear-gradient(135deg, #f857a6, #ff5858)',
    initialRotation: -9
  },
  {
    id: 3,
    title: 'Railay Beach, Thailand',
    location: 'Railay Beach,',
    country: 'Thailand',
    image: '/images/destinations/thailand-hero.jpg',
    fallbackBg: 'linear-gradient(135deg, #0ba360, #3cba92)',
    initialRotation: 7
  },
  {
    id: 4,
    title: 'Kyoto, Japan',
    location: 'Kyoto,',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    fallbackBg: 'linear-gradient(135deg, #ff758c, #ff7eb3)',
    initialRotation: -5
  },
  {
    id: 5,
    title: 'Santorini, Greece',
    location: 'Santorini,',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
    fallbackBg: 'linear-gradient(135deg, #2193b0, #6dd5ed)',
    initialRotation: 10
  },
  {
    id: 6,
    title: 'Kuala Lumpur, Malaysia',
    location: 'Kuala Lumpur,',
    country: 'Malaysia',
    image: '/images/destinations/malaysia-hero.jpg',
    fallbackBg: 'linear-gradient(135deg, #1f4037, #99f2c8)',
    initialRotation: -6
  }
];

export function PhotoFlippingLoader({ onComplete, targetDestination = 'Thailand' }) {
  const [flippedCount, setFlippedCount] = useState(0);

  useEffect(() => {
    // Flip each card sequentially every 550ms
    const interval = setInterval(() => {
      setFlippedCount(prev => {
        if (prev < PHOTO_CARDS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Wait a brief moment on the final card then trigger completion
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
          return prev;
        }
      });
    }, 600);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-[#5B61F6] selection:text-white">
      {/* Top Header*/}
      <header className="w-full bg-white px-6 sm:px-12 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
          <div className="relative flex items-center">
            <span className="text-2xl sm:text-[26px] font-black tracking-tight text-[#0F172A]">
              amaravisa
            </span>
            <div className="flex items-center text-[#5B61F6] ml-1 mr-1.5 -mt-2">
              <span className="w-5 h-[1.5px] bg-[#5B61F6] inline-block" />
              <svg className="w-2.5 h-2.5 -ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div className="flex flex-col text-[8px] sm:text-[8.5px] font-bold text-[#5B61F6] leading-[1.05] uppercase tracking-wider">
              <span>VISAS ON</span>
              <span>TIME</span>
            </div>
          </div>
        </Link>
      </header>

      {/* Main Center Area: Photo Deck with Flipping Animation */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 my-auto">
        <div className="relative w-64 h-80 flex items-center justify-center">
          
          {/* Deck of Polaroid Photos */}
          {PHOTO_CARDS.map((card, idx) => {
            const isFlipped = idx < flippedCount;
            const isTop = idx === flippedCount;
            const isUnder = idx > flippedCount;

            // Compute stack zIndex and rotation
            const zIndex = PHOTO_CARDS.length - idx;
            const rotation = card.initialRotation;

            return (
              <motion.div
                key={card.id}
                style={{ zIndex }}
                initial={false}
                animate={
                  isFlipped
                    ? {
                        opacity: 0,
                        rotateZ: rotation + (idx % 2 === 0 ? 35 : -35),
                        rotateY: 70,
                        x: idx % 2 === 0 ? 160 : -160,
                        y: -100,
                        scale: 0.85,
                        transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] }
                      }
                    : isTop
                    ? {
                        opacity: 1,
                        rotateZ: rotation,
                        rotateY: 0,
                        x: 0,
                        y: 0,
                        scale: 1,
                        transition: { duration: 0.4, ease: 'easeOut' }
                      }
                    : {
                        opacity: 1,
                        rotateZ: rotation,
                        rotateY: 0,
                        x: (idx - flippedCount) * 2,
                        y: (idx - flippedCount) * 2,
                        scale: 1 - (idx - flippedCount) * 0.03,
                        transition: { duration: 0.4 }
                      }
                }
                className="absolute top-0 left-0 w-64 h-80 bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.14)] p-3 pb-4 border border-[#E5E7EB] flex flex-col justify-between origin-bottom-center cursor-default select-none pointer-events-none"
              >
                {/* Polaroid Photo Frame */}
                <div className="w-full h-60 rounded-xl overflow-hidden bg-slate-100 relative shadow-inner">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.style.background = card.fallbackBg;
                    }}
                  />
                </div>

                {/* Polaroid Label at bottom */}
                <div className="pt-2 px-1">
                  <p className="text-[13px] font-semibold text-[#1E293B] leading-tight">
                    {card.location}
                  </p>
                  <p className="text-[12px] font-medium text-[#64748B] leading-tight">
                    {card.country}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Text Below Deck*/}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-base sm:text-[17px] font-medium text-[#64748B] mt-12 text-center"
        >
          Getting your application ready
        </motion.p>
      </main>

      {/* Empty Footer spacing to match layout */}
      <footer className="w-full py-4 text-center text-[11px] text-transparent">
        .
      </footer>
    </div>
  );
}

export default PhotoFlippingLoader;
