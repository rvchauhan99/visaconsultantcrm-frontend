'use client';

import React, { useState, useEffect } from 'react';

export default function StickyTabs({ activeTab, onTabClick, onCheckEligibility }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal sticky top header controls when scrolled past hero
      if (window.scrollY > 480) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'visa-info', label: 'Visa Info' },
    { id: 'documents', label: 'Documents' },
    { id: 'visa-process', label: 'Visa Process' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faqs', label: 'FAQs' }
  ];

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: '#ffffff',
      borderBottom: isScrolled ? '1px solid #eef0f4' : 'none',
      boxShadow: isScrolled ? '0 4px 16px rgba(0, 0, 0, 0.05)' : 'none',
      transition: 'box-shadow 0.25s ease, border-bottom 0.25s ease'
    }}>
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 relative overflow-hidden">
        {/* Navigation Tabs (Centered initially, adjusted when scrolled, horizontally swipeable on mobile) */}
        <nav className={`flex items-center gap-4 sm:gap-7 md:gap-9 overflow-x-auto scrollbar-none h-full ${
          isScrolled ? 'mr-auto max-w-[calc(100%-140px)] sm:max-w-none' : 'mx-auto'
        }`}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
            <button
              key={tab.id}
              type="button"
              suppressHydrationWarning
              onClick={() => onTabClick(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '0 4px',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                fontSize: '14px',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? '#0f172a' : '#4b5563',
                borderBottom: isActive ? '3px solid #4a44f2' : '3px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                position: 'relative',
                top: '1px',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
            );
          })}
        </nav>

        {/* Right Sticky CTA (Only visible when scrolled down into content) */}
        {isScrolled && (
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 pl-2 sm:pl-4 animate-in fade-in duration-200">
            <div className="hidden sm:block text-right text-xs font-semibold text-slate-800 leading-tight">
              <span className="text-slate-500 font-medium">Visa</span><br />
              by 5th Dec 02:46 PM
            </div>

            <button
              type="button"
              suppressHydrationWarning
              onClick={onCheckEligibility}
              style={{
                backgroundColor: '#4a44f2',
                color: '#ffffff',
                border: 'none',
                borderRadius: '9999px',
                padding: '9px 20px',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(74, 68, 242, 0.25)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3c35e8'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a44f2'}
            >
              Check Eligibility
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
