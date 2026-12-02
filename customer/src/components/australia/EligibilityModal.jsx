'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Check, X, Headphones } from 'lucide-react';
import EligibilityReportView from './EligibilityReportView.jsx';
import { applicationsApi } from '@/lib/api/applications';

export default function EligibilityModal({ isOpen, onClose, onStartApplication }) {
  // Stages:
  // 'welcome': Landing overview card (exact user with Twelve Apostles)
  // 'resume': Phone entry to resume application
  // 0: Knocking on embassy doors loader
  // 1: Travel history
  // 2: Bank account balance
  // 3: Employment status
  // 4: Denied visa to Australia?
  // 5: Know anyone in Australia ?
  // 6: Connect with advisor?
  // 7: Eligibility Confirmed celebration
  const [stage, setStage] = useState(0);

  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedEmployment, setSelectedEmployment] = useState('');
  const [selectedIncome, setSelectedIncome] = useState('');
  const [selectedDenied, setSelectedDenied] = useState('');
  const [selectedKnowAnyone, setSelectedKnowAnyone] = useState('');
  const [selectedAdvisorPrefs, setSelectedAdvisorPrefs] = useState([]);
  const [selectedAdvisorPref, setSelectedAdvisorPref] = useState('Live video guidance');

  useEffect(() => {
    if (isOpen) {
      setStage(0);
      const timer = setTimeout(() => {
        setStage(1);
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (stage === 'advisor_connecting') {
      const timer = setTimeout(() => {
        setStage(7);
      }, 2300);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  if (!isOpen) return null;

  const handleTogglePlace = (place) => {
    if (place === 'First international trip') {
      setSelectedPlaces(['First international trip']);
    } else {
      setSelectedPlaces(prev => {
        const withoutFirst = prev.filter(p => p !== 'First international trip');
        if (withoutFirst.includes(place)) {
          return withoutFirst.filter(p => p !== place);
        } else {
          return [...withoutFirst, place];
        }
      });
    }
  };

  const handleToggleAdvisorPref = (pref) => {
    setSelectedAdvisorPref(pref);
    setSelectedAdvisorPrefs([pref]);
  };

  const handlePreviousQuestion = () => {
    if (stage === 'income') {
      setStage(3);
    } else if (stage === 4) {
      if (selectedEmployment === 'Employed' || selectedEmployment === 'Self Employed') {
        setStage('income');
      } else {
        setStage(3);
      }
    } else if (stage === 'advisor_connecting') {
      setStage(6);
    } else if (stage > 1) {
      setStage(prev => prev - 1);
    } else {
      onClose();
    }
  };

  const progressPercentage = {
    1: 20,
    2: 35,
    3: 40,
    'income': 43,
    4: 52, // Image 1 shows about half progress
    5: 68, // Image 2 shows about 68% progress
    6: 85, // Image 3 shows about 85% progress
    'advisor_connecting': 96,
    7: 100
  }[stage] || 10;

  const advisorContentMap = {
    'Live video guidance': {
      symbols: [
        ['▶', '●'],
        ['■', '✦']
      ],
      symbolColor: '#4f46e5',
      leadWord: 'Scheduling',
      gradientText: 'video guidance',
      gradient: 'linear-gradient(90deg, #ec4899 0%, #f97316 100%)',
      subtitle: 'Matching your profile with a certified Australia visa expert for a 1-on-1 face-to-face document walkthrough'
    },
    'Whatsapp chat': {
      symbols: [
        ['💬', '✓'],
        ['●', '✦']
      ],
      symbolColor: '#059669',
      leadWord: 'Connecting',
      gradientText: 'WhatsApp concierge',
      gradient: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
      subtitle: 'Setting up your verified WhatsApp desk for instant document reviews, status updates, and 24/7 advisor support'
    },
    'Chat support': {
      symbols: [
        ['💬', '⚡'],
        ['⠇', '✦']
      ],
      symbolColor: '#4f46e5',
      leadWord: 'Initializing',
      gradientText: 'chat support',
      gradient: 'linear-gradient(90deg, #ec4899 0%, #f97316 100%)',
      subtitle: 'Connecting your application with our Australia visa desk for real-time messaging and quick answers'
    },
    'Phone call': {
      symbols: [
        ['📞', '⚡'],
        ['●', '✦']
      ],
      symbolColor: '#d97706',
      leadWord: 'Arranging',
      gradientText: 'priority phone call',
      gradient: 'linear-gradient(90deg, #ea580c 0%, #ec4899 100%)',
      subtitle: 'Routing your eligibility assessment to an Australia visa specialist for a direct callback'
    }
  };

  const currentAdvisorContent = advisorContentMap[selectedAdvisorPref] || advisorContentMap['Live video guidance'];
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      animation: 'fadeIn 0.25s ease'
    }}>
      {/* Stage 0: Knocking on embassy doors Loading Screen */}
      {stage === 0 && (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <h2 style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 500,
            color: '#111827',
            marginBottom: '28px',
            textAlign: 'center'
          }}>
            Knocking on embassy doors
          </h2>

          <div style={{
            width: '180px',
            height: '2px',
            background: 'linear-gradient(90deg, #e2e8f0 0%, #4a44f2 50%, #e2e8f0 100%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite linear'
          }} />
        </div>
      )}

      {/* Main Questionnaire Flow (Stages 1 through 6 + Income stage) */}
      {((typeof stage === 'number' && stage >= 1 && stage <= 6) || stage === 'income') && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          position: 'relative'
        }}>
          {/* Top Progress Header */}
          <div style={{
            width: '100%',
            position: 'sticky',
            top: 0,
            backgroundColor: '#ffffff',
            zIndex: 20
          }}>
            {/* Gradient Progress Bar */}
            <div style={{
              width: '100%',
              height: '4px',
              backgroundColor: '#f1f5f9',
              position: 'relative'
            }}>
              <div style={{
                width: `${progressPercentage}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #a855f7 0%, #ec4899 50%, #f97316 100%)',
                transition: 'width 0.4s ease'
              }} />
            </div>

            {/* 43% done pill badge (matching User Reference Picture 2) */}
            {stage === 'income' && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                paddingTop: '8px',
                paddingBottom: '2px'
              }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 14px',
                  borderRadius: '9999px',
                  backgroundColor: '#fdf4ff',
                  border: '1px solid #f5d0fe',
                  color: '#86198f',
                  fontSize: '12px',
                  fontWeight: 600,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                }}>
                  <span>🔥</span>
                  <span>You're 43% done</span>
                </div>
              </div>
            )}

            {/* Top Navigation Row */}
            <div style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '16px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#000', letterSpacing: '-0.5px' }}>amaravisa</span>
                <span style={{ color: '#4a44f2', fontSize: '18px' }}>✈️</span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#64748b',
                  padding: '8px'
                }}
              >
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Questionnaire Body Container */}
          <div style={{
            flex: 1,
            maxWidth: '720px',
            width: '100%',
            margin: '20px auto 80px auto',
            padding: '0 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center'
          }}>
            {/* Previous question button */}
            <button
              onClick={handlePreviousQuestion}
              style={{
                alignSelf: 'flex-start',
                background: 'none',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                color: '#64748b',
                cursor: 'pointer',
                marginBottom: '28px',
                padding: '4px 0'
              }}
            >
              <ArrowLeft size={16} />
              Previous question
            </button>

            {/* STEP 1: Travel History */}
            {stage === 1 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '10px',
                  lineHeight: 1.2
                }}>
                  Have you travelled to any of <span style={{
                    background: 'linear-gradient(90deg, #4f46e5 0%, #a855f7 50%, #ec4899 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    these places?
                  </span>
                </h2>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  color: '#4f46e5',
                  fontWeight: 500,
                  marginBottom: '36px'
                }}>
                  <ShieldCheck size={14} />
                  <span>Why we ask & how it impacts your visa</span>
                </div>

                {/* Places Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '14px',
                  marginBottom: '14px'
                }}>
                  {['United States', 'United Kingdom', 'Schengen Area', 'Other countries'].map((place) => {
                    const isSelected = selectedPlaces.includes(place);
                    return (
                      <button
                        key={place}
                        onClick={() => handleTogglePlace(place)}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                      >
                        <span>{place}</span>
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '6px',
                          border: isSelected ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: isSelected ? '#0f172a' : '#fff',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {isSelected && <Check size={14} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* First International Trip Centered Pill */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
                  <button
                    onClick={() => handleTogglePlace('First international trip')}
                    style={{
                      backgroundColor: '#ffffff',
                      border: selectedPlaces.includes('First international trip') ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                      borderRadius: '16px',
                      padding: '16px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      fontSize: '15px',
                      fontWeight: 500,
                      color: '#0f172a',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>First international trip</span>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '6px',
                      border: selectedPlaces.includes('First international trip') ? 'none' : '1px solid #cbd5e1',
                      backgroundColor: selectedPlaces.includes('First international trip') ? '#0f172a' : '#fff',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {selectedPlaces.includes('First international trip') && <Check size={14} strokeWidth={3} />}
                    </div>
                  </button>
                </div>

                {/* Continue Button */}
                <button
                  disabled={selectedPlaces.length === 0}
                  onClick={() => setStage(2)}
                  style={{
                    backgroundColor: selectedPlaces.length > 0 ? '#0f172a' : '#d1d5db',
                    color: selectedPlaces.length > 0 ? '#ffffff' : '#6b7280',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '16px 48px',
                    fontSize: '15px',
                    fontWeight: 600,
                    cursor: selectedPlaces.length > 0 ? 'pointer' : 'not-allowed',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* STEP 2: Bank Balance */}
            {stage === 2 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '10px',
                  lineHeight: 1.2
                }}>
                  Typically, how much do you hold in your <span style={{
                    background: 'linear-gradient(90deg, #4f46e5 0%, #a855f7 50%, #f97316 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    bank account?
                  </span>
                </h2>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  color: '#4f46e5',
                  fontWeight: 500,
                  marginBottom: '36px'
                }}>
                  <ShieldCheck size={14} />
                  <span>Why we ask & how it impacts your visa</span>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  maxWidth: '440px',
                  margin: '0 auto 36px auto'
                }}>
                  {['Less than ₹5 lakhs', '₹5 lakhs to ₹10 lakhs', 'More than 10 lakhs'].map((amount) => {
                    const isSelected = selectedBank === amount;
                    return (
                      <button
                        key={amount}
                        onClick={() => {
                          setSelectedBank(amount);
                          setTimeout(() => setStage(3), 220);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '18px 24px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{amount}</span>
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: isSelected ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: isSelected ? '#0f172a' : '#fff',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: Employment Status (User Reference Picture 1) */}
            {stage === 3 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '36px',
                  lineHeight: 1.2
                }}>
                  What is your employment <span style={{
                    color: '#6366f1',
                    fontWeight: 600
                  }}>status</span><span style={{
                    color: '#f97316',
                    fontWeight: 600
                  }}>?</span>
                </h2>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '14px',
                  maxWidth: '540px',
                  margin: '0 auto 36px auto'
                }}>
                  {['Student', 'Self Employed', 'Employed', 'Unemployed', 'Retired', 'Homemaker'].map((status) => {
                    const isSelected = selectedEmployment === status;
                    return (
                      <button
                        key={status}
                        onClick={() => {
                          setSelectedEmployment(status);
                          setTimeout(() => {
                            // Only display income question if Self Employed or Employed
                            if (status === 'Self Employed' || status === 'Employed') {
                              setStage('income');
                            } else {
                              setStage(4);
                            }
                          }, 220);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#cbd5e1';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#e2e8f0';
                        }}
                      >
                        <span>{status}</span>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: isSelected ? '2px solid #0f172a' : '1.5px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {isSelected && (
                            <div style={{
                              width: '9px',
                              height: '9px',
                              borderRadius: '50%',
                              backgroundColor: '#0f172a'
                            }} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP: Annual Income (User Reference Picture 2 - Displayed ONLY when Self Employed or Employed) */}
            {stage === 'income' && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '10px',
                  lineHeight: 1.25
                }}>
                  What is your annual <span style={{
                    color: '#3730a3',
                    fontWeight: 600
                  }}>income</span><span style={{
                    color: '#f43f5e',
                    fontWeight: 600
                  }}>?</span>
                </h2>

                {/* Why we ask subtitle */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '12.5px',
                  color: '#2563eb',
                  fontWeight: 500,
                  marginBottom: '36px',
                  cursor: 'pointer'
                }}>
                  <ShieldCheck size={14} />
                  <span>Why we ask & how it impacts your visa</span>
                </div>

                {/* 2x2 Grid of Income Options */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '14px',
                  maxWidth: '540px',
                  margin: '0 auto 36px auto'
                }}>
                  {[
                    'Less than ₹10 lakhs',
                    '₹10 lakhs to 20 lakhs',
                    'More than ₹20 lakhs',
                    'Not applicable'
                  ].map((incomeOption) => {
                    const isSelected = selectedIncome === incomeOption;
                    return (
                      <button
                        key={incomeOption}
                        onClick={() => {
                          setSelectedIncome(incomeOption);
                          setTimeout(() => setStage(4), 220);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#cbd5e1';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#e2e8f0';
                        }}
                      >
                        <span>{incomeOption}</span>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: isSelected ? '2px solid #0f172a' : '1.5px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {isSelected && (
                            <div style={{
                              width: '9px',
                              height: '9px',
                              borderRadius: '50%',
                              backgroundColor: '#0f172a'
                            }} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: Australia Visa Denial (User Reference Image 1) */}
            {stage === 4 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '10px',
                  lineHeight: 1.25
                }}>
                  Were you ever denied a visa to go <span style={{
                    color: '#3b82f6',
                    display: 'inline'
                  }}>to</span>
                  <br />
                  <span style={{
                    background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 40%, #ec4899 75%, #f97316 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline-block'
                  }}>
                    Australia?
                  </span>
                </h2>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  color: '#2563eb',
                  fontWeight: 500,
                  marginBottom: '36px'
                }}>
                  <ShieldCheck size={14} />
                  <span>Why we ask & how it impacts your visa</span>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '16px',
                  maxWidth: '380px',
                  margin: '0 auto 36px auto'
                }}>
                  {['Yes', 'No'].map((ans) => {
                    const isSelected = selectedDenied === ans;
                    return (
                      <button
                        key={ans}
                        onClick={() => {
                          setSelectedDenied(ans);
                          setTimeout(() => setStage(5), 250);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '9999px',
                          padding: '16px 26px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                      >
                        <span>{ans}</span>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: isSelected ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: isSelected ? '#0f172a' : '#fff',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: Know Anyone in Australia ? (User Reference Image 2) */}
            {stage === 5 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)',
                  fontWeight: 600,
                  color: '#111827',
                  marginBottom: '36px',
                  lineHeight: 1.25
                }}>
                  Do you know anyone in <span style={{
                    background: 'linear-gradient(90deg, #4f46e5 0%, #a855f7 45%, #ec4899 80%, #f97316 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    Australia ?
                  </span>
                </h2>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '16px',
                  maxWidth: '380px',
                  margin: '0 auto 36px auto'
                }}>
                  {['yes', 'no'].map((ans) => {
                    const isSelected = selectedKnowAnyone === ans;
                    return (
                      <button
                        key={ans}
                        onClick={() => {
                          setSelectedKnowAnyone(ans);
                          setTimeout(() => setStage(6), 250);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '9999px',
                          padding: '16px 26px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                      >
                        <span>{ans}</span>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: isSelected ? 'none' : '1px solid #cbd5e1',
                          backgroundColor: isSelected ? '#0f172a' : '#fff',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {isSelected && <Check size={12} strokeWidth={3} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 6: Connect with Advisor Preferences (User Reference Picture 1) */}
            {stage === 6 && (
              <div style={{ width: '100%', animation: 'fadeIn 0.25s ease' }}>
                <h2 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
                  fontWeight: 500,
                  color: '#111827',
                  marginBottom: '36px',
                  lineHeight: 1.2
                }}>
                  How would you prefer to connect
                  <br />
                  with
                  <br />
                  <span style={{ color: '#2563eb' }}>your </span>
                  <span style={{ color: '#9333ea' }}>advisor</span>
                  <span style={{ color: '#f97316' }}>?</span>
                </h2>

                {/* 2x2 Advisor Preference Pills */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '14px',
                  maxWidth: '540px',
                  margin: '0 auto 36px auto'
                }}>
                  {[
                    'Live video guidance',
                    'Whatsapp chat',
                    'Chat support',
                    'Phone call'
                  ].map((option) => {
                    const isSelected = selectedAdvisorPref === option;
                    return (
                      <button
                        key={option}
                        onClick={() => {
                          setSelectedAdvisorPref(option);
                          setSelectedAdvisorPrefs([option]);
                          setTimeout(() => {
                            setStage('advisor_connecting');
                          }, 220);
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: isSelected ? '1.5px solid #0f172a' : '1px solid #e2e8f0',
                          borderRadius: '16px',
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '15px',
                          fontWeight: 500,
                          color: '#0f172a',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#cbd5e1';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.borderColor = '#e2e8f0';
                        }}
                      >
                        <span>{option}</span>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          border: isSelected ? '2px solid #0f172a' : '1.5px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {isSelected && (
                            <div style={{
                              width: '9px',
                              height: '9px',
                              borderRadius: '50%',
                              backgroundColor: '#0f172a'
                            }} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Continue Button */}
                <button
                  disabled={!selectedAdvisorPref}
                  onClick={() => setStage('advisor_connecting')}
                  style={{
                    backgroundColor: selectedAdvisorPref ? '#0f172a' : '#cbd5e1',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '16px 48px',
                    fontSize: '15px',
                    fontWeight: 600,
                    cursor: selectedAdvisorPref ? 'pointer' : 'not-allowed',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: selectedAdvisorPref ? '0 4px 14px rgba(15, 23, 42, 0.2)' : 'none'
                  }}
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Floating Expert Call Support Widget inside Questionnaire */}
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
              color: '#4a44f2',
              flexShrink: 0
            }}>
              <Headphones size={20} />
            </div>

            <div style={{ marginRight: '6px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                Talk to our Australia visa expert
              </div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>
                Get a call back from an expert
              </div>
            </div>

            <button
              onClick={() => alert("An Australia visa specialist will call you shortly.")}
              style={{
                backgroundColor: '#4a44f2',
                color: '#ffffff',
                border: 'none',
                borderRadius: '9999px',
                padding: '9px 18px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              Call me
            </button>
          </div>
        </div>
      )}

      {/* Intermediate Connecting Screen (User Reference Picture 2 - Customized for each advisor option) */}
      {stage === 'advisor_connecting' && (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: '#ffffff',
          position: 'relative',
          animation: 'fadeIn 0.3s ease'
        }}>
          {/* Top Progress Bar */}
          <div style={{
            width: '100%',
            position: 'sticky',
            top: 0,
            backgroundColor: '#ffffff',
            zIndex: 20
          }}>
            <div style={{
              width: '100%',
              height: '4px',
              backgroundColor: '#f1f5f9'
            }}>
              <div style={{
                width: '95%',
                height: '100%',
                background: 'linear-gradient(90deg, #a855f7 0%, #ec4899 50%, #f97316 100%)',
                transition: 'width 2.2s ease'
              }} />
            </div>

            {/* Top Logo */}
            <div style={{
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '16px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: '#000', letterSpacing: '-0.5px' }}>amaravisa</span>
                <span style={{ color: '#4a44f2', fontSize: '18px' }}>✈️</span>
              </div>
            </div>
          </div>

          {/* Centered Processing Block (Exact layout of Picture 2) */}
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            maxWidth: '680px',
            margin: '0 auto'
          }}>
            {/* 2x2 Symbols */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 26px)',
              gap: '2px 10px',
              justifyContent: 'center',
              alignItems: 'center',
              color: currentAdvisorContent.symbolColor,
              fontSize: '24px',
              fontWeight: 700,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              marginBottom: '20px',
              animation: 'pulse 1.8s infinite ease-in-out'
            }}>
              <span>{currentAdvisorContent.symbols[0][0]}</span>
              <span>{currentAdvisorContent.symbols[0][1]}</span>
              <span>{currentAdvisorContent.symbols[1][0]}</span>
              <span>{currentAdvisorContent.symbols[1][1]}</span>
            </div>

            {/* Main Title with Lead Word + Gradient Phrase */}
            <h2 style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(2rem, 3.6vw, 2.85rem)',
              fontWeight: 500,
              marginBottom: '12px',
              lineHeight: 1.2
            }}>
              <span style={{ color: currentAdvisorContent.symbolColor }}>{currentAdvisorContent.leadWord} </span>
              <span style={{
                background: currentAdvisorContent.gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                {currentAdvisorContent.gradientText}
              </span>
            </h2>

            {/* Explanatory Subtitle */}
            <p style={{
              fontSize: '14px',
              color: '#4b5563',
              maxWidth: '520px',
              margin: '0 auto 28px auto',
              lineHeight: 1.55
            }}>
              {currentAdvisorContent.subtitle}
            </p>

            {/* Shimmer Bar Indicator */}
            <div style={{
              width: '180px',
              height: '2px',
              background: 'linear-gradient(90deg, #e2e8f0 0%, #4a44f2 50%, #e2e8f0 100%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite linear'
            }} />
          </div>

          {/* Floating Expert Call Support Widget */}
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
              onClick={() => alert("An Australia visa specialist will call you shortly.")}
              style={{
                backgroundColor: '#4a44f2',
                color: '#ffffff',
                border: 'none',
                borderRadius: '9999px',
                padding: '9px 18px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              Call me
            </button>
          </div>
        </div>
      )}

      {/* Stage 7: Comprehensive Eligibility Analysis & Results */}
      {stage === 7 && (
        <EligibilityReportView
          selectedPlaces={selectedPlaces}
          selectedBank={selectedBank}
          selectedEmployment={selectedEmployment}
          selectedIncome={selectedIncome}
          selectedDenied={selectedDenied}
          selectedKnowAnyone={selectedKnowAnyone}
          onStartApplication={() => {
            try {
              localStorage.setItem('amaravisa_active_app_AU', JSON.stringify({
                country: 'AU',
                countryName: 'Australia',
                startedAt: Date.now(),
                status: 'IN_PROGRESS',
                eligibility: {
                  places: selectedPlaces,
                  bank: selectedBank,
                  employment: selectedEmployment,
                  income: selectedIncome,
                  denied: selectedDenied,
                  knowAnyone: selectedKnowAnyone,
                  advisorPref: selectedAdvisorPref
                }
              }));
              // Asynchronously persist draft to backend
              applicationsApi.saveDraft({
                visa_product_id: '704af139-bd53-40ac-92e6-2c6d19463b04',
                country_code: 'AUS',
                country_name: 'Australia',
                status: 'DRAFT',
                field_values: {
                  travel_history: selectedPlaces,
                  bank_balance: selectedBank,
                  employment_status: selectedEmployment,
                  annual_income: selectedIncome,
                  visa_denied: selectedDenied,
                  ties_in_australia: selectedKnowAnyone,
                  advisor_preference: selectedAdvisorPref
                }
              }).catch(() => {});
            } catch (e) {}

            if (onStartApplication) {
              onStartApplication();
            } else {
              onClose();
              if (typeof window !== 'undefined') {
                window.location.href = '/australia/apply';
              }
            }
          }}
          onEditAnswers={() => setStage(1)}
          onClose={onClose}
        />
      )}
    </div>
  );
}
