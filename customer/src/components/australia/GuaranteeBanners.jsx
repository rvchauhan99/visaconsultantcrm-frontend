'use client';

import React, { useState, useEffect, useRef } from 'react';
import { AlarmClock, ShieldCheck } from 'lucide-react';

export function OnTimeBanner() {
  const [isExpanded, setIsExpanded] = useState(false);
  const bannerRef = useRef(null);
  const timerRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When it enters the viewport and hasn't loaded yet
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          // Disconnect immediately so it only runs once per page session
          observer.disconnect();

          // 800ms delay before popping out
          timerRef.current = setTimeout(() => {
            setIsExpanded(true);
          }, 800);
        }
      },
      { threshold: 0.25 }
    );

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePillClick = () => {
    // Allows immediate expansion on click, never collapses back once loaded
    if (!isExpanded) {
      if (timerRef.current) clearTimeout(timerRef.current);
      hasTriggeredRef.current = true;
      setIsExpanded(true);
    }
  };

  return (
    <div 
      ref={bannerRef}
      style={{
        maxWidth: '1000px',
        margin: '72px auto',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px'
      }}
    >
      {/* Morphing Capsule: Starts as small [ ⏰ ] symbol pill, waits 2000ms, then pops out and stays loaded until refresh */}
      <div 
        onClick={handlePillClick}
        style={{
          width: isExpanded ? '100%' : '140px',
          maxWidth: isExpanded ? '1000px' : '140px',
          minHeight: isExpanded ? '170px' : '56px',
          backgroundColor: '#181b20',
          borderRadius: isExpanded ? '28px' : '9999px',
          padding: isExpanded ? '36px 32px' : '14px 24px',
          textAlign: 'center',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isExpanded 
            ? '0 20px 50px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08)' 
            : '0 8px 24px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          cursor: isExpanded ? 'default' : 'pointer',
          overflow: 'hidden',
          transition: 'all 0.65s cubic-bezier(0.34, 1.25, 0.64, 1)',
          transform: isExpanded ? 'scale(1)' : 'scale(0.96)',
          position: 'relative'
        }}
      >
        {/* Symbol: Alarm Clock Icon */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: isExpanded ? '14px' : '0',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.3, 0.64, 1), margin-bottom 0.4s ease',
          transform: isExpanded ? 'scale(1)' : 'scale(1.15)'
        }}>
          <AlarmClock 
            size={isExpanded ? 24 : 26} 
            color="#ffffff" 
            strokeWidth={2} 
          />
        </div>
        
        {/* Popping Out Content (Fades & slides smoothly from the symbol) */}
        <div style={{
          maxHeight: isExpanded ? '200px' : '0',
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.92)',
          transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, max-height 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: isExpanded ? 'auto' : 'none',
          overflow: 'hidden',
          width: '100%'
        }}>
          <h3 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(1.5rem, 2.7vw, 2.1rem)',
            fontWeight: 600,
            marginBottom: '8px',
            letterSpacing: '-0.01em',
            whiteSpace: 'normal',
            lineHeight: 1.25
          }}>
            Get your visa on or before <span style={{ color: '#00e676', fontWeight: 700 }}>24th Nov, 2:46 pm</span>
          </h3>

          <p style={{
            fontSize: '15px',
            color: '#9ca3af',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.45
          }}>
            No ambiguity. Know exactly when your visa will arrive before you apply.
          </p>
        </div>
      </div>
    </div>
  );
}

export function NoChargeBanner() {
  const [isExpanded, setIsExpanded] = useState(false);
  const bannerRef = useRef(null);
  const timerRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When it enters the viewport and hasn't loaded yet
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          // Disconnect immediately so it only runs once per page session
          observer.disconnect();

          // 800ms delay before popping out
          timerRef.current = setTimeout(() => {
            setIsExpanded(true);
          }, 800);
        }
      },
      { threshold: 0.25 }
    );

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePillClick = () => {
    if (!isExpanded) {
      if (timerRef.current) clearTimeout(timerRef.current);
      hasTriggeredRef.current = true;
      setIsExpanded(true);
    }
  };

  return (
    <div 
      ref={bannerRef}
      style={{
        maxWidth: '1000px',
        margin: '72px auto',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px'
      }}
    >
      {/* Morphing Capsule: Starts as small [ 🛡️ ] symbol pill, waits 2000ms, then pops out and stays loaded until refresh */}
      <div 
        onClick={handlePillClick}
        style={{
          width: isExpanded ? '100%' : '140px',
          maxWidth: isExpanded ? '1000px' : '140px',
          minHeight: isExpanded ? '170px' : '56px',
          backgroundColor: '#181b20',
          borderRadius: isExpanded ? '28px' : '9999px',
          padding: isExpanded ? '36px 32px' : '14px 24px',
          textAlign: 'center',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isExpanded 
            ? '0 20px 50px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08)' 
            : '0 8px 24px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          cursor: isExpanded ? 'default' : 'pointer',
          overflow: 'hidden',
          transition: 'all 0.65s cubic-bezier(0.34, 1.25, 0.64, 1)',
          transform: isExpanded ? 'scale(1)' : 'scale(0.96)',
          position: 'relative'
        }}
      >
        {/* Symbol: Shield Icon */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: isExpanded ? '14px' : '0',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.3, 0.64, 1), margin-bottom 0.4s ease',
          transform: isExpanded ? 'scale(1)' : 'scale(1.15)'
        }}>
          <ShieldCheck 
            size={isExpanded ? 26 : 28} 
            color="#ffffff" 
            strokeWidth={2} 
          />
        </div>
        
        {/* Popping Out Content */}
        <div style={{
          maxHeight: isExpanded ? '200px' : '0',
          opacity: isExpanded ? 1 : 0,
          transform: isExpanded ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.92)',
          transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.18s, max-height 0.4s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: isExpanded ? 'auto' : 'none',
          overflow: 'hidden',
          width: '100%'
        }}>
          <h3 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(1.5rem, 2.7vw, 2.1rem)',
            fontWeight: 600,
            marginBottom: '8px',
            letterSpacing: '-0.01em',
            whiteSpace: 'normal',
            lineHeight: 1.25
          }}>
            Visa not on time? <span style={{ color: '#00e676', fontWeight: 700 }}>No charge.</span>
          </h3>

          <p style={{
            fontSize: '15px',
            color: '#9ca3af',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.45
          }}>
            When we don't keep our promise, we don't expect anything back.
          </p>
        </div>
      </div>
    </div>
  );
}
