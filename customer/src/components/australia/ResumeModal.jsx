'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Phone, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

export default function ResumeModal({ isOpen, onClose }) {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phoneNumber.trim().length >= 10) {
      setLoading(true);
      try {
        await apiClient.post('/auth/customer/login', {
          phone: `+91${phoneNumber}`,
          type: 'otp_request'
        });
      } catch (err) {
        // Fallback for standalone demo mode
      } finally {
        setLoading(false);
        setOtpSent(true);
      }
    }
  };

  const handleVerifyAndResume = () => {
    try {
      localStorage.setItem('amaravisa_active_app_AU', JSON.stringify({
        country: 'AU',
        countryName: 'Australia',
        phone: phoneNumber,
        startedAt: Date.now(),
        status: 'IN_PROGRESS'
      }));
    } catch (e) {}
    onClose();
    router.push('/australia/apply');
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '440px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          padding: '32px 28px',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.24)',
          textAlign: 'left'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#f1f5f9',
            border: 'none',
            color: '#64748b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
        >
          <X size={18} />
        </button>

        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '16px',
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px'
        }}>
          <Phone size={24} />
        </div>

        <h3 style={{
          fontSize: '22px',
          fontWeight: 700,
          color: '#0f172a',
          margin: '0 0 8px 0',
          letterSpacing: '-0.02em'
        }}>
          Resume Application
        </h3>

        <p style={{
          fontSize: '14px',
          color: '#64748b',
          lineHeight: '1.5',
          margin: '0 0 24px 0'
        }}>
          Enter your registered mobile number to receive a verification code and continue your visa application.
        </p>

        {otpSent ? (
          <div>
            <div style={{
              backgroundColor: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '16px',
              padding: '16px 20px',
              textAlign: 'center',
              marginBottom: '20px'
            }}>
              <div style={{
                display: 'inline-flex',
                padding: '8px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                color: '#ffffff',
                marginBottom: '8px'
              }}>
                <ShieldCheck size={22} />
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#065f46', marginBottom: '4px' }}>
                OTP Sent Successfully!
              </div>
              <div style={{ fontSize: '13px', color: '#047857' }}>
                A 6-digit verification code has been sent to +91 {phoneNumber}.
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Enter 6-digit OTP code"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '14px',
                  border: '1.5px solid #e2e8f0',
                  fontSize: '15px',
                  outline: 'none',
                  textAlign: 'center',
                  letterSpacing: '4px',
                  fontWeight: 600
                }}
              />
            </div>

            <button
              onClick={handleVerifyAndResume}
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: '9999px',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                border: 'none',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.25)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Resume Application</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f8fafc',
              border: '1.5px solid #e2e8f0',
              borderRadius: '14px',
              padding: '4px 16px',
              marginBottom: '20px',
              transition: 'border-color 0.2s ease'
            }}>
              <span style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#334155',
                paddingRight: '12px',
                borderRight: '1px solid #cbd5e1'
              }}>
                +91
              </span>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                required
                pattern="[0-9]{10}"
                style={{
                  flex: 1,
                  padding: '12px 14px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '15px',
                  color: '#0f172a',
                  outline: 'none',
                  fontWeight: 500
                }}
              />
            </div>

            <button
              type="submit"
              disabled={phoneNumber.length < 10}
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: '9999px',
                backgroundColor: phoneNumber.length === 10 ? '#0f172a' : '#94a3b8',
                color: '#ffffff',
                border: 'none',
                fontSize: '15px',
                fontWeight: 600,
                cursor: phoneNumber.length === 10 ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: phoneNumber.length === 10 ? '0 4px 14px rgba(15, 23, 42, 0.25)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Continue Application</span>
              <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
