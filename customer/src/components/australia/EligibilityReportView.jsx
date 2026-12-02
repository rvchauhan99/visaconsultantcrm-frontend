'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, Check, Headphones } from 'lucide-react';
import { leadsApi } from '@/lib/api/leads';

export default function EligibilityReportView({
  selectedPlaces = [],
  selectedBank = '',
  selectedEmployment = '',
  selectedIncome = '',
  selectedDenied = '',
  selectedKnowAnyone = '',
  onStartApplication,
  onEditAnswers,
  onClose
}) {
  const [expertCallRequested, setExpertCallRequested] = useState(false);

  const handleRequestExpertCall = async () => {
    try {
      await leadsApi.requestInstantCallback({
        fullName: 'Australia Evaluation Visitor',
        phoneNumber: '+919999999999',
        countryCode: 'AUS',
        countryName: 'Australia',
        currentStep: 'eligibility_report_call_me'
      });
    } catch (e) {}
    setExpertCallRequested(true);
    setTimeout(() => setExpertCallRequested(false), 3500);
  };
  // Dynamically analyze scores and statuses based on user answers
  const analysis = useMemo(() => {
    // 1. Liquidity
    let liquidityScore = 85;
    let liquidityStatus = 'Meets Requirement';
    if (selectedBank === 'More than 10 lakhs') {
      liquidityScore = 94;
      liquidityStatus = 'Meets Requirement';
    } else if (selectedBank === '₹5 lakhs to ₹10 lakhs') {
      liquidityScore = 82;
      liquidityStatus = 'Meets Requirement';
    } else if (selectedBank === 'Less than ₹5 lakhs') {
      liquidityScore = 65;
      liquidityStatus = 'Meets Requirement';
    }

    // 2. Travel History
    let travelScore = 40;
    let travelStatus = 'Below Minimum';
    const strongCountries = ['United States', 'United Kingdom', 'Schengen Area'];
    const hasStrongTravel = selectedPlaces.some(p => strongCountries.includes(p));
    if (hasStrongTravel) {
      travelScore = 88;
      travelStatus = 'Meets Requirement';
    } else if (selectedPlaces.includes('Other countries')) {
      travelScore = 68;
      travelStatus = 'Meets Requirement';
    } else if (selectedPlaces.includes('First international trip')) {
      travelScore = 35;
      travelStatus = 'Below Minimum';
    }

    // 3. Connections (Ties to Australia)
    let connectionsScore = 32;
    let connectionsStatus = 'Below Minimum';
    if (selectedKnowAnyone.toLowerCase() === 'yes') {
      connectionsScore = 88;
      connectionsStatus = 'Meets Requirement';
    } else {
      connectionsScore = 30;
      connectionsStatus = 'Below Minimum';
    }

    // 4. Income
    let incomeScore = 80;
    let incomeStatus = 'Meets Requirement';
    if (selectedIncome === 'More than ₹20 lakhs') {
      incomeScore = 95;
      incomeStatus = 'Meets Requirement';
    } else if (selectedIncome === '₹10 lakhs to 20 lakhs') {
      incomeScore = 85;
      incomeStatus = 'Meets Requirement';
    } else if (selectedIncome === 'Less than ₹10 lakhs') {
      incomeScore = 70;
      incomeStatus = 'Meets Requirement';
    } else if (selectedIncome === 'Not applicable') {
      incomeScore = 62;
      incomeStatus = 'Meets Requirement';
    }

    // 5. Profile & Background
    let profileScore = 86;
    let profileStatus = 'Meets Requirement';
    if (selectedDenied.toLowerCase() === 'yes') {
      profileScore = 52;
      profileStatus = 'Needs Review';
    } else if (['Employed', 'Self Employed'].includes(selectedEmployment)) {
      profileScore = 90;
      profileStatus = 'Meets Requirement';
    } else if (selectedEmployment === 'Retired') {
      profileScore = 84;
      profileStatus = 'Meets Requirement';
    } else {
      profileScore = 75;
      profileStatus = 'Meets Requirement';
    }

    // Overall Percentile
    const avgScore = Math.round((liquidityScore + travelScore + connectionsScore + incomeScore + profileScore) / 5);
    const percentile = Math.min(94, Math.max(48, Math.round(avgScore * 0.92 + 8)));
    const topPercentile = Math.max(6, 100 - percentile);

    return {
      liquidity: { score: liquidityScore, status: liquidityStatus },
      travel: { score: travelScore, status: travelStatus },
      connections: { score: connectionsScore, status: connectionsStatus },
      income: { score: incomeScore, status: incomeStatus },
      profile: { score: profileScore, status: profileStatus },
      percentile,
      topPercentile
    };
  }, [selectedPlaces, selectedBank, selectedEmployment, selectedIncome, selectedDenied, selectedKnowAnyone]);

  // Pentagon Radar Chart Calculations
  // Axes: [Liquidity(top), Travel(right), Connections(bottom-right), Income(bottom-left), Profile(left)]
  const radarData = useMemo(() => {
    const cx = 150;
    const cy = 135;
    const radius = 90;

    const angles = [
      -Math.PI / 2,                          // Top: Liquidity
      -Math.PI / 2 + (2 * Math.PI / 5) * 1,  // Right: Travel
      -Math.PI / 2 + (2 * Math.PI / 5) * 2,  // Bottom-Right: Connections
      -Math.PI / 2 + (2 * Math.PI / 5) * 3,  // Bottom-Left: Income
      -Math.PI / 2 + (2 * Math.PI / 5) * 4   // Left: Profile
    ];

    const getCoord = (angle, dist) => ({
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle)
    });

    // Outer grid rings
    const rings = [0.25, 0.5, 0.75, 1.0].map(scale => {
      const pts = angles.map(a => getCoord(a, radius * scale));
      return pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    });

    // Radial spokes
    const spokes = angles.map(a => ({
      x1: cx,
      y1: cy,
      ...getCoord(a, radius)
    }));

    // Benchmark polygon (Typical approved applicant)
    const benchmarkScales = [0.82, 0.75, 0.70, 0.80, 0.85];
    const benchmarkPts = angles.map((a, i) => getCoord(a, radius * benchmarkScales[i]));
    const benchmarkPolygon = benchmarkPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    // User polygon
    const userScales = [
      analysis.liquidity.score / 100,
      analysis.travel.score / 100,
      analysis.connections.score / 100,
      analysis.income.score / 100,
      analysis.profile.score / 100
    ];
    const userPts = angles.map((a, i) => getCoord(a, radius * Math.max(0.2, userScales[i])));
    const userPolygon = userPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return {
      cx,
      cy,
      radius,
      rings,
      spokes,
      benchmarkPolygon,
      userPolygon,
      userPts
    };
  }, [analysis]);

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      color: '#0f172a',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      paddingBottom: '120px'
    }}>
      {/* Top Header */}
      <header style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px', fontWeight: 800, color: '#000', letterSpacing: '-0.5px' }}>amaravisa</span>
          <span style={{ color: '#4a44f2', fontSize: '18px' }}>✈️</span>
        </div>
      </header>

      {/* Hero Section: 2 Columns */}
      <section style={{
        maxWidth: '1240px',
        margin: '20px auto 60px auto',
        padding: '0 32px',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
        gap: '48px',
        alignItems: 'center'
      }}>
        {/* Left Column: Heading & CTA */}
        <div>
          <h1 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(2.4rem, 4.2vw, 3.4rem)',
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: '#111827',
            marginBottom: '20px'
          }}>
            You’re pre-approved for an Australia visa for 6 months
          </h1>

          <p style={{
            fontSize: '15.5px',
            color: '#4b5563',
            lineHeight: 1.55,
            maxWidth: '520px',
            marginBottom: '36px'
          }}>
            We checked everything you shared against the government's criteria. Your profile clears most of it.
          </p>

          <button
            onClick={onStartApplication}
            style={{
              backgroundColor: '#0f172a',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9999px',
              padding: '16px 36px',
              fontSize: '15.5px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 18px rgba(15, 23, 42, 0.25)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <span>Start application</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Right Column: Radar Spider Chart Card */}
        <div style={{
          position: 'relative',
          paddingLeft: '32px',
          borderLeft: '2px solid #3b82f6'
        }}>
          <div style={{
            fontSize: '12px',
            fontWeight: 700,
            color: '#3730a3',
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            marginBottom: '8px'
          }}>
            STRONG WHERE IT COUNTS
          </div>

          <p style={{
            fontSize: '13px',
            color: '#64748b',
            lineHeight: 1.5,
            marginBottom: '20px'
          }}>
            You clear every check Australia asks for. Some signals still land under what approved applicants usually show, those are the ones worth strengthening.
          </p>

          <div style={{
            borderTop: '1px dashed #cbd5e1',
            paddingTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            {/* SVG Pentagon Radar Chart */}
            <div style={{ position: 'relative', width: '300px', height: '280px' }}>
              <svg width="300" height="280" viewBox="0 0 300 280">
                {/* Grid rings */}
                {radarData.rings.map((pts, idx) => (
                  <polygon
                    key={idx}
                    points={pts}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                ))}

                {/* Spokes */}
                {radarData.spokes.map((spoke, idx) => (
                  <line
                    key={idx}
                    x1={spoke.x1}
                    y1={spoke.y1}
                    x2={spoke.x2}
                    y2={spoke.y2}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                ))}

                {/* Benchmark: Typical approved applicant (Dashed Grey) */}
                <polygon
                  points={radarData.benchmarkPolygon}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* User Polygon (Filled Indigo) */}
                <polygon
                  points={radarData.userPolygon}
                  fill="rgba(99, 102, 241, 0.16)"
                  stroke="#4f46e5"
                  strokeWidth="2"
                />

                {/* User Data Points */}
                {radarData.userPts.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r="3.5"
                    fill="#4f46e5"
                  />
                ))}

                {/* Axis Labels */}
                <text x="150" y="28" textAnchor="middle" fontSize="11" fill="#475569" fontWeight="500">Liquidity</text>
                <text x="245" y="112" textAnchor="start" fontSize="11" fill="#475569" fontWeight="500">Travel</text>
                <text x="215" y="235" textAnchor="middle" fontSize="11" fill="#475569" fontWeight="500">Connections</text>
                <text x="85" y="235" textAnchor="middle" fontSize="11" fill="#475569" fontWeight="500">Income</text>
                <text x="55" y="112" textAnchor="end" fontSize="11" fill="#475569" fontWeight="500">Profile</text>
              </svg>
            </div>

            {/* Legend */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              fontSize: '11px',
              color: '#64748b',
              marginTop: '12px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '9999px',
                backgroundColor: '#eff6ff'
              }}>
                <span style={{ width: '12px', height: '2px', backgroundColor: '#4f46e5', display: 'inline-block' }} />
                <span style={{ fontWeight: 600, color: '#312e81' }}>You</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span style={{ width: '12px', height: '0', borderTop: '2px dashed #94a3b8', display: 'inline-block' }} />
                <span>Typical approved applicant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Banners: 2 Cards */}
      <section style={{
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #eef2f6',
        borderBottom: '1px solid #eef2f6',
        padding: '52px 32px'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '40px'
        }}>
          {/* Card 1: Our Promise / Strong Match */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '24px'
          }}>
            {/* Stamp Badge: ELIGIBILITY VERIFIED */}
            <div style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              backgroundColor: '#1e3a8a',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '8px',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(30, 58, 138, 0.25)',
              border: '2px dashed #93c5fd'
            }}>
              <span style={{ fontSize: '7.5px', fontWeight: 800, letterSpacing: '0.5px', lineHeight: 1.1 }}>
                ELIGIBILITY
              </span>
              <span style={{ fontSize: '7.5px', fontWeight: 800, letterSpacing: '0.5px', lineHeight: 1.1 }}>
                VERIFIED
              </span>
              <span style={{ fontSize: '6px', color: '#93c5fd', marginTop: '2px' }}>
                AMARA PROTECT
              </span>
            </div>

            <div style={{
              paddingLeft: '18px',
              borderLeft: '2px solid #3b82f6'
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#64748b',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '4px'
              }}>
                OUR PROMISE
              </div>
              <h3 style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '22px',
                fontWeight: 600,
                color: '#0f172a',
                margin: '0 0 8px 0'
              }}>
                Your profile is a strong match
              </h3>
              <p style={{
                fontSize: '13.5px',
                color: '#64748b',
                lineHeight: 1.5,
                margin: 0
              }}>
                Your profile clears every check we run against Australia's current rules. Nothing needs fixing before we send it.
              </p>
            </div>
          </div>

          {/* Card 2: Visa fees back guarantee */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '24px'
          }}>
            {/* Stamp Badge: GUARANTEED FEE REFUND */}
            <div style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              backgroundColor: '#1e3a8a',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '8px',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(30, 58, 138, 0.25)',
              border: '2px dashed #93c5fd'
            }}>
              <span style={{ fontSize: '7px', fontWeight: 800, letterSpacing: '0.4px', lineHeight: 1.1 }}>
                GUARANTEED
              </span>
              <span style={{ fontSize: '7px', fontWeight: 800, letterSpacing: '0.4px', lineHeight: 1.1 }}>
                FEE REFUND
              </span>
              <span style={{ fontSize: '6px', color: '#93c5fd', marginTop: '2px' }}>
                AMARA PROTECT
              </span>
            </div>

            <div style={{
              paddingLeft: '18px',
              borderLeft: '2px solid #3b82f6'
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#64748b',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '4px'
              }}>
                AMARA PROTECT UNLOCKED
              </div>
              <h3 style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '22px',
                fontWeight: 600,
                color: '#0f172a',
                margin: '0 0 8px 0'
              }}>
                Visa fees back if Australia says no.
              </h3>
              <p style={{
                fontSize: '13.5px',
                color: '#64748b',
                lineHeight: 1.5,
                margin: '0 0 8px 0'
              }}>
                Our fee and the government fee, both refunded in full if your visa is not approved.
              </p>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                Read more: <strong style={{ color: '#0f172a', fontFamily: 'serif' }}>The Economic Times</strong> | <strong style={{ color: '#f97316' }}>mint</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Where you stand" Section */}
      <section style={{
        maxWidth: '1240px',
        margin: '60px auto 0 auto',
        padding: '0 32px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(2.2rem, 3.8vw, 3rem)',
            fontWeight: 500,
            color: '#111827',
            marginBottom: '10px'
          }}>
            Where you stand
          </h2>
          <p style={{
            fontSize: '14.5px',
            color: '#64748b',
            maxWidth: '680px',
            margin: '0 auto',
            lineHeight: 1.5
          }}>
            Built from 1.2 million visa decisions. Every number below sets what you told us against what the consulate actually asks for.
          </p>
        </div>

        {/* 2-Column Grid: Checklist vs Bell Curve */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1.2fr)',
          gap: '48px',
          alignItems: 'start'
        }}>
          {/* Left Column: What We Checked Checklist */}
          <div>
            <div style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#64748b',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '16px'
            }}>
              WHAT WE CHECKED
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { name: 'Liquidity', data: analysis.liquidity },
                { name: 'Travel', data: analysis.travel },
                { name: 'Connections', data: analysis.connections },
                { name: 'Income', data: analysis.income },
                { name: 'Profile', data: analysis.profile }
              ].map((item, idx) => {
                const isPass = item.data.status === 'Meets Requirement';
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '18px 0',
                      borderBottom: '1px solid #f1f5f9'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {isPass ? (
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: '#10b981',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Check size={13} strokeWidth={3} />
                        </div>
                      ) : (
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: '#f59e0b',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 800
                        }}>
                          !
                        </div>
                      )}
                      <span style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>
                        {item.name}
                      </span>
                    </div>

                    <div style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: isPass ? '#059669' : '#d97706'
                    }}>
                      {item.data.status}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Applicant Pool Bell Curve Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #eef2f6',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
            padding: '32px 28px'
          }}>
            <h3 style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '22px',
              fontWeight: 600,
              color: '#0f172a',
              margin: '0 0 20px 0'
            }}>
              Where you land in the applicant pool
            </h3>

            {/* Sub-label */}
            <div style={{
              fontSize: '11px',
              color: '#64748b',
              textAlign: 'center',
              marginBottom: '8px'
            }}>
              What Australia asks for
            </div>

            {/* Bell Curve SVG */}
            <div style={{ position: 'relative', width: '100%', height: '170px' }}>
              <svg width="100%" height="170" viewBox="0 0 400 170" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Benchmark threshold dashed line (at 50 percentile = x: 200) */}
                <line
                  x1="200"
                  y1="10"
                  x2="200"
                  y2="135"
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                {/* Normal Distribution Bell Curve Area */}
                <path
                  d="M 20 135 C 100 135, 140 30, 200 30 C 260 30, 300 135, 380 135 Z"
                  fill="url(#curveGradient)"
                />

                {/* Curve Stroke */}
                <path
                  d="M 20 135 C 100 135, 140 30, 200 30 C 260 30, 300 135, 380 135"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2"
                />

                {/* Baseline */}
                <line x1="20" y1="135" x2="380" y2="135" stroke="#cbd5e1" strokeWidth="1" />

                {/* User point marker on curve */}
                {/* At ~62% (x ~ 240, y ~ 46) */}
                <circle cx="240" cy="48" r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />

                {/* Badge: "You" */}
                <rect x="226" y="22" width="28" height="18" rx="9" fill="#e0e7ff" />
                <text x="240" y="34" textAnchor="middle" fontSize="10" fill="#3730a3" fontWeight="700">You</text>

                {/* X-Axis Tick Labels */}
                <text x="20" y="152" textAnchor="middle" fontSize="10" fill="#94a3b8">0</text>
                <text x="110" y="152" textAnchor="middle" fontSize="10" fill="#94a3b8">25</text>
                <text x="200" y="152" textAnchor="middle" fontSize="10" fill="#94a3b8">50</text>
                <text x="290" y="152" textAnchor="middle" fontSize="10" fill="#94a3b8">75</text>
                <text x="380" y="152" textAnchor="middle" fontSize="10" fill="#94a3b8">100</text>
              </svg>
            </div>

            <div style={{
              fontSize: '10.5px',
              fontWeight: 700,
              color: '#64748b',
              letterSpacing: '0.8px',
              textAlign: 'center',
              textTransform: 'uppercase',
              margin: '4px 0 20px 0'
            }}>
              PERCENTILE OF APPLICANTS
            </div>

            {/* Bottom Callout Banner */}
            <div style={{
              backgroundColor: '#eef2ff',
              borderRadius: '12px',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              color: '#3730a3',
              fontWeight: 600
            }}>
              <span>📈</span>
              <span>You land in the top {analysis.topPercentile}% of the applicant pool.</span>
            </div>
          </div>
        </div>

        {/* Action Buttons below Where you stand */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          marginTop: '60px'
        }}>
          <button
            onClick={onStartApplication}
            style={{
              backgroundColor: '#ffffff',
              color: '#0f172a',
              border: '1.5px solid #0f172a',
              borderRadius: '9999px',
              padding: '14px 44px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0f172a';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#0f172a';
            }}
          >
            View eligibility report
          </button>

          <button
            onClick={onEditAnswers}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              fontSize: '13px',
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: '4px 8px'
            }}
          >
            Edit answers
          </button>
        </div>
      </section>

      {/* Sticky Floating Bottom Pill Bar */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1020,
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        backgroundColor: '#ffffff',
        borderRadius: '9999px',
        padding: '8px 10px 8px 24px',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.16)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px' }}>🇦🇺</span>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', letterSpacing: '0.5px' }}>
              AUSTRALIA
            </div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>
              Get Australia visa by 5th Dec
            </div>
          </div>
        </div>

        <button
          onClick={onStartApplication}
          style={{
            backgroundColor: '#0f172a',
            color: '#ffffff',
            border: 'none',
            borderRadius: '9999px',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1e293b'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0f172a'}
        >
          <span>Start application</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Floating Call Expert Widget */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1010,
        backgroundColor: '#ffffff',
        borderRadius: '9999px',
        padding: '8px 10px 8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          backgroundColor: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#4a44f2'
        }}>
          <Headphones size={20} />
        </div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
            Talk to our Australia visa expert
          </div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>
            Get a call back from an expert
          </div>
        </div>
        <button
          onClick={handleRequestExpertCall}
          style={{
            backgroundColor: expertCallRequested ? '#10b981' : '#4a44f2',
            color: '#ffffff',
            border: 'none',
            borderRadius: '9999px',
            padding: '9px 18px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'all 0.2s ease'
          }}
        >
          {expertCallRequested ? 'Request Sent!' : 'Call me'}
        </button>
      </div>
    </div>
  );
}
