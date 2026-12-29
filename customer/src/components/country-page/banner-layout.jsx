"use client";

import { useEffect, useRef, useState } from "react";
import { BookUser, Check, ChevronDown, CircleUserRound, Landmark, ShieldCheck, User } from "lucide-react";
import { INR, cn, formatInDate, guaranteedByDate } from "@/lib/utils";
import { variantUnitTotal } from "@/lib/visa-variants";
import AppointmentCenters from "./appointment-centers";
import Comparison from "./comparison";
import { About, Benefits, TravelTips } from "./content-sections";
import { BonusDestinations, Places } from "./destination-sections";
import DocumentsSection from "./documents-section";
import Faqs from "./faqs";
import { HeroPhotos } from "./hero";
import Plans from "./plans";
import { FeeHistoryLink, FeeRow, SupportRow, TravellerCount } from "./pricing-card";
import Process, { Requirements } from "./process";
import StepsSlider from "./steps-slider";
import { Partners, RejectionReasons, Reviews, Sources } from "./trust-sections";
import { Stats } from "./visa-info";

// More documents than this get the full list with filters instead of large cards
const FEW_DOCUMENTS = 4;

const SECTION_NAMES = {
  plans: "Visa types",
  about: "About",
  process: "Process",
  requirements: "Required",
  documents: "Documents",
  highlights: "Benefits",
  comparison: "Comparison",
  reviews: "Reviews",
  cities: "Places",
  "travel-tips": "Good to know",
  faqs: "FAQs",
};

/**
 * The price is in the banner and stays beside the page while reading. Chosen per product in
 * Visa products → Page content, best for something small like an e-visa or an arrival card.
 */
