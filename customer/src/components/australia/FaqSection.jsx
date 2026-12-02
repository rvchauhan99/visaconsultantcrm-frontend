'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { AUSTRALIA_DATA } from '@/data/destinations/australia';

export default function FaqSection({ faqs: customFaqs }) {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = customFaqs || AUSTRALIA_DATA.faqs || [];

  const toggleFaq = (index) => {
    setOpenIndex(prev => prev === index ? null : index);
  };

  return (
    <section id="faqs" className="max-w-[1000px] mx-auto my-12 sm:my-20 px-4 sm:px-6">
      <h2 style={{
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)',
        fontWeight: 600,
        color: '#111827',
        marginBottom: '32px',
        letterSpacing: '-0.02em'
      }}>
        Frequently asked questions
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              style={{
                borderBottom: '1px dashed #cbd5e1',
                padding: '24px 0',
                transition: 'background-color 0.15s ease'
              }}
            >
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => toggleFaq(idx)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0,
                  fontSize: '17px',
                  fontWeight: 600,
                  color: '#0f172a',
                  lineHeight: 1.4
                }}
              >
                <span style={{ paddingRight: '20px' }}>{faq.q}</span>
                <div style={{
                  flexShrink: 0,
                  color: '#334155',
                  transition: 'transform 0.2s ease',
                  transform: isOpen ? 'rotate(90deg)' : 'none'
                }}>
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>

              {isOpen && (
                <div style={{
                  marginTop: '14px',
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: 1.6,
                  paddingRight: '32px',
                  animation: 'fadeIn 0.2s ease forwards'
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
