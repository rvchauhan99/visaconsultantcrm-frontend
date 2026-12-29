"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, ClipboardList, FileCheck2, HelpCircle } from "lucide-react";
import { schemaForProfile } from "@/lib/applicantProfile";
import { eligibilityResult, firstUnanswered, prefillFromEligibility, readEligibility, saveEligibility, toggleOption } from "@/lib/eligibility";
import { track } from "@/lib/telemetry";
import { cn } from "@/lib/utils";

// On phones the buttons stay in view, above the floating menu
const ACTIONS = "max-md:sticky max-md:bottom-0 max-md:z-30 max-md:-mx-4 max-md:px-4 max-md:pt-3 max-md:pb-3 max-md:border-t max-md:border-border max-md:bg-white/95 max-md:backdrop-blur";

/** A few questions, one per screen, then what helps and what to prepare. No account needed. */
export default function EligibilityCheck({ schema, productId, onStart }) {
  const questions = schema.eligibility_questions;
  const [answers, setAnswers] = useState(() => readEligibility(productId).answers);
  // questions.length = the result
  const [index, setIndex] = useState(() => {
    const open = firstUnanswered(questions, answers);
    return open < 0 ? questions.length : open;
  });
  const headingRef = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: "auto" });
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  const go = (to) => {
    moved.current = true;
    setIndex(to);
    if (to === questions.length) track("eligibility_completed", { product_id: productId });
  };

  const question = questions[index];
  const given = (question && answers[question.id]) || [];
  const answered = question ? firstUnanswered([question], answers) < 0 : true;

  const choose = (option) => {
    const next = { ...answers, [question.id]: toggleOption(question, given, option) };
    setAnswers(next);
    saveEligibility(productId, { answers: next, started: false });
    if (!question.multiple) go(index + 1);
  };

  const percent = Math.round((index / questions.length) * 100);

  return (
    <div className="visa-theme mx-auto max-w-2xl px-4 md:px-6 py-6 md:py-10 pb-32" data-testid="eligibility-check">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl" aria-hidden="true">{schema.country_flag}</span>
        <div className="min-w-0">
          <p className="text-sm text-ink-muted">Eligibility check</p>
          <p className="font-semibold text-navy truncate">{schema.title}</p>
        </div>
        <Link href={`/visa/${productId}`} className="ml-auto shrink-0 text-sm text-ink-muted hover:text-navy" data-testid="eligibility-exit">
          Exit
        </Link>
      </div>

      <div className="mb-8">
        <p className="text-xs font-semibold text-ink-muted mb-1.5" data-testid="eligibility-percent">You&apos;re {percent}% done</p>
        <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Eligibility check progress">
          <div className="h-full rounded-full bg-gradient-to-r from-visa to-pink-500 transition-[width] duration-500" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {question ? (
        <section key={question.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300" data-testid={`eligibility-q-${index}`}>
          <h1 ref={headingRef} tabIndex={-1} id="eligibility-question" className="font-display text-2xl md:text-3xl text-navy outline-none">{question.question}</h1>
          {question.multiple ? <p className="mt-1 text-sm text-ink-muted">Choose all that apply.</p> : null}

          <div role="group" aria-labelledby="eligibility-question" className="mt-6 space-y-3">
            {question.options.map((o, i) => {
              const selected = given.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(o)}
                  data-testid={`eligibility-option-${i}`}
                  className={cn(
                    "w-full min-h-14 rounded-2xl border px-5 py-3.5 text-left font-medium flex items-center gap-3 transition-colors cursor-pointer",
                    selected ? "border-navy bg-navy/5 text-navy ring-1 ring-navy" : "border-border bg-white text-ink hover:border-navy/50",
                  )}
                >
                  <span className="flex-1">{o.label}</span>
                  <span className={cn("w-5 h-5 shrink-0 border flex items-center justify-center", question.multiple ? "rounded-md" : "rounded-full", selected ? "bg-navy border-navy text-white" : "border-slate-300")}>
                    {selected ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : null}
                  </span>
                </button>
              );
            })}
          </div>

          {question.why ? (
            <details className="group mt-6 rounded-2xl bg-slate-50 px-5 py-3.5 text-sm">
              <summary className="flex items-center gap-2 font-medium text-navy cursor-pointer list-none [&::-webkit-details-marker]:hidden" data-testid="eligibility-why">
                <HelpCircle className="w-4 h-4" aria-hidden="true" /> Why we ask
                <ChevronDown className="w-4 h-4 ml-auto transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-2 text-ink-muted">{question.why}</p>
            </details>
          ) : null}

          <div className={cn("mt-8 flex items-center justify-between gap-3", ACTIONS)}>
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} data-testid="eligibility-back" className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-navy disabled:invisible cursor-pointer">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
            </button>
            {question.multiple || answered ? (
              <PrimaryButton onClick={() => go(index + 1)} disabled={!answered} data-testid="eligibility-continue">Continue</PrimaryButton>
            ) : null}
          </div>
        </section>
      ) : (
        <Result schema={schema} answers={answers} headingRef={headingRef} onBack={() => go(0)} onStart={onStart} />
      )}
    </div>
  );
}

