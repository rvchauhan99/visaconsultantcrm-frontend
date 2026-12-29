"use client";

import { useState } from "react";
import { Calendar, Check, ChevronLeft, ChevronRight, FileText, QrCode, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

export default function StepsSlider({ country, docName, steps, onApply, applyLabel }) {
  const [current, setCurrent] = useState(0);
  const index = Math.min(current, steps.length - 1);
  const step = steps[index];
  const isLast = index === steps.length - 1;
  const bead = ((index + 1) / (steps.length + 1)) * 100;

  return (
    <Section id="steps" title={`How to get a ${country} ${docName} on amaravisa`}>
      <div className={cn(cardClass, "p-5 sm:p-8 flex flex-col min-h-[480px]")}>
        <div className="relative w-full py-4 mb-2" aria-hidden="true">
          <div className="absolute top-1/2 inset-x-0 h-px bg-slate-200" />
          <div className="flex items-center justify-between px-2">
            {Array.from({ length: 37 }, (_, i) => (
              <span key={i} className={cn("w-px", i % 4 === 0 ? "h-4 bg-slate-400" : "h-2 bg-slate-200")} />
            ))}
          </div>
          <span
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 px-3.5 py-1 rounded-full bg-white border-2 border-visa text-visa text-[11px] font-black shadow-md whitespace-nowrap transition-all duration-500"
            style={{ left: `${bead}%` }}
          >
            Step {index + 1}
          </span>
        </div>

        <div key={index} className="my-auto py-4 text-center space-y-6 animate-in fade-in duration-300" aria-live="polite" data-testid="country-step">
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{step.title}</h3>
            {step.description ? <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p> : null}
          </div>
          <StepVisual step={step} />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setCurrent(index - 1)}
            disabled={index === 0}
            className="px-3 sm:px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous
          </button>
          <div className="flex items-center gap-1.5">
            {steps.map((s, i) => (
              <button
                key={`${s.title}-${i}`}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to step ${i + 1}`}
                aria-current={i === index ? "step" : undefined}
                className={cn("h-2 rounded-full transition-all cursor-pointer", i === index ? "w-6 bg-visa" : "w-2 bg-slate-200 hover:bg-slate-300")}
              />
            ))}
          </div>
          <button
            type="button"
            data-testid="country-step-next"
            onClick={() => (isLast ? onApply() : setCurrent(index + 1))}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5 cursor-pointer"
          >
            {isLast ? applyLabel : "Next step"}
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Section>
  );
}

function StepVisual({ step }) {
  const items = step.items || [];

  if (step.visual === "checklist" && items.length) {
    return (
      <ul className="max-w-xs mx-auto rounded-3xl bg-slate-50/70 border border-slate-200/90 p-6 text-left space-y-3.5">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-3 animate-in fade-in slide-in-from-left-2 fill-mode-both" style={{ animationDelay: `${i * 150}ms` }}>
            <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 ring-2 ring-emerald-200">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-900">{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (step.visual === "questions" && items.length) {
    return (
      <ul className="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
        {items.slice(0, 3).map((q) => (
          <li key={q} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-4">
            <p className="text-xs font-semibold text-slate-800 leading-snug">{q}</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs font-bold text-center" aria-hidden="true">
              <span className="py-1.5 rounded-lg bg-slate-900 text-white">Yes</span>
              <span className="py-1.5 rounded-lg bg-slate-100 text-slate-600">No</span>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (step.visual === "scan") {
    return (
      <div className="max-w-xs mx-auto rounded-3xl bg-white border border-slate-200 shadow-md p-6 relative overflow-hidden" aria-hidden="true">
        <div className="country-scan-beam absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-visa to-transparent" />
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-16 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-400">
            <FileText className="w-6 h-6" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-3/4 rounded bg-slate-200" />
            <div className="h-2.5 w-1/2 rounded bg-slate-200" />
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
              <Sparkles className="w-2.5 h-2.5" /> Details filled in
            </span>
          </div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl space-y-1.5">
          <div className="h-1.5 rounded bg-emerald-400/70" />
          <div className="h-1.5 w-5/6 rounded bg-cyan-300/70" />
        </div>
      </div>
    );
  }

  if (step.visual === "appointment") {
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white border border-slate-200 shadow-md p-5 sm:p-6 space-y-4" aria-hidden="true">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Calendar className="w-4 h-4 text-visa" /> Appointment slots
        </div>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span
              key={i}
              className={cn("py-3 rounded-2xl text-xs font-bold", i === 4 ? "bg-visa text-white shadow-lg ring-4 ring-visa/25" : "bg-slate-50 text-slate-600")}
            >
              {i === 4 ? <Check className="w-4 h-4 mx-auto" /> : d}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (step.visual === "card") {
    return (
      <div className="w-44 mx-auto rounded-[28px] border-4 border-slate-900 bg-white shadow-xl p-4 space-y-3" aria-hidden="true">
        <div className="h-2 w-16 mx-auto rounded-full bg-slate-200" />
        <div className="text-[11px] font-black tracking-wider text-visa uppercase">Arrival card</div>
        <QrCode className="w-20 h-20 mx-auto text-slate-900" strokeWidth={1.25} />
        <div className="space-y-1.5">
          <div className="h-2 rounded bg-slate-200" />
          <div className="h-2 w-2/3 mx-auto rounded bg-slate-200" />
        </div>
      </div>
    );
  }

  if (step.visual === "approved") {
    return (
      <div className="flex justify-center" aria-hidden="true">
        <div className="w-40 h-40 rounded-full border-4 border-dashed border-visa p-2 -rotate-6 bg-white shadow-xl">
          <div className="w-full h-full rounded-full border-2 border-visa flex items-center justify-center">
            <span className="px-3 py-1 border-2 border-visa rounded-md text-base font-black tracking-widest text-visa">APPROVED</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
