"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Section } from "./primitives";

/** One topic at a time: what it is like with us, and without. */
export default function Comparison({ rows }) {
  const [open, setOpen] = useState(0);
  const index = Math.min(open, rows.length - 1);
  const row = rows[index];

  return (
    <Section id="comparison" title="Compare" intro="With us, or on your own? Here is what differs." center>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Topics">
        {rows.map((r, i) => (
          <button
            key={`${r.topic}-${i}`}
            type="button"
            aria-pressed={i === index}
            onClick={() => setOpen(i)}
            data-testid={`comparison-${i}`}
            className={cn(
              "min-w-[92px] rounded-full border px-5 py-2 text-sm font-semibold transition cursor-pointer",
              i === index ? "bg-slate-950 border-slate-950 text-white" : "bg-white border-slate-200 text-slate-700 hover:border-slate-400",
            )}
          >
            {r.topic}
          </button>
        ))}
      </div>
      <div className="rounded-[32px] bg-[radial-gradient(closest-side,#dfe1fb,transparent)] px-4 py-10 sm:py-14 text-center" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-wider text-visa">With amaravisa</p>
        <p className="font-display text-3xl sm:text-4xl font-medium text-indigo-950 leading-tight max-w-2xl mx-auto mt-3 text-balance" data-testid="comparison-ours">{row.ours}</p>
        <div className="h-px bg-indigo-200 max-w-xl mx-auto my-8" />
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">On your own</p>
        <p className="text-base font-medium text-slate-700 max-w-md mx-auto mt-2 text-balance">{row.other}</p>
      </div>
    </Section>
  );
}
