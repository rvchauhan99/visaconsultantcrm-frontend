'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Plus, Minus, Maximize2, ShieldCheck, ArrowRight, Globe } from 'lucide-react';

export function NewZealandNearbyMap() {
  const [selectedCountry, setSelectedCountry] = useState('New Zealand');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mapType, setMapType] = useState('map');

  // Exact coordinates matching public/images/google_map_new_zealand.png framing
  const pins = [
    {
      name: 'New Zealand',
      flag: '🇳🇿',
      label: '04 Nov',
      x: 77.9,
      y: 49.5,
      href: '/new-zealand',
      category: 'Target Destination',
      note: 'Wellington / National Consular Hub',
    },
    {
      name: 'Auckland',
      flag: '🇳🇿',
      label: '04 Nov',
      x: 78.9,
      y: 23.8,
      href: '/new-zealand',
      category: 'North Island',
      note: 'Primary Port of Entry',
    },
    {
      name: 'Queenstown',
      flag: '🇳🇿',
      label: '04 Nov',
      x: 51.6,
      y: 86.6,
      href: '/new-zealand',
      category: 'South Island',
      note: 'Adventure Tourism Gateway',
    },
    {
      name: 'Australia',
      flag: '🇦🇺',
      label: '08 Nov',
      x: 18.0,
      y: 48.0,
      href: '/australia',
      category: 'Trans-Tasman Neighbor',
      note: 'Direct 3-hour flight across Tasman Sea',
    },
    {
      name: 'Fiji',
      flag: '🇫🇯',
      label: '12 Nov',
      x: 88.0,
      y: 12.0,
      href: '/visa/fiji',
      category: 'South Pacific Network',
      note: 'Popular Island Extension Route',
    },
  ];

  const activeCountryData = pins.find((p) => p.name === selectedCountry) || pins[0];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.2, 1.4));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.2, 1));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section id="nz-nearby-map" className="space-y-4 scroll-mt-24">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
            <Globe className="w-3 h-3 mr-1" />
            Trans-Tasman & Pacific Network
          </span>
          <span className="text-xs text-slate-400">Guaranteed Delivery Dates</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Nearby countries to New Zealand
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
        <p className="text-xs sm:text-sm text-slate-500 mt-2">
          Explore guaranteed delivery timelines for New Zealand eTA, Visitor Visas, and neighboring Oceanic destinations.
        </p>
      </div>

      {/* Google Maps Container */}
      <div className="relative w-full h-[380px] sm:h-[460px] md:h-[500px] rounded-2xl sm:rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm bg-[#AADAFF] select-none">
        {/* Zoomable Map Layer */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <Image
            src="/images/google_map_new_zealand.png"
            alt="Google Map of New Zealand and surrounding destinations"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover pointer-events-none"
            style={{
              filter: mapType === 'satellite' ? 'contrast(1.15) saturate(1.1) brightness(0.95)' : 'none',
            }}
          />

          {/* Interactive Date Pins */}
          {pins.map((pin) => {
            const isSelected = selectedCountry === pin.name;
            const isTarget = pin.name === 'New Zealand';

            return (
              <button
                key={pin.name}
                type="button"
                onClick={() => setSelectedCountry(pin.name)}
                className="absolute z-20 transition-all duration-200 group focus:outline-none"
                style={{
                  left: `${pin.x}%`,
                  top: `${pin.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`${pin.name} guaranteed delivery ${pin.label}`}
              >
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#585CE5] text-white shadow-lg ring-4 ring-[#585CE5]/30 scale-110 z-30'
                      : isTarget
                      ? 'bg-white text-slate-900 border-2 border-[#585CE5] shadow-md hover:scale-105'
                      : 'bg-white text-slate-800 border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.14)] hover:bg-slate-50 hover:shadow-lg hover:scale-105'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : isTarget
                        ? 'bg-[#585CE5] text-white'
                        : 'bg-[#585CE5]/10 text-[#585CE5]'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span className="tracking-tight">{pin.label}</span>
                </div>

                {/* Destination Name Tooltip on Hover */}
                <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-slate-900/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-md z-40">
                  {pin.flag} {pin.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Google Maps Map Type Toggle (Top-Left) */}
        <div className="absolute top-3 left-3 z-30 flex items-center bg-white rounded-md shadow-md border border-slate-200/80 p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMapType('map')}
            className={`px-3 py-1 rounded transition-colors ${
              mapType === 'map' ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Map
          </button>
          <button
            type="button"
            onClick={() => setMapType('satellite')}
            className={`px-3 py-1 rounded transition-colors ${
              mapType === 'satellite'
                ? 'bg-slate-100 text-slate-900 font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Satellite
          </button>
        </div>

        {/* Google Maps Zoom Controls (Right Side) */}
        <div className="absolute right-3 bottom-16 z-30 flex flex-col bg-white rounded-md shadow-md border border-slate-200/80 overflow-hidden divide-y divide-slate-100">
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-2 hover:bg-slate-50 text-slate-700 active:bg-slate-100 transition-colors"
            title="Zoom in"
            aria-label="Zoom in"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-2 hover:bg-slate-50 text-slate-700 active:bg-slate-100 transition-colors"
            title="Zoom out"
            aria-label="Zoom out"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-2 hover:bg-slate-50 text-slate-700 active:bg-slate-100 transition-colors"
            title="Reset map"
            aria-label="Reset map"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Selected Country Delivery Timeline Card (Bottom-Left above Google watermark) */}
        <div className="absolute bottom-11 left-3 sm:left-4 z-30 max-w-[260px] sm:max-w-xs p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 text-slate-900 shadow-xl transition-all">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#585CE5]">
              Delivery Timeline
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">
              <ShieldCheck className="w-2.5 h-2.5" />
              Verified
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-base leading-none">{activeCountryData.flag}</span>
            <span className="text-sm font-black text-slate-900">{activeCountryData.name}</span>
          </div>

          <p className="text-xs text-slate-600 mt-1">
            Expected delivery schedule:{' '}
            <strong className="text-slate-900 font-bold">{activeCountryData.label}</strong>
          </p>

          {activeCountryData.href && activeCountryData.name !== 'New Zealand' && (
            <Link
              href={activeCountryData.href}
              className="mt-2.5 inline-flex items-center justify-between w-full px-2.5 py-1 text-[11px] font-bold text-[#585CE5] bg-[#585CE5]/5 hover:bg-[#585CE5]/10 rounded-lg transition-colors border border-[#585CE5]/20"
            >
              <span>Explore {activeCountryData.name} Visa</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>

        {/* Google Maps Authentic Watermark (Bottom-Left) */}
        <div className="absolute bottom-2 left-3 z-30 pointer-events-none select-none flex items-center">
          <span className="font-semibold text-[13px] tracking-tight bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded shadow-xs text-slate-700 font-sans flex items-center gap-0.5">
            <span className="text-[#4285F4] font-bold">G</span>
            <span className="text-[#EA4335] font-bold">o</span>
            <span className="text-[#FBBC05] font-bold">o</span>
            <span className="text-[#4285F4] font-bold">g</span>
            <span className="text-[#34A853] font-bold">l</span>
            <span className="text-[#EA4335] font-bold">e</span>
          </span>
        </div>

        {/* Google Maps Legal & Terms (Bottom-Right) */}
        <div className="absolute bottom-1 right-2 z-30 pointer-events-none text-[10px] text-slate-600/80 bg-white/70 backdrop-blur-xs px-1.5 py-0.5 rounded select-none">
          Map data ©2026 Google | Terms
        </div>
      </div>
    </section>
  );
}
