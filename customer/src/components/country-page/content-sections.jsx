import { Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, cardClass } from "./primitives";

/** `plain`: without the card around it. */
export function About({ title, text, plain = false }) {
  return (
    <Section id="about" title={title}>
      <div className={cn(!plain && [cardClass, "p-5 sm:p-7"], "space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed")}>
        {text.split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </Section>
  );
}

export function Highlights({ highlights }) {
  return (
    <Section id="highlights" title="Why amaravisa?">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((h, i) => (
          <li key={`${h.title}-${i}`} className={cn(cardClass, "p-5 flex items-start gap-4")}>
            <span className="w-9 h-9 rounded-full bg-visa/10 text-visa flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">{h.title}</h3>
              {h.description ? <p className="text-sm text-slate-600 leading-relaxed mt-1">{h.description}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The same reasons as a list with lines between them. */
export function Benefits({ title, items }) {
  return (
    <Section id="highlights" title={title}>
      <ul className="divide-y divide-slate-200">
        {items.map((h, i) => (
          <li key={`${h.title}-${i}`} className="py-5 flex items-start gap-4">
            <span className="w-11 h-11 rounded-full border border-slate-200 text-visa flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{h.title}</h3>
              {h.description ? <p className="text-sm text-slate-600 leading-relaxed mt-1">{h.description}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Also shown to the customer after applying, on the status page. */
export function TipList({ tips }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {tips.map((t, i) => (
        <li key={`${t.title}-${i}`} className="rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-visa shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t.title}</h3>
            {t.description ? <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{t.description}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function TravelTips({ tips }) {
  return (
    <Section id="travel-tips" title="Good to know before you go">
      <TipList tips={tips} />
    </Section>
  );
}
