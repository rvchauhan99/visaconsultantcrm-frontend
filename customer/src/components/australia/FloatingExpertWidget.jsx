'use client';

import React, { useState } from 'react';
import { Headphones, X } from 'lucide-react';
import { leadsApi } from '@/lib/api/leads';

export default function FloatingExpertWidget() {
  const [showCallModal, setShowCallModal] = useState(false);
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setSubmitted(true);
      try {
        await leadsApi.requestInstantCallback({
          fullName: 'Australia Portal Visitor',
          phoneNumber: `+91${phone.replace(/\D/g, '')}`,
          countryCode: 'AUS',
          countryName: 'Australia',
          currentStep: 'floating_expert_widget'
        });
      } catch (err) {
        // Fallback for standalone demo mode / offline backend
      }
      setTimeout(() => {
        setSubmitted(false);
        setShowCallModal(false);
        setPhone('');
      }, 2500);
    }
  };

  return (
    <>
      {/* Floating Pill on Bottom Right */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 90,
        backgroundColor: '#ffffff',
        borderRadius: '9999px',
        padding: '8px 10px 8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
        border: '1px solid #e2e8f0',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
      }}>
        {/* Headphone Avatar */}
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          backgroundColor: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#4a44f2',
          flexShrink: 0
        }}>
          <Headphones size={20} />
        </div>

        {/* Text Details */}
        <div style={{ marginRight: '6px' }}>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
            Talk to our Australia visa expert
          </div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>
            Get a call back from an expert
          </div>
        </div>

        {/* Call Me Button */}
        <button
          onClick={() => setShowCallModal(true)}
          style={{
            backgroundColor: '#4a44f2',
            color: '#ffffff',
            border: 'none',
            borderRadius: '9999px',
            padding: '9px 18px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            flexShrink: 0
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3c35e8'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a44f2'}
        >
          Call me
        </button>
      </div>

      {/* Call Request Dialog Modal */}
      {showCallModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '32px',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            position: 'relative'
          }}>
            <button
              onClick={() => setShowCallModal(false)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>✅</div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                  Call Request Received!
                </h3>
                <p style={{ fontSize: '14px', color: '#64748b' }}>
                  Our Australia visa specialist will call you back within 15 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                  Request Expert Callback
                </h3>
                <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '20px' }}>
                  Enter your mobile number and our Australia visa team will contact you.
                </p>

                <div style={{ marginBottom: '20px' }}>
                  <input
                    type="tel"
                    required
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid #cbd5e1',
                      fontSize: '15px',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#4a44f2'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#4a44f2',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '13px',
                    fontSize: '15px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Call Me Now
                </button>

                <div style={{ marginTop: '14px', textAlign: 'center' }}>
                  <a
                    href="tel:+919785252897"
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#4a44f2',
                      textDecoration: 'none'
                    }}
                  >
                    Or call us directly: <strong>+91 97852 52897</strong>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
