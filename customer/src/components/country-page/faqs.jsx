"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

const ALL = "All topics";

export default function Faqs({ country, docName, faqs }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [open, setOpen] = useState(0);

  const rows = useMemo(() => faqs.map((f, i) => ({ ...f, key: i })), [faqs]);
  const categories = useMemo(() => [...new Set(rows.map((f) => f.category).filter(Boolean))], [rows]);
  const q = query.trim().toLowerCase();
  const visible = rows.filter(
    (f) => (category === ALL || f.category === category) && (!q || `${f.question} ${f.answer}`.toLowerCase().includes(q)),
  );

  return (
    <Section id="faqs" title={`Questions about the ${country} ${docName}`}>
      {rows.length > 5 ? (
        <label className="relative block">
          <span className="sr-only">Search questions</span>
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions"
            data-testid="country-faq-search"
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-visa focus:bg-white transition"
          />
        </label>
      ) : null}

      {categories.length > 1 ? (
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible [scrollbar-width:none]" role="group" aria-label="Question topics">
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer",
                category === c ? "bg-visa text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length ? (
        <ul className={cn(cardClass, "divide-y divide-slate-100 overflow-hidden")}>
          {visible.map((f) => {
            const isOpen = open === f.key;
            return (
              <li key={f.key} data-testid="country-faq">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : f.key)}
                  className="w-full p-4 sm:p-5 flex items-start justify-between gap-3 text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-900 leading-snug">{f.question}</span>
                  {isOpen
                    ? <Minus className="w-4 h-4 text-visa shrink-0 mt-0.5" aria-hidden="true" />
                    : <Plus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />}
                </button>
                {isOpen ? <p className="px-4 sm:px-5 pb-5 -mt-1 text-sm text-slate-600 leading-relaxed whitespace-pre-line">{f.answer}</p> : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="p-8 text-center bg-slate-50 rounded-3xl border border-slate-200 text-sm text-slate-600">No answers match your search.</p>
      )}
    </Section>
  );
}
