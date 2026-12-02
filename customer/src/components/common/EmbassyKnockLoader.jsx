'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Shared minimalist "Knocking on embassy doors" loader used across country application wizards.
 */
export function EmbassyKnockLoader() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 select-none">
      <div className="flex flex-col items-center space-y-7">
        <h1 className="text-2xl sm:text-3xl md:text-[34px] font-serif font-normal text-slate-900 tracking-tight text-center">
          Knocking on embassy doors
        </h1>

        {/* Dotted scanning line */}
        <div className="relative w-64 sm:w-80 h-3 flex items-center justify-between overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-slate-200/90 shrink-0" />
          ))}

          {/* Glowing lime/green traveling scanner */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-14 h-2.5 rounded-full bg-gradient-to-r from-transparent via-[#84cc16] to-transparent shadow-[0_0_14px_#84cc16] opacity-90 pointer-events-none"
            animate={{
              x: [-50, 340],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </div>
    </div>
  );
}

