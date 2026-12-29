/**
 * SEO / GEO helpers for the customer portal (server-safe).
 */

export const SITE_NAME = "amaravisa"
export const SITE_TAGLINE = "Visas without the guesswork"

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  return raw.replace(/\/$/, "")
}

export const OFFICE = {
  legalName: "AmaraVisa India Private Limited",
  streetAddress: "RADHE Times Square, 408, Kudasan",
  addressLocality: "Gandhinagar",
  addressRegion: "Gujarat",
  postalCode: "382421",
  addressCountry: "IN",
  latitude: 23.1564524,
  longitude: 72.6359543,
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "hello@amaravisa.com",
  telephone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+91-80-0000-0000",
}

export const DEFAULT_DESCRIPTION =
  "Premium visa consultancy for Indian passport holders. Transparent fees, human consultants, and on-time filing with amaravisa."

export function absoluteUrl(path = "/") {
  const base = getSiteUrl()
  if (!path || path === "/") return base
  return `${base}${path.startsWith("/") ? path : `/${path}`}`
}

export function formatVisaTypeLabel(type = "") {
  const map = { tourist: "Tourist", business: "Business", transit: "Transit", other_general: "General" }
  return map[type] || String(type).replace(/_/g, " ")
}

const ISSUANCE_LABELS = {
  visa_free: "Visa Free",
  visa_on_arrival: "Visa on Arrival",
  e_visa: "e-Visa",
  sticker_visa: "Sticker Visa",
  arrival_card: "Arrival Card",
}

export function formatVisaFormatLabel(format = "") {
  return ISSUANCE_LABELS[format] || formatVisaTypeLabel(format)
}

export function visaPageTitle(product) {
  if (product?.visa_format === "arrival_card" && product.title) return `${product.title} | ${SITE_NAME}`
  const country = product?.country_name || "Visa"
  const issuance = formatVisaFormatLabel(product?.visa_format || "e_visa")
  const purpose = formatVisaTypeLabel(product?.visa_type)
  return `${country} ${purpose} ${issuance} | ${SITE_NAME}`
}

export function visaPageDescription(product) {
  if (!product) return DEFAULT_DESCRIPTION
  const days = product.processing_time_days
  const country = product.country_name
  if (product.visa_format === "arrival_card") {
    return `${product.title || `${country} arrival card`} with ${SITE_NAME}. We prepare, check and file it before you travel. Transparent fees. For Indian passport holders.`
  }
  const purpose = formatVisaTypeLabel(product.visa_type).toLowerCase()
  const issuance = formatVisaFormatLabel(product.visa_format || "e_visa").toLowerCase()
  return `Apply for a ${country} ${purpose} ${issuance} with ${SITE_NAME}. Transparent fees, dedicated consultant, typical processing ${days} days. For Indian passport holders.`
}

export function buildLocalBusinessJsonLd() {
  const mapsUrl = process.env.NEXT_PUBLIC_OFFICE_MAPS_URL || ""
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${getSiteUrl()}/#organization`,
    name: SITE_NAME,
    legalName: OFFICE.legalName,
    url: getSiteUrl(),
    email: OFFICE.email,
    telephone: OFFICE.telephone,
    image: absoluteUrl("/brand/amaravisa-logo.png"),
    logo: absoluteUrl("/brand/amaravisa-logo.png"),
    description: DEFAULT_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICE.streetAddress,
      addressLocality: OFFICE.addressLocality,
      addressRegion: OFFICE.addressRegion,
      postalCode: OFFICE.postalCode,
      addressCountry: OFFICE.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: OFFICE.latitude,
      longitude: OFFICE.longitude,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    sameAs: mapsUrl ? [mapsUrl] : [],
  }
}

export function buildVisaServiceJsonLd(product) {
  if (!product) return null
  const url = absoluteUrl(`/visa/${product.id}`)
  const govt = Number(product.fees?.govt_fee || 0)
  const service = Number(product.fees?.service_fee || 0)
  const total = govt + service
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.title || `${product.country_name} visa`,
    description: visaPageDescription(product),
    url,
    provider: {
      "@type": "TravelAgency",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    serviceType: `${formatVisaFormatLabel(product.visa_format || "e_visa")} (${formatVisaTypeLabel(product.visa_type)})`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: String(total),
      url,
      availability: "https://schema.org/InStock",
    },
  }
}

export function buildBreadcrumbJsonLd(product) {
  if (!product) return null
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getSiteUrl(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: product.country_name || product.title,
        item: absoluteUrl(`/visa/${product.id}`),
      },
    ],
  }
}

/** Popular footer destinations — matched to live catalog by country_name. */
export const POPULAR_DESTINATION_NAMES = [
  "Singapore",
  "United Arab Emirates",
  "United Kingdom",
  "Australia",
  "Thailand",
]
