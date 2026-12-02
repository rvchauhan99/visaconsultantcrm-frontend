'use client';

import React, { useState } from 'react';

export default function Hero({ 
  isExpanded: controlledExpanded, 
  onToggleExpand, 
  onStartNewApplication, 
  onResumeApplication 
}) {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

  const handleCheckEligibilityClick = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setInternalExpanded(true);
    }
  };

  return (
    <section className="w-full px-0 sm:px-6 lg:px-8 my-0 sm:my-3 lg:my-4">
      <div
        className="relative w-full h-[480px] sm:h-[540px] lg:h-[calc(80vh-80px)] min-h-[460px] lg:min-h-[560px] max-h-[740px] rounded-none sm:rounded-[36px] overflow-hidden flex flex-col items-center justify-center text-white text-center shadow-md"
      >
        {/* Background Image: Clean Twelve Apostles coastline at dusk */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('/images/australia_hero_bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 42%',
          zIndex: 1
        }} />

        {/* Ambient Dark Dusk Vignette Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(17, 24, 39, 0.42) 0%, rgba(15, 23, 42, 0.68) 100%)',
          zIndex: 2
        }} />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[820px] px-4 sm:px-6 flex flex-col items-center">
          {/* Main Title */}
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(2rem, 4.2vw, 3.4rem)',
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            margin: '0 0 6px 0',
            color: '#ffffff'
          }}>
            Australia Visa for Indians
          </h1>

          {/* Guaranteed Delivery Date in Neon Green */}
          <div style={{
            fontSize: 'clamp(1.5rem, 3.4vw, 2.75rem)',
            fontWeight: 700,
            color: '#00e676',
            letterSpacing: '-0.01em',
            marginBottom: '24px'
          }}>
            by 5th Dec 03:22 PM
          </div>

          {/* 3 Parameter Badges */}
          <div className="flex items-center justify-center gap-4 sm:gap-8 lg:gap-14 mb-7 sm:mb-9">
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '11px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: 600,
                marginBottom: '4px'
              }}>
                VALID
              </div>
              <div style={{
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.2px'
              }}>
                UPTO 6 MONTHS
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '11px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: 600,
                marginBottom: '4px'
              }}>
                PURPOSE
              </div>
              <div style={{
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.2px'
              }}>
                TOURISM
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '11px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: 600,
                marginBottom: '4px'
              }}>
                MAX STAY
              </div>
              <div style={{
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '0.2px'
              }}>
                UPTO 90 DAYS
              </div>
            </div>
          </div>

          {/* In-Place Transformation: Clicking 'Check Eligibility' reveals Resume & Start New directly in Hero */}
          {!isExpanded ? (
            <button
              type="button"
              suppressHydrationWarning
              onClick={handleCheckEligibilityClick}
              style={{
                backgroundColor: '#ffffff',
                color: '#0f172a',
                border: 'none',
                borderRadius: '9999px',
                padding: '15px 44px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 18px rgba(0, 0, 0, 0.22)',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 0, 0, 0.22)';
              }}
            >
              Check Eligibility
            </button>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              width: '100%',
              animation: 'fadeIn 0.25s ease'
            }}>
              {/* Resume Application (Solid White Pill) */}
              <button
                type="button"
                suppressHydrationWarning
                onClick={onResumeApplication}
                style={{
                  width: '100%',
                  maxWidth: '340px',
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '14px 44px',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.25)',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 0, 0, 0.25)';
                }}
              >
                Resume Application
              </button>

              {/* Start New Application (Bordered Pill with Dark Backdrop) */}
              <button
                type="button"
                suppressHydrationWarning
                onClick={onStartNewApplication}
                style={{
                  width: '100%',
                  maxWidth: '340px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  border: '1.5px solid rgba(255, 255, 255, 0.75)',
                  borderRadius: '9999px',
                  padding: '14px 44px',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backdropFilter: 'blur(6px)',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
                  e.currentTarget.style.borderColor = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.75)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Start New Application
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
