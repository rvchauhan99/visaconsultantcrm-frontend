"use client";

import React, { useState, useEffect, useRef } from "react";
import CircularProgressNextButton from "@/components/ui/CircularProgressNextButton";
import { Star, ChevronLeft, ChevronRight, Apple } from "lucide-react";
import { AUSTRALIA_DATA } from "@/data/destinations/australia";

export default function ReviewsSection({ reviews: customReviews }) {
  const [startIndex, setStartIndex] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);
  const reviews = customReviews || AUSTRALIA_DATA.reviews || [];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const maxIndex = Math.max(0, reviews.length - 3);

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    setResetKey((k) => k + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        maxWidth: "1280px",
        margin: "80px auto",
        padding: "0 24px",
        textAlign: "center",
      }}
    >
      {/* Laurel Wreath Heading */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          marginBottom: "10px",
        }}
      >
        <span style={{ fontSize: "32px", color: "#64748b" }}>🌿</span>
        <h2
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: "clamp(2.1rem, 3.8vw, 3.2rem)",
            fontWeight: 600,
            color: "#111827",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          4.5 Rating Across All Platforms
        </h2>
        <span
          style={{
            fontSize: "32px",
            color: "#64748b",
            transform: "scaleX(-1)",
          }}
        >
          🌿
        </span>
      </div>

      <p
        style={{
          fontSize: "16px",
          color: "#4b5563",
          marginBottom: "28px",
          fontWeight: 500,
        }}
      >
        Highest rating for any visa platform in India
      </p>

      {/* Platform Badges */}
      {/* <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '36px',
        marginBottom: '48px',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
          <span style={{ color: '#00b67a', fontSize: '18px' }}>★</span> Trustpilot
        </div>
        <div style={{ width: '1px', height: '18px', backgroundColor: '#e2e8f0' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
          <Apple size={16} /> App Store
        </div>
        <div style={{ width: '1px', height: '18px', backgroundColor: '#e2e8f0' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
          <span style={{ fontSize: '14px' }}>▶️</span> Google Play
        </div>
      </div> */}

      {/* Reviews Cards Slider */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "12px 4px 24px 4px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "20px",
            transform: `translateX(-${startIndex * 305}px)`,
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <b>Coming Soon ...</b>
          {/* {reviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                flex: '0 0 285px',
                backgroundColor: '#ffffff',
                border: '1.5px solid #edf2f7',
                borderRadius: '24px',
                padding: '28px 22px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                minHeight: '290px'
              }}
            >
              <div> */}
          {/* Top User Info & Platform Icon */}
          {/* <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#475569'
                  }}>
                    {rev.initials}
                  </div>

                  {rev.platform === 'apple' ? (
                    <div style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: '#38bdf8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff'
                    }}>
                      <Apple size={15} fill="#fff" />
                    </div>
                  ) : (
                    <div style={{
                      padding: '2px 6px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0',
                      fontSize: '10px',
                      fontWeight: 800,
                      color: '#000'
                    }}>
                      amaravisa
                    </div>
                  )}
                </div> */}

          {/* Name */}
          {/* <div style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#0f172a',
                  marginBottom: '8px'
                }}>
                  {rev.name}
                </div> */}

          {/* Stars & Date */}
          {/* <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px'
                }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: '16px',
                          height: '16px',
                          backgroundColor: '#00b67a',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontSize: '11px'
                        }}
                      >
                        ★
                      </div>
                    ))} */}
          {/* </div>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>
                    {rev.date}
                  </span>
                </div> */}

          {/* Body Text */}
          {/* <p style={{
                  fontSize: '13.5px',
                  color: '#334155',
                  lineHeight: 1.5,
                  marginBottom: '8px'
                }}>
                  {rev.text}
                </p>
              </div> */}

          {/* Read More Link */}
          {/* <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#4a44f2',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                  textAlign: 'left'
                }}
              >
                read more
              </button>
            </div>
          ))} */}
        </div>
      </div>

      {/* Navigation Arrows */}
      {/* <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        <button
          onClick={handlePrev}
          aria-label="Previous reviews"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            border: "1.5px solid #e2e8f0",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#0f172a")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#e2e8f0")}
        >
          <ChevronLeft size={20} color="#0f172a" />
        </button>

        <CircularProgressNextButton
          onTrigger={handleNext}
          duration={5000}
          isPaused={isHovered || !isInView}
          resetKey={resetKey}
          size={44}
          strokeWidth={2}
          trackColor="#e2e8f0"
          progressColor="#0f172a"
          ariaLabel="Next reviews"
        />
      </div> */}
    </section>
  );
}
