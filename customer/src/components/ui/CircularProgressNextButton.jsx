'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Circular progress button that slowly and smoothly fills clockwise over the given duration.
 * On completion, calls onTrigger and seamlessly resets to 0% to start the next cycle.
 * Same smooth behavior as established in Switzerland reviews.
 */
export default function CircularProgressNextButton({
  onTrigger,
  duration = 5000,
  isPaused = false,
  resetKey = 0,
  size = 44,
  strokeWidth = 2,
  trackColor = '#e2e8f0',
  progressColor = '#0f172a',
  ariaLabel = 'Next'
}) {
  const circleRef = useRef(null);
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);
  const elapsedRef = useRef(0);
  const [clickReset, setClickReset] = useState(0);

  const onTriggerRef = useRef(onTrigger);
  onTriggerRef.current = onTrigger;

  const radius = (size / 2) - strokeWidth - 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = `${circumference}px`;
    }
  }, [resetKey, clickReset, circumference]);

  useEffect(() => {
    if (isPaused) {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }

    const frame = (now) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;
      elapsedRef.current += delta;

      const progress = Math.min(elapsedRef.current / duration, 1);

      if (circleRef.current) {
        const offset = circumference * (1 - progress);
        circleRef.current.style.strokeDashoffset = `${offset}px`;
      }

      if (progress >= 1) {
        onTriggerRef.current();
        elapsedRef.current = 0;
        lastTimeRef.current = now;
        if (circleRef.current) {
          circleRef.current.style.strokeDashoffset = `${circumference}px`;
        }
      }

      animRef.current = requestAnimationFrame(frame);
    };

    animRef.current = requestAnimationFrame(frame);

    return () => {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
      lastTimeRef.current = null;
    };
  }, [duration, isPaused, resetKey, clickReset, circumference]);

  const handleClick = (e) => {
    e.stopPropagation();
    onTriggerRef.current();
    setClickReset((c) => c + 1);
  };

  const center = size / 2;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        userSelect: 'none'
      }}
    >
      <svg
        style={{
          width: `${size}px`,
          height: `${size}px`,
          transform: 'rotate(-90deg)',
          pointerEvents: 'none'
        }}
      >
        {/* Background track circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated progress ring filling clockwise from top (12 o'clock) */}
        <circle
          ref={circleRef}
          cx={center}
          cy={center}
          r={radius}
          stroke={progressColor}
          strokeWidth={strokeWidth + 0.5}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
        />
      </svg>
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        style={{
          position: 'absolute',
          width: `${size - 6}px`,
          height: `${size - 6}px`,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
          border: 'none',
          color: progressColor,
          cursor: 'pointer',
          transition: 'transform 0.15s ease, background-color 0.15s ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#f8fafc';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#ffffff';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

