'use client';

import React, { useState } from 'react';
import { Headphones, Phone, X, CheckCircle } from 'lucide-react';

export function NewZealandFloatingExpert() {
  const [modalOpen, setModalOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phone.trim().length >= 10) {
      setSubmitted(true);
      try {
        const { leadsApi } = await import('@/lib/api/leads');
        await leadsApi.requestInstantCallback({
          fullName: 'New Zealand Portal Visitor',
          phoneNumber: `+91${phone.replace(/\D/g, '')}`,
          countryCode: 'NZ',
          countryName: 'New Zealand',
          currentStep: 'nz_floating_expert',
        });
      } catch (err) {}
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
        setPhone('');
      }, 3000);
    }
  };

  return (
    <>
      {/* Floating Bottom-Right Pill */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-full px-4 py-2.5 shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
        <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#585CE5] flex items-center justify-center shrink-0">
          <Headphones className="w-4 h-4" />
        </div>

        <div className="flex flex-col text-left">
          <span className="text-xs font-bold text-slate-900 leading-tight">
            Talk to our New Zealand visa expert
          </span>
          <span className="text-[11px] text-slate-500 leading-tight">
            Get a call back from an expert
          </span>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="ml-2 px-4 py-1.5 rounded-full bg-[#585CE5] hover:bg-[#484CD6] text-white text-xs font-bold shadow-sm transition active:scale-95 cursor-pointer"
        >
          Call me
        </button>
      </div>

      {/* Callback Request Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#585CE5] flex items-center justify-center mb-2">
                  <Phone className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Get an Instant Callback
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Our certified New Zealand visa specialist will call you within 2 minutes.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Phone Number</label>
                  <div className="flex items-center rounded-xl border border-slate-200 px-3 py-2.5 bg-slate-50 focus-within:ring-2 focus-within:ring-[#585CE5]/20 focus-within:border-[#585CE5]">
                    <span className="text-xs font-bold text-slate-500 mr-2">+91</span>
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent text-sm text-slate-900 focus:outline-none font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
                >
                  Request Callback Now
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3 animate-in fade-in duration-200">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Callback Requested!</h4>
                <p className="text-xs text-slate-500">
                  Our New Zealand travel visa specialist is dialing your number now.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
