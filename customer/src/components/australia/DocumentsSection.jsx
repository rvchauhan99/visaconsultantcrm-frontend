'use client';

import React, { useState } from 'react';
import { Sparkles, FileText } from 'lucide-react';

export default function DocumentsSection({ onCheckEligibility }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="documents" className="max-w-[1280px] mx-auto my-12 sm:my-20 px-4 sm:px-6 text-center">
      <h2 style={{
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: 'clamp(1.85rem, 3.5vw, 2.85rem)',
        fontWeight: 600,
        color: '#111827',
        marginBottom: '10px',
        letterSpacing: '-0.02em'
      }}>
        Documents essential for each applicant
      </h2>
      <p style={{
        fontSize: '15.5px',
        color: '#4b5563',
        marginBottom: '40px',
        fontWeight: 500
      }}>
        amaravisa helps you with <strong style={{ color: '#111827' }}>each and every document.</strong>
      </p>

      {/* 2 Document Cards */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
        flexWrap: 'wrap',
        marginBottom: '44px'
      }}>
        {/* Card 1: Identification */}
        <div
          onClick={() => setHoveredCard(hoveredCard === 'identification' ? null : 'identification')}
          onMouseEnter={() => setHoveredCard('identification')}
          onMouseLeave={() => setHoveredCard(null)}
          style={{
            width: '280px',
            height: '340px',
            backgroundColor: '#f8fafc',
            borderRadius: '28px',
            border: '1.5px solid #edf2f7',
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: hoveredCard === 'identification' ? '0 16px 32px rgba(0,0,0,0.08)' : '0 4px 12px rgba(0,0,0,0.02)',
            overflow: 'hidden'
          }}
        >
          {hoveredCard === 'identification' ? (
            /* Hover Content: Detailed Documents List */
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              width: '100%',
              animation: 'fadeIn 0.25s ease forwards'
            }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Identification
              </div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '28px' }}>
                You Scan. We extract.
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                width: '100%',
                paddingTop: '16px',
                borderTop: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  Passport
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  Aadhar Card
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  PAN Card
                </div>
              </div>
            </div>
          ) : (
            /* Default Content: Passport Graphic */
            <>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Indian Passport Stylized Graphic */}
                <div style={{
                  width: '120px',
                  height: '165px',
                  backgroundColor: '#1c1f26',
                  borderRadius: '10px',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 8px',
                  color: '#fbbf24',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '8px', letterSpacing: '0.8px', color: '#fef08a' }}>
                    भारत गणराज्य<br/>REPUBLIC OF INDIA
                  </div>
                  <div style={{ fontSize: '26px' }}>
                    🦁
                  </div>
                  <div style={{ fontSize: '8px', letterSpacing: '1px', color: '#fef08a' }}>
                    PASSPORT
                  </div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                  Identification
                </div>
                <div style={{ fontSize: '13px', color: '#64748b' }}>
                  You Scan. We extract.
                </div>
              </div>
            </>
          )}
        </div>

        {/* Card 2: Financials */}
        <div
          onClick={() => setHoveredCard(hoveredCard === 'financials' ? null : 'financials')}
          onMouseEnter={() => setHoveredCard('financials')}
          onMouseLeave={() => setHoveredCard(null)}
          style={{
            width: '280px',
            height: '340px',
            backgroundColor: '#f8fafc',
            borderRadius: '28px',
            border: '1.5px solid #edf2f7',
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: hoveredCard === 'financials' ? '0 16px 32px rgba(0,0,0,0.08)' : '0 4px 12px rgba(0,0,0,0.02)',
            overflow: 'hidden'
          }}
        >
          {/* Top Pill Badge */}
          <div style={{
            position: 'absolute',
            top: '16px',
            backgroundColor: '#dbeafe',
            color: '#1d4ed8',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 10px',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Sparkles size={12} />
            amaravisa Verifies
          </div>

          {hoveredCard === 'financials' ? (
            /* Hover Content: Detailed Financials List */
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              width: '100%',
              paddingTop: '20px',
              animation: 'fadeIn 0.25s ease forwards'
            }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                Financials
              </div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '28px' }}>
                of you or your sponsor's
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                width: '100%',
                paddingTop: '16px',
                borderTop: '1px solid #e2e8f0'
              }}>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  Bank Statements
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  Pay Slips
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b' }}>
                  Income Tax Returns
                </div>
              </div>
            </div>
          ) : (
            /* Default Content: Financial Statement Document Graphic */
            <>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '16px' }}>
                <div style={{
                  width: '115px',
                  height: '150px',
                  backgroundColor: '#ffffff',
                  borderRadius: '10px',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
                  padding: '16px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  {/* Red logo accent */}
                  <div style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    backgroundColor: '#ef4444',
                    marginBottom: '4px'
                  }} />
                  <div style={{ width: '80%', height: '5px', backgroundColor: '#cbd5e1', borderRadius: '3px' }} />
                  <div style={{ width: '95%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px' }} />
                  <div style={{ width: '85%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px' }} />
                  <div style={{ width: '70%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px' }} />
                  <div style={{ width: '60%', height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px' }} />
                </div>
              </div>

              <div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                  Financials
                </div>
                <div style={{ fontSize: '13px', color: '#64748b' }}>
                  of you or your sponsor's
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Check Eligibility Button */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={onCheckEligibility}
        style={{
          backgroundColor: '#ffffff',
          color: '#0f172a',
          border: '1.5px solid #0f172a',
          borderRadius: '9999px',
          padding: '14px 44px',
          fontSize: '15px',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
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
        Check Eligibility
      </button>
    </section>
  );
}
