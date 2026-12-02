'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Building2,
  AlertCircle,
  Eye,
  Plus,
  Minus,
  Navigation,
  CheckCircle2,
  X,
  Search,
  ExternalLink,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  INDIA_MAP_VIEWBOX,
  INDIA_OUTLINE_PATH,
  UK_APPOINTMENT_CENTERS,
} from './indiaMapData';

export function UkAppointmentCenters() {
  const [activeCenterId, setActiveCenterId] = useState('delhi');
  const [hoveredCenterId, setHoveredCenterId] = useState(null);
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [isLocatorOpen, setIsLocatorOpen] = useState(false);
  const [locatorQuery, setLocatorQuery] = useState('');
  const [zoomScale, setZoomScale] = useState(1);

  const regularCenters = UK_APPOINTMENT_CENTERS.filter((c) => c.tier === 'regular');
  const additionalCenters = UK_APPOINTMENT_CENTERS.filter((c) => c.tier === 'additional');

  const selectedCenter =
    UK_APPOINTMENT_CENTERS.find((c) => c.id === (hoveredCenterId || activeCenterId)) ||
    UK_APPOINTMENT_CENTERS[0];

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.25, 2));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.25, 0.85));
  };

  const filteredLocatorCenters = UK_APPOINTMENT_CENTERS.filter((c) =>
    c.name.toLowerCase().includes(locatorQuery.toLowerCase()) ||
    c.state.toLowerCase().includes(locatorQuery.toLowerCase()) ||
    c.address.toLowerCase().includes(locatorQuery.toLowerCase())
  );

  return (
    <section id="uk-appointment-centers" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Appointment Centers in India
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          There are 19 different appointment centers in India. You are allowed to visit any center, regardless of where you stay.
        </p>
      </div>

      {/* Main ContainerLayout */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT COLUMN: Metric Badges, City Lists & CTA (7 Cols on desktop) */}
          <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100">
            <div>
              {/* Dual Donut Gauge Badges */}
              <div className="grid grid-cols-2 gap-4 pb-6 border-b border-slate-100">
                {/* Gauge 1: Regular Cost Centers (12) */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100"
                        strokeWidth="3.2"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#585CE5]"
                        strokeDasharray="63, 100"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                      12
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 mt-2">
                    Regular Cost Centers
                  </span>
                  <span className="text-[11px] text-emerald-600 font-medium">
                    No extra consular charge
                  </span>
                </div>

                {/* Gauge 2: Additional Cost Centers (7) */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100"
                        strokeWidth="3.2"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-[#3730A3]"
                        strokeDasharray="37, 100"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                      7
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 mt-2">
                    Additional Cost Centers
                  </span>
                  <span className="text-[11px] text-indigo-600 font-medium">
                    +₹9,000 user-pay fee
                  </span>
                </div>
              </div>

              {/* City Lists Split View */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 pb-6">
                {/* Left: 12 Regular Centers List */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Regular Centers
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {regularCenters.slice(0, 7).map((center) => {
                      const isSelected = activeCenterId === center.id;
                      return (
                        <li key={center.id}>
                          <button
                            onClick={() => setActiveCenterId(center.id)}
                            onMouseEnter={() => setHoveredCenterId(center.id)}
                            onMouseLeave={() => setHoveredCenterId(null)}
                            suppressHydrationWarning={true}
                            className={`flex items-center gap-2.5 transition-colors text-left w-full cursor-pointer py-0.5 ${
                              isSelected
                                ? 'text-[#585CE5] font-bold'
                                : 'text-slate-700 hover:text-[#585CE5]'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                                isSelected ? 'bg-[#585CE5] scale-125' : 'bg-[#818CF8]'
                              }`}
                            />
                            <span>{center.name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* View Entire List Trigger */}
                  <button
                    onClick={() => setIsListModalOpen(true)}
                    suppressHydrationWarning={true}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#585CE5] hover:text-[#484CD6] transition-colors cursor-pointer pt-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="underline underline-offset-4">View Entire List ({UK_APPOINTMENT_CENTERS.length})</span>
                  </button>
                </div>

                {/* Right: Additional Cost Notice Card & Cities */}
                <div className="space-y-3">
                  {/* Fee Info Pill Box */}
                  <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100/90 text-xs text-indigo-900 space-y-1.5">
                    <div className="w-5 h-5 rounded-full bg-[#585CE5] text-white flex items-center justify-center font-bold text-[10px]">
                      ₹
                    </div>
                    <p className="text-[11px] leading-relaxed text-indigo-950 font-medium">
                      In some cities, an additional charge of ₹9,000 is applied due to the lower volume of appointments at these centers.
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm pt-1">
                    {additionalCenters.slice(0, 4).map((center) => {
                      const isSelected = activeCenterId === center.id;
                      return (
                        <li key={center.id}>
                          <button
                            onClick={() => setActiveCenterId(center.id)}
                            onMouseEnter={() => setHoveredCenterId(center.id)}
                            onMouseLeave={() => setHoveredCenterId(null)}
                            suppressHydrationWarning={true}
                            className={`flex items-center gap-2.5 transition-colors text-left w-full cursor-pointer py-0.5 ${
                              isSelected
                                ? 'text-[#3730A3] font-bold'
                                : 'text-slate-700 hover:text-[#3730A3]'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                                isSelected ? 'bg-[#3730A3] scale-125' : 'bg-[#4338CA]'
                              }`}
                            />
                            <span>{center.name}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom CTA Action Button */}
            <div className="pt-2">
              <button
                onClick={() => setIsLocatorOpen(true)}
                suppressHydrationWarning={true}
                className="w-full py-3 sm:py-3.5 px-6 rounded-2xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#585CE5]/25 hover:shadow-lg hover:shadow-[#585CE5]/35 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Check Closest Center & Slot Availability</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Authentic Survey of India Map (6 Cols on desktop) */}
          <div className="lg:col-span-6 bg-[#F8FAFC] relative flex flex-col items-center justify-center p-4 sm:p-6 min-h-[460px] overflow-hidden select-none">
            {/* Soft Ocean Grid Effect */}
            <div
              className="absolute inset-0 opacity-[0.4]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, #CBD5E1 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />

            {/* Selected Center Header Pill */}
            <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-2xl border border-slate-200/90 shadow-xs flex items-center gap-2.5">
              <div
                className={`w-3 h-3 rounded-full ${
                  selectedCenter.tier === 'regular' ? 'bg-[#585CE5]' : 'bg-[#3730A3]'
                }`}
              />
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                  {selectedCenter.tier === 'regular' ? 'Regular Center' : 'User-Pay Lounge (+₹9k)'}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {selectedCenter.name}, {selectedCenter.state}
                </span>
              </div>
            </div>

            {/* Map Canvas with Authentic Survey of India Boundary */}
            <div
              className="relative w-full max-w-[380px] aspect-[500/580] transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoomScale})` }}
            >
              <svg
                viewBox={INDIA_MAP_VIEWBOX}
                className="w-full h-full drop-shadow-md"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Subtle Map Glow / Drop Shadow Backing */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="#E2E8F0"
                  transform="translate(1.5, 2)"
                  opacity="0.6"
                />

                {/* Authentic Survey of India Landmass */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Inner State Border Accents / Region Guidance */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="#EEF2FF"
                  opacity="0.3"
                />

                {/* 19 Geographically Positioned Center Pins */}
                {UK_APPOINTMENT_CENTERS.map((center) => {
                  const isActive = (hoveredCenterId || activeCenterId) === center.id;
                  const isRegular = center.tier === 'regular';
                  const pinColor = isRegular ? '#585CE5' : '#3730A3';

                  return (
                    <g
                      key={center.id}
                      onClick={() => setActiveCenterId(center.id)}
                      onMouseEnter={() => setHoveredCenterId(center.id)}
                      onMouseLeave={() => setHoveredCenterId(null)}
                      className="cursor-pointer transition-transform duration-200"
                    >
                      {/* Active Beacon Ripple Ring */}
                      {isActive && (
                        <>
                          <circle
                            cx={center.x}
                            cy={center.y}
                            r="14"
                            fill={pinColor}
                            opacity="0.18"
                            className="animate-ping"
                          />
                          <circle
                            cx={center.x}
                            cy={center.y}
                            r="9"
                            fill="none"
                            stroke={pinColor}
                            strokeWidth="1.8"
                            opacity="0.5"
                          />
                        </>
                      )}

                      {/* Outer White Border Disc */}
                      <circle
                        cx={center.x}
                        cy={center.y}
                        r={isActive ? 6 : 4.5}
                        fill="#FFFFFF"
                        stroke={pinColor}
                        strokeWidth={isActive ? 2 : 1.5}
                        className="transition-all duration-200"
                      />

                      {/* Center Colored Core Pin */}
                      <circle
                        cx={center.x}
                        cy={center.y}
                        r={isActive ? 3.5 : 2.5}
                        fill={pinColor}
                        className="transition-all duration-200"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Floating Detail Tooltip on Active/Hovered Pin */}
            {selectedCenter && (
              <div className="absolute bottom-12 left-4 right-4 sm:left-auto sm:right-16 z-20 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200 shadow-xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-150">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                    <MapPin className="w-3.5 h-3.5 text-[#585CE5]" />
                    <span>{selectedCenter.name}</span>
                  </div>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      selectedCenter.tier === 'regular'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    }`}
                  >
                    {selectedCenter.tier === 'regular' ? 'Regular' : '+₹9,000'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {selectedCenter.address}
                </p>
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-600">
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <Clock className="w-3 h-3" />
                    Slot in {selectedCenter.waitDays}
                  </span>
                  <span className="font-mono text-slate-400">UKVI Biometrics</span>
                </div>
              </div>
            )}

            {/* Zoom Controls (Bottom Right -) */}
            <div className="absolute bottom-4 right-4 z-10 flex flex-col rounded-xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
              <button
                onClick={handleZoomIn}
                suppressHydrationWarning={true}
                title="Zoom in"
                className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer border-b border-slate-100"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleZoomOut}
                suppressHydrationWarning={true}
                title="Zoom out"
                className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Google / Cartographic Watermark (Bottom Left -) */}
            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 text-[10px] text-slate-400">
              <span className="font-bold text-slate-600 tracking-tight">Google</span>
              <span>•</span>
              <span>Map data ©2026 amaravisa</span>
              <span>•</span>
              <span className="hover:underline cursor-pointer">Terms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Directory Modal: View Entire List */}
      {isListModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                  Official Directory
                </span>
                <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl mt-1">
                  All 19 UK Visa Appointment Centers in India
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Operated by UKVI official biometric partners (VFS Global). You can attend biometrics at any location.
                </p>
              </div>

              <button
                onClick={() => setIsListModalOpen(false)}
                suppressHydrationWarning={true}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              {/* Regular Centers */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    12 Regular Appointment Centers (Included in Standard UKVI Fee)
                  </h4>
                  <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    No Additional Fee
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {regularCenters.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setActiveCenterId(c.id);
                        setIsListModalOpen(false);
                      }}
                      className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:border-[#585CE5] hover:bg-white transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs sm:text-sm text-slate-900">{c.name}</span>
                        <span className="text-[10px] text-emerald-600 font-semibold">Slot in {c.waitDays}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {c.address}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Centers */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                    7 Premium User-Pay Centers (+₹9,000 UKVI Lounge Surcharge)
                  </h4>
                  <span className="text-[11px] text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded">
                    +₹9,000 Fee
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {additionalCenters.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setActiveCenterId(c.id);
                        setIsListModalOpen(false);
                      }}
                      className="p-3.5 rounded-2xl border border-indigo-100 bg-indigo-50/30 hover:border-[#3730A3] hover:bg-white transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs sm:text-sm text-slate-900">{c.name}</span>
                        <span className="text-[10px] text-indigo-700 font-semibold">Slot in {c.waitDays}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {c.address}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3 shrink-0 rounded-b-3xl">
              <button
                onClick={() => setIsListModalOpen(false)}
                suppressHydrationWarning={true}
                className="px-5 py-2.5 rounded-xl bg-[#585CE5] hover:bg-[#484CD6] text-white font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
              >
                Close Directory
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Locator Modal: Check Closest Center */}
      {isLocatorOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#585CE5]/10 text-[#585CE5] flex items-center justify-center">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Find Nearest UK Biometric Center</h3>
                  <p className="text-xs text-slate-500">Search by your city or state in India</p>
                </div>
              </div>
              <button
                onClick={() => setIsLocatorOpen(false)}
                suppressHydrationWarning={true}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={locatorQuery}
                onChange={(e) => setLocatorQuery(e.target.value)}
                placeholder="Enter city (e.g., Delhi, Pune, Bangalore)..."
                autoFocus
                suppressHydrationWarning={true}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#585CE5] focus:bg-white transition"
              />
            </div>

            {/* Results List */}
            <div className="max-h-60 overflow-y-auto space-y-2 mb-4 pr-1">
              {filteredLocatorCenters.length > 0 ? (
                filteredLocatorCenters.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setActiveCenterId(c.id);
                      setIsLocatorOpen(false);
                    }}
                    className="p-3 rounded-xl border border-slate-200 hover:border-[#585CE5] hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-xs text-slate-900">{c.name}</span>
                      <span className="text-[11px] text-slate-500 block">{c.state}</span>
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          c.tier === 'regular'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {c.tier === 'regular' ? 'Regular' : '+₹9,000'}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        Slot in {c.waitDays}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No direct center found. Nearest major metro center will be assigned.
                </div>
              )}
            </div>

            <button
              onClick={() => setIsLocatorOpen(false)}
              suppressHydrationWarning={true}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
