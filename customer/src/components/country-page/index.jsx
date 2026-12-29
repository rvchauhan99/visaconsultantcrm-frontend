"use client";

import { INR, formatInDate, guaranteedByDate, guaranteedByDateTime, formatVisaType } from "@/lib/utils";
import AppointmentCenters from "./appointment-centers";
import BannerLayout from "./banner-layout";
import Comparison from "./comparison";
import { About, Highlights, TravelTips } from "./content-sections";
import { BonusDestinations, Cities } from "./destination-sections";
import DocumentsSection from "./documents-section";
import Faqs from "./faqs";
import CountryHero from "./hero";
import PricingCard from "./pricing-card";
import { Requirements } from "./process";
import StepsSlider from "./steps-slider";
import { Partners, RejectionReasons, Reviews, Sources } from "./trust-sections";
import VisaInfo from "./visa-info";

// The site can be live a little before the server that sends the newer parts
const NEWER_PARTS = { hero_points: [], highlights: [], travel_tips: [], requirements: [], comparison: [] };

/** "{days}" in a heading is the processing time of the chosen plan. */
const withDays = (text, days) => (text || "").replaceAll("{days}", days === 1 ? "1 day" : `${days} days`);

/**
 * One page for every country. Fees, plans, dates and documents come from the
 * product master; the rest from the product's page content. A section with no
 * content is left out, so nothing here may name a country.
 *
 * Two layouts, chosen with the content: the price in the banner, or beside the page.
 */
export default function CountryPage({ product, content: saved, groups, variants, selected, onSelect, travelers, onTravelers, fees, onApply, applyLabel }) {
  const content = { ...NEWER_PARTS, ...saved };
  const country = product.country_name;
  const docName = content.document_name || "visa";
  const documents = product.documents || [];
  const days = selected?.processing_time_days ?? product.processing_time_days;
  const title = withDays(content.hero_title, days) || product.title;
  const pricing = { selected, onSelect, travelers, onTravelers, fees, onApply, applyLabel };

  const showDocuments = () =>
    document.getElementById("documents")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="bg-white text-slate-900 pb-24 md:pb-12" data-testid="country-page">
      {content.layout === "banner" ? (
        <BannerLayout
          {...pricing}
          product={product}
          content={content}
          docName={docName}
          documents={documents}
          days={days}
          title={title}
          highlight={withDays(content.hero_highlight, days)}
          groups={groups}
          variants={variants}
        />
      ) : (
        <>
          <CountryHero
            title={title}
            subtitle={content.hero_subtitle}
            images={content.hero_images}
            deliveryText={content.delivery_text || `${formatVisaType(product)} by ${guaranteedByDateTime(days)}`}
            onCheckDocuments={documents.length ? showDocuments : null}
          />
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-12 items-start">
            <div className="lg:order-2 lg:sticky lg:top-24 min-w-0">
              <PricingCard {...pricing} countryCode={product.country_code} content={content} groups={groups} docName={docName} />
            </div>
            <div className="space-y-14 lg:space-y-16 min-w-0">
              <VisaInfo
                product={product}
                selected={selected}
                docName={docName}
                deliveryText={content.delivery_text}
                categoryLabel={content.category_label}
                stats={content.stats}
                timeline={content.timeline}
              />
              {content.about_text ? <About title={content.about_title || `About the ${country} ${docName}`} text={content.about_text} /> : null}
              {content.highlights.length ? <Highlights highlights={content.highlights} /> : null}
              {content.comparison.length ? <Comparison rows={content.comparison} /> : null}
              {content.steps.length ? <StepsSlider country={country} docName={docName} steps={content.steps} onApply={onApply} applyLabel={applyLabel} /> : null}
              {documents.length ? <DocumentsSection documents={documents} note={content.documents_note} /> : null}
              {content.requirements.length ? <Requirements title={documents.length ? "Also keep these ready" : "Required to apply"} items={content.requirements} /> : null}
              {content.appointment_centers.length ? <AppointmentCenters centers={content.appointment_centers} /> : null}
              {content.bonus_destinations.length ? <BonusDestinations country={country} docName={docName} destinations={content.bonus_destinations} /> : null}
              {content.cities.length ? <Cities cities={content.cities} title={content.places_title || undefined} intro={content.places_intro} /> : null}
              {content.travel_tips.length ? <TravelTips tips={content.travel_tips} /> : null}
              {content.rejection_reasons.length ? <RejectionReasons country={country} reasons={content.rejection_reasons} /> : null}
              {content.reviews.length ? <Reviews country={country} docName={docName} reviews={content.reviews} /> : null}
              {content.partners.length ? <Partners partners={content.partners} /> : null}
              {content.faqs.length ? <Faqs country={country} docName={docName} faqs={content.faqs} /> : null}
              {content.sources.length ? <Sources sources={content.sources} reviewedOn={content.reviewed_on} /> : null}
            </div>
          </div>
        </>
      )}

      {/* Phone: price and apply stay in reach, above the floating site menu */}
      <div className="md:hidden fixed bottom-[76px] inset-x-3 z-30 rounded-2xl bg-white/95 backdrop-blur border border-slate-200 shadow-xl px-4 py-2.5 flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-slate-500" suppressHydrationWarning>
            {content.delivery_text || `${docName === "visa" ? "Visa" : docName} by ${formatInDate(guaranteedByDate(days))}`}
          </div>
          <div className="text-lg font-black text-slate-900 tabular-nums">{INR.format(fees.total)}</div>
        </div>
        <button type="button" onClick={onApply} data-testid="apply-now-mobile" className="px-5 py-2.5 rounded-xl bg-visa text-white font-bold text-sm whitespace-nowrap cursor-pointer">
          {applyLabel}
        </button>
      </div>
    </div>
  );
}
