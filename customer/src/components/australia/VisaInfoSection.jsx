"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  DoorOpen,
  ShieldCheck,
  CheckCircle2,
  Building2,
  User,
  Minus,
  Plus,
  Phone,
  MessageSquare,
} from "lucide-react";
import { visaProductsApi } from "@/lib/api/visaProducts";

export default function VisaInfoSection({ onCheckEligibility }) {
  const [travellers, setTravellers] = useState(1);
  const [baseGovtFee, setBaseGovtFee] = useState(18900);
  const [baseAmaraFee, setBaseAmaraFee] = useState(5310);

  // Dynamic backend sync with fallback
  useEffect(() => {
    let isMounted = true;
    visaProductsApi
      .getProductDetail("704af139-bd53-40ac-92e6-2c6d19463b04")
      .then((product) => {
        if (isMounted && product?.fees) {
          if (product.fees.govt_fee) setBaseGovtFee(product.fees.govt_fee);
          if (product.fees.service_fee)
            setBaseAmaraFee(product.fees.service_fee);
        }
      })
      .catch(() => {
        visaProductsApi
          .getProductDetail("prod_au_tourist")
          .then((product) => {
            if (isMounted && product?.fees) {
              if (product.fees.govt_fee) setBaseGovtFee(product.fees.govt_fee);
              if (product.fees.service_fee)
                setBaseAmaraFee(product.fees.service_fee);
            }
          })
          .catch(() => {});
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const govtFee = baseGovtFee * travellers;
  const amaraFee = baseAmaraFee * travellers;
  const totalAmount = govtFee + amaraFee;

  const handleIncrement = () => setTravellers((prev) => Math.min(prev + 1, 10));
  const handleDecrement = () => setTravellers((prev) => Math.max(prev - 1, 1));

  return (
    <section
      id="visa-info"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-14"
    >
      {/* Partner Banner */}
      <div
        className="bg-[#f3f4f6] rounded-2xl p-4 sm:p-6 lg:px-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-11 transition-all duration-300"
      >
        <div>
          <div
            style={{ fontSize: "14.5px", fontWeight: 600, color: "#1f2937" }}
          >
            We partnered with leading travel brands
          </div>
          <div style={{ fontSize: "13px", color: "#6b7280" }}>
            to deliver visas faster, simpler, and with higher approval rates.
          </div>
        </div>

        {/* Partner Logos */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            flexWrap: "wrap",
          }}
        >
          <b>Coming Soon ...</b>
          {/* MakeMyTrip */}
          {/* <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#111827' }}>make</span>
            <span style={{ 
              backgroundColor: '#e52c27', 
              color: '#fff', 
              padding: '2px 7px', 
              borderRadius: '5px', 
              fontSize: '12.5px', 
              fontWeight: 800 
            }}>
              my
            </span>
            <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#111827' }}>trip</span>
          </div> */}

          {/* IndiGo */}
          {/* <div style={{
            backgroundColor: '#091c49',
            color: '#ffffff',
            padding: '5px 12px',
            borderRadius: '6px',
            fontSize: '12.5px',
            fontWeight: 700
          }}>
            IndiGo <span style={{ color: '#00d2ff' }}>BluChip</span>
          </div> */}

          {/* Air India Maharaja */}
          {/* <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <div style={{
              width: '22px',
              height: '22px',
              borderRadius: '50%',
              backgroundColor: '#b45309',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '11px',
              fontWeight: 'bold'
            }}>
              👑
            </div>
            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#854d0e', letterSpacing: '0.6px', lineHeight: 1.1 }}>
              AIR INDIA<br/>MAHARAJA CLUB
            </div>
          </div> */}
        </div>
      </div>

      {/* Main 2-Column Grid: Left is STUCK on desktop, Right MOVES smoothly */}
      <div
        className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-14 items-start relative"
      >
        {/* ========================================================= */}
        {/* LEFT COLUMN: STUCK IN POSITION AS YOU SCROLL              */}
        {/* ========================================================= */}
        <div
          className="lg:sticky lg:top-20 self-start w-full z-20"
        >
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: "clamp(2rem, 3.6vw, 3.1rem)",
              fontWeight: 600,
              color: "#111827",
              marginBottom: "8px",
              letterSpacing: "-0.02em",
              animation: "fadeIn 0.4s ease",
            }}
          >
            Visa Information
          </h2>
          <p
            style={{
              fontSize: "15.5px",
              color: "#6b7280",
              marginBottom: "32px",
            }}
          >
            A 100% online visa application process
          </p>

          {/* 3 Detail Cards with Smooth Hover and Lift Animation */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-[680px]"
          >
            {/* Card 1: Length of Stay */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1.5px solid #edf2f7",
                borderRadius: "24px",
                padding: "28px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "170px",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 28px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor = "#cbd5e1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "#edf2f7";
              }}
            >
              <Calendar size={28} color="#1e293b" strokeWidth={1.8} />
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#64748b",
                    marginBottom: "4px",
                  }}
                >
                  Length of Stay
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Upto 90 days
                </div>
              </div>
            </div>

            {/* Card 2: Validity */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1.5px solid #edf2f7",
                borderRadius: "24px",
                padding: "28px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "170px",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 28px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor = "#cbd5e1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "#edf2f7";
              }}
            >
              <Clock size={28} color="#1e293b" strokeWidth={1.8} />
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#64748b",
                    marginBottom: "4px",
                  }}
                >
                  Validity
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Upto 6 months
                </div>
              </div>
            </div>

            {/* Card 3: Entry */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1.5px solid #edf2f7",
                borderRadius: "24px",
                padding: "28px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "170px",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 28px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor = "#cbd5e1";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "#edf2f7";
              }}
            >
              <DoorOpen size={28} color="#1e293b" strokeWidth={1.8} />
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#64748b",
                    marginBottom: "4px",
                  }}
                >
                  Entry
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Multiple
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: MOVES SMOOTHLY WITH PAGE SCROLL             */}
        {/* ========================================================= */}
        <div
          className="flex flex-col items-center w-full max-w-[420px] mx-auto lg:max-w-none relative"
        >
          {/* Risk-Free Visa Attached Top Banner */}
          <div
            style={{
              width: "92%",
              backgroundColor: "#e2e8f0",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              position: "relative",
              boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                backgroundColor: "#3b82f6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "2px",
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Risk-Free Visa
                </span>
                <span
                  style={{
                    backgroundColor: "#4338ca",
                    color: "#ffffff",
                    fontSize: "10px",
                    fontWeight: 700,
                    padding: "1px 6px",
                    borderRadius: "4px",
                  }}
                >
                  only platform with visa protection
                </span>
              </div>
              <div style={{ fontSize: "11px", color: "#475569" }}>
                Get approved, or get 100% of your government fee back!
              </div>
            </div>
          </div>

          {/* Pricing Card Body (Smooth elevated card) */}
          <div
            style={{
              width: "100%",
              backgroundColor: "#ffffff",
              borderRadius: "24px",
              border: "1.5px solid #e2e8f0",
              padding: "24px",
              boxShadow: "0 12px 28px rgba(0, 0, 0, 0.06)",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Top Speed Tag: Exact date & duration */}
            <div
              style={{
                backgroundColor: "#eff6ff",
                borderRadius: "12px",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "#1e40af",
                }}
              >
                <CheckCircle2 size={16} color="#2563eb" />
                Visa by 5th Dec, 02:46 pm
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  gap: "3px",
                }}
              >
                ⚡ 33 days faster
              </div>
            </div>

            {/* Travellers Selector */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid #f1f5f9",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#1e293b",
                }}
              >
                <User size={18} color="#475569" />
                Travellers
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={handleDecrement}
                  disabled={travellers <= 1}
                  aria-label="Decrease travellers"
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: travellers <= 1 ? "not-allowed" : "pointer",
                    opacity: travellers <= 1 ? 0.4 : 1,
                    transition: "all 0.15s ease",
                  }}
                >
                  <Minus size={14} color="#334155" />
                </button>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    minWidth: "16px",
                    textAlign: "center",
                  }}
                >
                  {travellers}
                </span>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={handleIncrement}
                  aria-label="Increase travellers"
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <Plus size={14} color="#334155" />
                </button>
              </div>
            </div>

            {/* Line Items */}
            <div style={{ padding: "16px 0 20px 0" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    color: "#1e293b",
                  }}
                >
                  <Building2 size={16} color="#64748b" />
                  <span style={{ borderBottom: "1px dotted #94a3b8" }}>
                    Government Fees
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  ₹{govtFee.toLocaleString("en-IN")}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    color: "#1e293b",
                  }}
                >
                  <CheckCircle2 size={16} color="#3b82f6" />
                  <span style={{ borderBottom: "1px dotted #94a3b8" }}>
                    amaravisa Fees
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  ₹{amaraFee.toLocaleString("en-IN")}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: "14px",
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  💳 Total Amount
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#0f172a",
                  }}
                >
                  ₹{totalAmount.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            {/* Main Action Button */}
            <button
              type="button"
              suppressHydrationWarning
              onClick={onCheckEligibility}
              style={{
                width: "100%",
                backgroundColor: "#4a44f2",
                color: "#ffffff",
                border: "none",
                borderRadius: "14px",
                padding: "16px",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 6px 18px rgba(74, 68, 242, 0.3)",
                transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#3c35e8";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 22px rgba(74, 68, 242, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#4a44f2";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 6px 18px rgba(74, 68, 242, 0.3)";
              }}
            >
              Check Eligibility
            </button>
          </div>

          {/* Have Queries Footer */}
          <div
            style={{
              marginTop: "20px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div>
              <div
                style={{ fontSize: "13px", fontWeight: 700, color: "#1e293b" }}
              >
                Have Queries?
              </div>
              <div style={{ fontSize: "11px", color: "#64748b" }}>
                Documents, process, price, etc.
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <a
                href="https://wa.me/919785252897"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid #22c55e",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#22c55e",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                <MessageSquare size={16} />
              </a>

              <a
                href="tel:+919785252897"
                style={{
                  padding: "7px 14px",
                  borderRadius: "20px",
                  border: "1px solid #6366f1",
                  backgroundColor: "#ffffff",
                  color: "#4338ca",
                  fontSize: "12px",
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Phone size={12} />
                +91 97852 52897
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
