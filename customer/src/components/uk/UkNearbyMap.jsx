'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Globe, Plus, Minus, Maximize2, ShieldCheck, ArrowRight } from 'lucide-react';

export function UkNearbyMap() {
  const [selectedCountry, setSelectedCountry] = useState('United Kingdom');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mapType, setMapType] = useState('map');

  // Exact coordinates matching public/images/google_map_europe.png framing
  const pins = [
    {
      name: 'United Kingdom',
      flag: '🇬🇧',
      label: '24 Nov',
      x: 28.4,
      y: 48.0,
      href: '/uk',
      category: 'Target Destination',
    },
    {
      name: 'Ireland',
      flag: '🇮🇪',
      label: '06 Nov',
      x: 16.0,
      y: 52.0,
      href: '/visa/ireland',
      category: 'Common Travel Area',
    },
    {
      name: 'France',
      flag: '🇫🇷',
      label: '05 Nov',
      x: 38.5,
      y: 78.0,
      href: '/france',
      category: 'Schengen Area',
    },
    {
      name: 'Netherlands',
      flag: '🇳🇱',
      label: '12 Nov',
      x: 45.2,
      y: 57.0,
      href: '/netherlands',
      category: 'Schengen Area',
    },
    {
      name: 'Germany',
      flag: '🇩🇪',
      label: '20 Nov',
      x: 56.0,
      y: 61.0,
      href: '/germany',
      category: 'Schengen Area',
    },
    {
      name: 'Switzerland',
      flag: '🇨🇭',
      label: '08 Nov',
      x: 51.5,
      y: 80.0,
      href: '/switzerland',
      category: 'Schengen Area',
    },
    {
      name: 'Austria',
      flag: '🇦🇹',
      label: '03 Nov',
      x: 64.5,
      y: 76.0,
      href: '/austria',
      category: 'Schengen Area',
    },
    {
      name: 'Czechia',
      flag: '🇨🇿',
      label: '22 Nov',
      x: 67.0,
      y: 67.0,
      href: '/czech-republic',
      category: 'Schengen Area',
    },
    {
      name: 'Italy',
      flag: '🇮🇹',
      label: '12 Nov',
      x: 60.0,
      y: 91.0,
      href: '/italy',
      category: 'Schengen Area',
    },
    {
      name: 'Denmark',
      flag: '🇩🇰',
      label: '04 Nov',
      x: 56.0,
      y: 40.0,
      href: '/denmark',
      category: 'Schengen Area',
    },
    {
      name: 'Norway',
      flag: '🇳🇴',
      label: '05 Nov',
      x: 56.5,
      y: 18.0,
      href: '/norway',
      category: 'Schengen Area',
    },
    {
      name: 'Sweden',
      flag: '🇸🇪',
      label: '22 Apr',
      x: 73.0,
      y: 20.0,
      href: '/sweden',
      category: 'Schengen Area',
    },
  ];

  const activeCountryData = pins.find((p) => p.name === selectedCountry) || pins[0];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.2, 1.4));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.2, 1));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section id="uk-nearby-map" className="space-y-5 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
              <Globe className="w-3 h-3 mr-1" />
              Regional European Network
            </span>
            <span className="text-xs text-slate-400">Guaranteed Delivery Dates</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Nearby countries to United Kingdom
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Explore guaranteed delivery dates for UK and neighboring Schengen / non-Schengen destinations.
          </p>
        </div>
      </div>

      {/* Google Maps Container */}
      <div className="relative w-full h-[380px] sm:h-[460px] md:h-[500px] rounded-2xl sm:rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm bg-[#B7DAF7] select-none">
        {/* Zoomable Map Layer */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <Image
            src="/images/google_map_europe.png"
            alt="Google Map of Europe showing neighboring UK destinations"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover pointer-events-none"
            style={{
              filter: mapType === 'satellite' ? 'contrast(1.15) saturate(1.1) brightness(0.95)' : 'none',
            }}
          />

          {/* Interactive Country Date Pins */}
          {pins.map((pin) => {
            const isSelected = selectedCountry === pin.name;
            const isUk = pin.name === 'United Kingdom';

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
                      : isUk
                      ? 'bg-white text-slate-900 border-2 border-[#585CE5] shadow-md hover:scale-105'
                      : 'bg-white text-slate-800 border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.14)] hover:bg-slate-50 hover:shadow-lg hover:scale-105'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : isUk
                        ? 'bg-[#585CE5] text-white'
                        : 'bg-[#585CE5]/10 text-[#585CE5]'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span className="tracking-tight">{pin.label}</span>
                </div>

                {/* Country Name Tooltip on Hover */}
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

          {activeCountryData.href && activeCountryData.name !== 'United Kingdom' && (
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