function Result({ schema, answers, headingRef, onBack, onStart }) {
  const { good, prepare } = eligibilityResult(schema.eligibility_questions, answers);
  const { profile } = prefillFromEligibility(schema, answers);
  const documents = schemaForProfile(schema, profile).documents.filter((d) => d.required !== false);
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-6" data-testid="eligibility-result">
      <div>
        <h1 ref={headingRef} tabIndex={-1} className="font-display text-2xl md:text-3xl text-navy outline-none">
          {prepare.length ? "You can apply. Prepare these points first" : "You can apply. Nothing in your answers needs extra care"}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          This is guidance based on your answers. The visa officer makes the decision.
        </p>
      </div>

      <Notes title="Prepare before you apply" notes={prepare} icon={ClipboardList} tone="bg-amber-50 border-amber-200 text-amber-700" testId="eligibility-prepare" />
      <Notes title="What supports your application" notes={good} icon={CheckCircle2} tone="bg-emerald-50 border-emerald-200 text-emerald-700" testId="eligibility-good" />

      {documents.length ? (
        <details className="group rounded-2xl border border-border bg-white p-5" data-testid="eligibility-documents">
          <summary className="flex items-center gap-2 font-semibold text-navy cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <FileCheck2 className="w-5 h-5" aria-hidden="true" /> Documents you may need: up to {documents.length}
            <ChevronDown className="w-4 h-4 ml-auto transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-2 text-sm text-ink-muted">A few more questions in the application can shorten this list.</p>
          <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-ink">
            {documents.map((d) => (
              <li key={d.doc_key} className="flex gap-2">
                <Check className="w-4 h-4 mt-0.5 text-navy shrink-0" aria-hidden="true" /> {d.name}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <div className={cn("flex items-center justify-between gap-3", ACTIONS)}>
        <button type="button" onClick={onBack} data-testid="eligibility-change" className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-navy cursor-pointer">
          Change answers
        </button>
        <PrimaryButton onClick={onStart} data-testid="eligibility-start">Start application</PrimaryButton>
      </div>
    </section>
  );
}

function Notes({ title, notes, icon: Icon, tone, testId }) {
  if (!notes.length) return null;
  return (
    <div className={cn("rounded-2xl border p-5", tone)} data-testid={testId}>
      <h2 className="flex items-center gap-2 font-semibold"><Icon className="w-5 h-5" aria-hidden="true" /> {title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-ink list-disc pl-5">
        {notes.map((note) => <li key={note}>{note}</li>)}
      </ul>
    </div>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
    <button type="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-visa px-7 py-3 text-sm font-bold text-white hover:bg-visa-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer" {...props}>
      {children} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