export default function BannerLayout({
  product, content, docName, documents, days, title, highlight, groups, variants, selected, onSelect, travelers, onTravelers, fees, onApply, applyLabel,
}) {
  const banner = useRef(null);
  const country = product.country_name;
  const few = documents.length <= FEW_DOCUMENTS;
  const hasProcess = Boolean(content.timeline.length || (few && documents.length));
  const card = { product, variants, selected, onSelect, travelers, onTravelers, fees, onApply, applyLabel };

  return (
    // Serif headings without the accent line, like the banner
    <div className="[&_[data-heading]]:font-display [&_[data-heading]]:font-semibold sm:[&_[data-heading]]:text-[28px] [&_[data-accent]]:hidden">
      <SectionNav
        banner={banner}
        readyText={content.delivery_text || null}
        readyBy={formatInDate(guaranteedByDate(days))}
        docName={docName}
        onApply={onApply}
        applyLabel={applyLabel}
      />

      <div className="max-w-[1240px] mx-auto sm:px-6 lg:px-8 sm:pt-4 lg:grid lg:grid-cols-[minmax(0,1fr)_400px]">
        <section
          ref={banner}
          data-testid="country-hero"
          className="relative lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:min-h-[560px] sm:rounded-3xl lg:rounded-[32px] overflow-hidden bg-slate-900 flex items-center px-5 sm:px-8 lg:pl-20 lg:pr-[440px] pt-16 pb-28 lg:py-14"
        >
          <HeroPhotos images={content.hero_images} title={title} />
          {/* The text runs over the whole photo here, also over its bright parts */}
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          <div className="relative z-10 space-y-5 lg:space-y-6">
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-white tracking-tight leading-[1.15] drop-shadow-lg text-balance">
              <Title title={title} highlight={highlight} />
            </h1>
            {content.hero_subtitle ? <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">{content.hero_subtitle}</p> : null}
            {content.hero_points.length ? (
              <div className="space-y-3">
                {content.hero_points_label ? (
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white">{content.hero_points_label}</p>
                ) : null}
                <ul className="flex flex-wrap gap-2 sm:gap-3" data-testid="hero-points">
                  {content.hero_points.map((p) => (
                    <li key={p} className="inline-flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-2.5 text-sm font-semibold text-white">
                      <PointIcon text={p} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {/* Over the photo first, then beside the sections below it */}
        <div className="relative z-10 px-4 sm:px-6 lg:px-0 -mt-16 lg:mt-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pt-16 lg:pr-8">
          <aside className="lg:sticky lg:top-24" data-testid="country-pricing">
            <PriceCard {...card} />
          </aside>
        </div>

        <div className="lg:col-start-1 lg:row-start-2 min-w-0 px-4 sm:px-6 lg:pl-12 lg:pr-20 divide-y divide-slate-200 [&>*]:py-12 lg:[&>*]:py-16">
          <Plans product={product} groups={groups} selected={selected} onSelect={onSelect} docName={docName} readyText={content.delivery_text} label={content.category_label} />
          {content.stats.length ? <div><Stats stats={content.stats} /></div> : null}
          {content.about_text ? <About plain title={content.about_title || `About the ${country} ${docName}`} text={content.about_text} /> : null}
          {hasProcess ? <Process timeline={content.timeline} documents={few ? documents : []} note={few ? content.documents_note : ""} /> : null}
          {!few ? <DocumentsSection documents={documents} note={content.documents_note} /> : null}
          {content.requirements.length ? <Requirements title={documents.length ? "Also keep these ready" : "Required to apply"} items={content.requirements} /> : null}
          {content.guarantee_title || content.guarantee_text ? (
            <Guarantee title={content.guarantee_title} text={content.guarantee_text} onApply={onApply} applyLabel={applyLabel} />
          ) : null}
          {content.highlights.length ? <Benefits title={`Included with your ${country} ${docName}`} items={content.highlights} /> : null}
          {content.steps.length ? <StepsSlider country={country} docName={docName} steps={content.steps} onApply={onApply} applyLabel={applyLabel} /> : null}
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 divide-y divide-slate-200 [&>*:first-child]:border-t [&>*:first-child]:border-slate-200 [&>*]:py-12 lg:[&>*]:py-16">
        {content.comparison.length ? <Comparison rows={content.comparison} /> : null}
        {content.reviews.length ? <Reviews country={country} docName={docName} reviews={content.reviews} /> : null}
        {content.cities.length ? (
          <Places cities={content.cities} title={content.places_title} intro={content.places_intro} onApply={onApply} applyLabel={applyLabel} />
        ) : null}
        {content.bonus_destinations.length ? <BonusDestinations country={country} docName={docName} destinations={content.bonus_destinations} /> : null}
        {content.appointment_centers.length ? <AppointmentCenters centers={content.appointment_centers} /> : null}
        {content.travel_tips.length ? <TravelTips tips={content.travel_tips} /> : null}
        {content.rejection_reasons.length ? <RejectionReasons country={country} reasons={content.rejection_reasons} /> : null}
        {content.partners.length ? <Partners partners={content.partners} /> : null}
        {content.faqs.length ? <Faqs country={country} docName={docName} faqs={content.faqs} /> : null}
        {content.sources.length ? <div><Sources sources={content.sources} reviewedOn={content.reviewed_on} /></div> : null}
        <div><SupportRow /></div>
      </div>
    </div>
  );
}

/** A document gets its own picture; a tick would say it is already there. */
function PointIcon({ text }) {
  const Icon = /passport/i.test(text) ? BookUser : /photo/i.test(text) ? CircleUserRound : Check;
  return <Icon className="w-4 h-4 text-lime-300" aria-hidden="true" />;
}

/** Colours the chosen words of the title, when they are in it. */
function Title({ title, highlight }) {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-lime-300 underline decoration-2 underline-offset-8">{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}

function PriceCard({ product, variants, selected, onSelect, travelers, onTravelers, fees, onApply, applyLabel }) {
  return (
    <div className="rounded-[36px] border border-slate-200 lg:border-white/40 bg-white/60 lg:bg-white/20 p-1.5 shadow-xl">
      <div className="rounded-[30px] bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex items-baseline gap-2">
          {variants.length > 1 ? <span className="text-sm font-medium text-slate-900">From</span> : null}
          <span className="text-3xl font-semibold text-slate-900 tabular-nums" data-testid="detail-unit-fee">{INR.format(fees.unitTotal)}</span>
          <span className="text-sm text-slate-500">/ traveller</span>
        </div>
        <div className="space-y-2.5 text-sm">
          <FeeRow icon={Landmark} label="Government fee" amount={fees.govtFee / fees.headcount} />
          <FeeRow icon={ShieldCheck} label={`amaravisa fee, with ${fees.gstPercent}% GST`} amount={(fees.serviceFee + fees.serviceGst) / fees.headcount} />
        </div>

        <div className="rounded-2xl border border-slate-200 divide-y divide-slate-200 text-sm">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="flex items-center gap-2.5 font-semibold text-slate-900">
              <User className="w-4 h-4 text-slate-500" aria-hidden="true" /> Travellers
            </span>
            <TravellerCount value={travelers} onChange={onTravelers} />
          </div>
          <PlanRow product={product} variants={variants} selected={selected} onSelect={onSelect} />
          {fees.headcount > 1 ? (
            <div className="flex items-center justify-between px-4 py-3 font-bold text-slate-900">
              <span>Total for {fees.headcount}</span>
              <span className="tabular-nums" data-testid="detail-total-fee">{INR.format(fees.total)}</span>
            </div>
          ) : null}
        </div>

        <ApplyButton onClick={onApply} testId="apply-now" className="w-full h-12 text-base">{applyLabel}</ApplyButton>
        <FeeHistoryLink countryCode={product.country_code} />
      </div>
    </div>
  );
}

function PlanRow({ product, variants, selected, onSelect }) {
  if (!selected) return null;
  const name = product.apply_flow === "arrival_card" ? "Stay" : "Visa type";
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <span className="flex items-center gap-2.5 font-semibold text-slate-900 whitespace-nowrap">
        <span aria-hidden="true">{product.country_flag}</span> {name}
      </span>
      {variants.length > 1 ? (
        <span className="relative min-w-0">
          <select
            aria-label={name}
            data-testid="country-plan"
            value={selected.id}
            onChange={(e) => onSelect(e.target.value)}
            className="w-full appearance-none bg-transparent pr-6 py-1 text-right font-bold text-slate-900 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-visa rounded truncate"
          >
            {variants.map((v) => <option key={v.id} value={v.id}>{v.label} ({INR.format(variantUnitTotal(v))})</option>)}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
        </span>
      ) : (
        <span className="font-bold text-slate-900 text-right">{selected.label}</span>
      )}
    </div>
  );
}

function ApplyButton({ testId, className, ...props }) {
  return (
    <button
      type="button"
      data-testid={testId}
      className={cn("rounded-full bg-visa hover:bg-visa-hover active:scale-[0.98] text-white font-bold shadow-lg shadow-indigo-500/30 transition cursor-pointer", className)}
      {...props}
    />
  );
}

function Guarantee({ title, text, onApply, applyLabel }) {
  return (
    <div data-testid="country-guarantee">
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 to-indigo-950 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
        <ShieldCheck className="w-8 h-8 text-lime-300 shrink-0" aria-hidden="true" />
        <div className="flex-1">
          {title ? <h2 className="text-lg font-semibold text-white">{title}</h2> : null}
          {text ? <p className="text-sm text-slate-300 leading-relaxed mt-1">{text}</p> : null}
        </div>
        <ApplyButton onClick={onApply} className="px-6 h-11 text-sm shrink-0">{applyLabel}</ApplyButton>
      </div>
    </div>
  );
}

/** Takes the place of the site header once the banner is out of view: where you are, when it is ready, apply. */
function SectionNav({ banner, readyText, readyBy, docName, onApply, applyLabel }) {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState("");
  const [sections, setSections] = useState([]);

  useEffect(() => {
    const update = () => {
      // Read from the page itself, as a section without content is not there
      const here = Object.keys(SECTION_NAMES)
        .map((id) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top }))
        .filter((s) => s.top !== undefined)
        .sort((a, b) => a.top - b.top);
      const ids = here.map((s) => s.id);
      setSections((old) => (old.join() === ids.join() ? old : ids));
      setShown((banner.current?.getBoundingClientRect().bottom ?? 1) < 0);
      setActive(here.filter((s) => s.top < 160).at(-1)?.id || "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [banner]);

  return (
    <nav
      aria-label="On this page"
      data-testid="country-section-nav"
      className={cn(
        "hidden md:block fixed top-0 inset-x-0 z-[55] bg-white border-b border-slate-200 transition duration-300",
        shown ? "translate-y-0" : "-translate-y-full invisible",
      )}
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-8 h-20 flex items-center gap-6">
        <ul className="flex-1 min-w-0 h-full flex items-center gap-7 overflow-x-auto [scrollbar-width:none]">
          {sections.map((id) => (
            <li key={id} className="h-full shrink-0">
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "h-full flex items-center text-sm font-medium border-b-2 transition-colors",
                  active === id ? "text-slate-900 border-visa" : "text-slate-500 border-transparent hover:text-slate-900",
                )}
              >
                {SECTION_NAMES[id]}
              </a>
            </li>
          ))}
        </ul>
        <span className="hidden lg:block text-right text-xs text-slate-500 leading-snug" suppressHydrationWarning>
          {readyText ? <span className="font-bold text-slate-900">{readyText}</span> : (
            <>Your {docName} by<br /><span className="font-bold text-slate-900">{readyBy}</span></>
          )}
        </span>
        <ApplyButton onClick={onApply} testId="apply-now-nav" className="px-6 h-11 text-sm shrink-0">{applyLabel}</ApplyButton>
      </div>
    </nav>
  );
}
