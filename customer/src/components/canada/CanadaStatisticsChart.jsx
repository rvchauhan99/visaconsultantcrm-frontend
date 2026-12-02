'use client';

import React, { useState } from 'react';
import { Info, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';

export function CanadaStatisticsChart() {
  const [activeTab, setActiveTab] = useState('PROCESSING_TIME');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Graph Data points (Wed to Tue) for processing time in hours (~2325 hrs = ~96.8 days)
  const processingData = [
    { day: 'Wed', hours: 2310, label: '96d 6h' },
    { day: 'Thu', hours: 2360, label: '98d 8h' },
    { day: 'Fri', hours: 2325, label: '96d 21h', isCurrent: true },
    { day: 'Sat', hours: 2180, label: '90d 20h' },
    { day: 'Sun', hours: 2380, label: '99d 4h' },
    { day: 'Mon', hours: 2280, label: '95d 0h' },
    { day: 'Tue', hours: 2290, label: '95d 10h' },
  ];

  const approvalData = [
    { day: 'Wed', rate: 96.1 },
    { day: 'Thu', rate: 96.4 },
    { day: 'Fri', rate: 96.3, isCurrent: true },
    { day: 'Sat', rate: 95.8 },
    { day: 'Sun', rate: 96.8 },
    { day: 'Mon', rate: 96.2 },
    { day: 'Tue', rate: 96.5 },
  ];

  // SVG dimensions
  const svgWidth = 460;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 25;

  // Max value 2600 hr
  const maxY = 2600;

  const getYCoord = (hours) => {
    const usableHeight = svgHeight - 2 * paddingY;
    const ratio = hours / maxY;
    return svgHeight - paddingY - ratio * usableHeight;
  };

  const getXCoord = (index) => {
    const usableWidth = svgWidth - 2 * paddingX;
    return paddingX + (index / (processingData.length - 1)) * usableWidth;
  };

  // Generate SVG path for processing curve
  const points = processingData.map((d, i) => `${getXCoord(i)},${getYCoord(d.hours)}`);
  const curvePath = `M ${points.join(' L ')}`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Statistics on Canada Visa
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Main Container */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-100 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('PROCESSING_TIME')}
            className={`text-xs sm:text-sm font-bold tracking-wider uppercase transition relative pb-3 cursor-pointer ${
              activeTab === 'PROCESSING_TIME'
                ? 'text-slate-900'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            VISA PROCESSING TIME
            {activeTab === 'PROCESSING_TIME' && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#585CE5] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('APPROVAL_RATING')}
            className={`text-xs sm:text-sm font-bold tracking-wider uppercase transition relative pb-3 cursor-pointer ${
              activeTab === 'APPROVAL_RATING'
                ? 'text-slate-900'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            APPROVAL RATING
            {activeTab === 'APPROVAL_RATING' && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#585CE5] rounded-full" />
            )}
          </button>
        </div>

        {/* Content Section */}
        {activeTab === 'PROCESSING_TIME' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Subpanel */}
            <div className="md:col-span-5 space-y-3.5 pr-0 md:pr-4">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <span>What is this?</span>
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                This shows the average time a visa decision took to be delivered on
              </p>

              <div className="inline-block px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                Friday, 22 January
              </div>

              <div className="pt-2">
                <span className="block text-2xl sm:text-3xl font-extrabold text-[#2563EB] tracking-tight">
                  96 Days 21 Hrs 18 Mins
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Calculated across verified IRCC biometrics to passport dispatch.
                </span>
              </div>
            </div>

            {/* Right Subpanel: Line Graph */}
            <div className="md:col-span-7 bg-slate-50/70 rounded-2xl p-3 sm:p-4 border border-slate-100 overflow-x-auto">
              <div className="relative w-full sm:min-w-[340px]">
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto overflow-visible">
                  {/* Horizontal Gridlines & Y-Axis Labels */}
                  {[2600, 1950, 1300, 650, 0].map((val) => {
                    const y = getYCoord(val);
                    return (
                      <g key={val}>
                        <line
                          x1={paddingX}
                          y1={y}
                          x2={svgWidth - 10}
                          y2={y}
                          stroke="#E2E8F0"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                        />
                        <text
                          x={svgWidth - 5}
                          y={y + 4}
                          textAnchor="start"
                          className="text-[10px] fill-slate-400 font-medium"
                        >
                          {val} hr
                        </text>
                      </g>
                    );
                  })}

                  {/* Dashed Connecting Line */}
                  <path
                    d={curvePath}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Data Points */}
                  {processingData.map((d, i) => {
                    const cx = getXCoord(i);
                    const cy = getYCoord(d.hours);
                    const isHovered = hoveredPoint === i;
                    const isCurrent = d.isCurrent;

                    return (
                      <g
                        key={d.day}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPoint(i)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isHovered ? 6 : isCurrent ? 5 : 4}
                          className={`${
                            isCurrent
                              ? 'fill-[#2563EB] stroke-white stroke-2'
                              : 'fill-white stroke-[#2563EB] stroke-2 hover:fill-[#2563EB]'
                          } transition-all`}
                        />

                        {/* Tooltip on hover or current */}
                        {(isHovered || (hoveredPoint === null && isCurrent)) && (
                          <g>
                            <rect
                              x={cx - 30}
                              y={cy - 28}
                              width="60"
                              height="20"
                              rx="6"
                              className="fill-slate-900"
                            />
                            <text
                              x={cx}
                              y={cy - 14}
                              textAnchor="middle"
                              className="text-[10px] font-bold fill-white"
                            >
                              {d.hours} hrs
                            </text>
                          </g>
                        )}

                        {/* X-Axis Labels */}
                        <text
                          x={cx}
                          y={svgHeight - 5}
                          textAnchor="middle"
                          className={`text-[11px] font-semibold ${
                            isCurrent ? 'fill-slate-900 font-bold' : 'fill-slate-400'
                          }`}
                        >
                          {d.day}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        ) : (
          /* Approval Rating Tab View */
          <div className="space-y-4 py-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#585CE5] text-white flex items-center justify-center font-bold text-sm">
                  96%
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">amaravisa Historical Success Benchmark</h4>
                  <p className="text-xs text-slate-500">Consistent above 95% across all 2024-2026 application intakes.</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                +42.3% vs Industry Standard
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 pt-2 text-center">
              {approvalData.map((d, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-400 font-medium block">{d.day}</span>
                  <span className="text-sm font-extrabold text-slate-800 mt-1 block">{d.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
