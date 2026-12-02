// Dynamic per-country FAQ loader for all 29 European Schengen Destinations
// Each country's FAQs are code-split into src/data/destinations/faqs/<slug>.json
// so visiting one country only downloads that country's FAQs.

export async function loadCountryFaqs(slug) {
  const normalized = (slug || 'switzerland').toLowerCase().trim();
  try {
    const mod = await import(`./faqs/${normalized}.json`);
    return Array.isArray(mod.default) ? mod.default : [];
  } catch {
    try {
      const fallback = await import('./faqs/switzerland.json');
      return Array.isArray(fallback.default) ? fallback.default : [];
    } catch {
      return [];
    }
  }
}

// Lightweight fallback helper for synchronous callers
export function getCountrySpecificFaqs(slug, countryName = 'Europe', dailySpend = '€90') {
  return [
    {
      question: `Do Indians need a visa for ${countryName}?`,
      answer: `Yes, citizens holding an Indian passport must obtain a valid Schengen visa before visiting ${countryName}. There is no visa on arrival facility.`,
    },
    {
      question: `What are the tourist visa requirements for ${countryName}?`,
      answer: `Requirements include a valid passport (6 months validity), confirmed flight reservation, verifiable hotel bookings, 6-month bank statements showing ${dailySpend} per day, 3-year ITR, employment NOC, and €30,000 Schengen travel insurance.`,
    },
    {
      question: `How long is the processing time for ${countryName}?`,
      answer: `Standard consular processing generally takes 10 to 15 calendar days from the date of your biometric appointment at the VFS application center.`,
    },
    {
      question: `Can I visit other Schengen countries on my ${countryName} visa?`,
      answer: `Yes! ${countryName} is part of the 29-member Schengen Area, allowing unrestricted travel across all member countries once stamped.`,
    },
  ];
}
