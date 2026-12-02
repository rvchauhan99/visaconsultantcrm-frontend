'use client';

import React, { useState } from 'react';
import { Clock, TrendingUp, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { UK_DATA } from '@/data/destinations/uk';

export function UkStatistics() {
  const { statistics } = UK_DATA;
  const [hoveredDay, setHoveredDay] = useState(null);

  // SVG dimensions for chart
  const width = 600;
  const height = 220;
  const paddingX = 40;
  const paddingY = 30;

  // Compute curve points
  const points = statistics.chartData.map((d, i) => {
    const x = paddingX + (i / (statistics.chartData.length - 1)) * (width - 2 * paddingX);
    // hours scale 600 to 800
    const minH = 600;
    const maxH = 820;
    const y = height - paddingY - ((d.hours - minH) / (maxH - minH)) * (height - 2 * paddingY);
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <section id="uk-statistics" className="space-y-6 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <TrendingUp className="w-3 h-3 mr-1" />
              Live Processing Intelligence
            </span>
            <span className="text-xs text-slate-400">UKVI Consular Stream</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Statistics on UK Visa
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time average turnaround benchmark calculated across recent 1,200+ Indian applicant submissions.
          </p>
        </div>
      </div>

      {/* Main Stats Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
        {/* Average turnaround pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div>
            <span className="text-xs font-semibold text-slate-500">Average Processing Time</span>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5 flex items-center gap-2">
              <Clock className="w-6 h-6 text-[#585CE5]" />
              <span>{statistics.averageProcessingPill}</span>
            </div>
          </div>
          <div className="text-xs text-slate-600 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
            Applications initiated on Wednesday will have their visa delivered by:
            <div className="font-bold text-[#585CE5] text-sm mt-0.5">
              {statistics.deliveryDateReference}
            </div>
          </div>
        </div>

        {/* 7-Day Curve Chart */}
        <div className="relative w-full">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>7-Day Turnaround Velocity</span>
            <span>Measured in Hours</span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto min-w-[500px] select-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ukGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#585CE5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#585CE5" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area under curve */}
              <path d={areaD} fill="url(#ukGradient)" />

              {/* Curve line */}
              <path
                d={pathD}
                stroke="#585CE5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Grid guide lines */}
              <line
                x1={paddingX}
                y1={height - paddingY}
                x2={width - paddingX}
                y2={height - paddingY}
                stroke="#E2E8F0"
                strokeWidth="1"
              />

              {/* Data points */}
              {points.map((p, idx) => {
                const isHovered = hoveredDay === p.day;
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredDay(p.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isHovered ? 7 : 4}
                      fill={isHovered ? '#4338CA' : '#585CE5'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      className="transition-all duration-200"
                    />

                    {/* Day Label on X Axis */}
                    <text
                      x={p.x}
                      y={height - 10}
                      textAnchor="middle"
                      className={`text-[11px] font-semibold ${
                        isHovered ? 'fill-[#585CE5] font-bold' : 'fill-slate-400'
                      }`}
                    >
                      {p.day}
                    </text>

                    {/* Tooltip on hover */}
                    {isHovered && (
                      <g>
                        <rect
                          x={p.x - 35}
                          y={p.y - 32}
                          width="70"
                          height="22"
                          rx="6"
                          fill="#1E293B"
                        />
                        <text
                          x={p.x}
                          y={p.y - 17}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          className="text-[10px] font-mono font-bold"
                        >
                          {p.hours} hrs
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Confidence metric callout */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-slate-600"><strong>98.7%</strong> Delivered within promised date</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-slate-600"><strong>100%</strong> Document verification SLA</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-slate-600">Zero hidden fees or surprise charges</span>
          </div>
        </div>
      </div>
    </section>
  );
}
