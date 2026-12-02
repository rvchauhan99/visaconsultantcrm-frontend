// Switzerland Destination Data & Configuration
export const SWITZERLAND_DATA = {
  countryCode: 'CH',
  countryName: 'Switzerland',
  flagEmoji: '🇨🇭',
  slug: 'switzerland',
  documentType: 'STICKER',
  documentFullName: 'Switzerland Schengen Sticker Visa',
  documentAbbrev: 'SSV',

  // Hero Section
  title: 'Switzerland Visa for Indians',
  subtitle: 'A 100% assisted application process. Aimed at getting you approved.',
  moneyBackGuarantee: '100% MONEY BACK IF NOT APPROVED',
  heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2400&q=85', // Matterhorn Alpine Peak
  heroMetrics: [
    { label: 'VALID', value: 'UPTO 1 MONTHS' },
    { label: 'ACCESS TO', value: '29 COUNTRIES', isLink: true, linkTarget: '#schengen-access' },
    { label: 'MAX STAY', value: 'UPTO 30 DAYS' }
  ],

  // 29 Schengen Countries list with flags and slugs
  schengenCountries: [
    { name: 'Liechtenstein', flag: '🇱🇮', code: 'LI', slug: 'liechtenstein' },
    { name: 'Lithuania', flag: '🇱🇹', code: 'LT', slug: 'lithuania' },
    { name: 'Luxembourg', flag: '🇱🇺', code: 'LU', slug: 'luxembourg' },
    { name: 'Malta', flag: '🇲🇹', code: 'MT', slug: 'malta' },
    { name: 'Netherlands', flag: '🇳🇱', code: 'NL', slug: 'netherlands' },
    { name: 'Norway', flag: '🇳🇴', code: 'NO', slug: 'norway' },
    { name: 'Poland', flag: '🇵🇱', code: 'PL', slug: 'poland' },
    { name: 'Portugal', flag: '🇵🇹', code: 'PT', slug: 'portugal' },
    { name: 'Romania', flag: '🇷🇴', code: 'RO', slug: 'romania' },
    { name: 'Slovakia', flag: '🇸🇰', code: 'SK', slug: 'slovakia' },
    { name: 'Slovenia', flag: '🇸🇮', code: 'SI', slug: 'slovenia' },
    { name: 'Spain', flag: '🇪🇸', code: 'ES', slug: 'spain' },
    { name: 'Sweden', flag: '🇸🇪', code: 'SE', slug: 'sweden' },
    { name: 'Switzerland', flag: '🇨🇭', code: 'CH', slug: 'switzerland', isActive: true },
    { name: 'Austria', flag: '🇦🇹', code: 'AT', slug: 'austria' },
    { name: 'Belgium', flag: '🇧🇪', code: 'BE', slug: 'belgium' },
    { name: 'Bulgaria', flag: '🇧🇬', code: 'BG', slug: 'bulgaria' },
    { name: 'Croatia', flag: '🇭🇷', code: 'HR', slug: 'croatia' },
    { name: 'Czech Republic', flag: '🇨🇿', code: 'CZ', slug: 'czech-republic' },
    { name: 'Denmark', flag: '🇩🇰', code: 'DK', slug: 'denmark' },
    { name: 'Estonia', flag: '🇪🇪', code: 'EE', slug: 'estonia' },
    { name: 'Finland', flag: '🇫🇮', code: 'FI', slug: 'finland' },
    { name: 'France', flag: '🇫🇷', code: 'FR', slug: 'france' },
    { name: 'Germany', flag: '🇩🇪', code: 'DE', slug: 'germany' },
    { name: 'Greece', flag: '🇬🇷', code: 'GR', slug: 'greece' },
    { name: 'Hungary', flag: '🇭🇺', code: 'HU', slug: 'hungary' },
    { name: 'Iceland', flag: '🇮🇸', code: 'IS', slug: 'iceland' },
    { name: 'Italy', flag: '🇮🇹', code: 'IT', slug: 'italy' },
    { name: 'Latvia', flag: '🇱🇻', code: 'LV', slug: 'latvia' }
  ],

  // Sub Navigation Links
  subNavigation: [
    { label: 'Visa Info', href: '#visa-info' },
    { label: 'Documents', href: '#documents' },
    { label: 'Gov. Fee Breakdown', href: '#gov-fee' },
    { label: 'Why amaravisa', href: '#why-amaravisa' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Additional', href: '#additional' },
    { label: 'FAQs', href: '#faqs' }
  ],

  // Earliest Appointment Centers & Dates
  appointmentCities: [
    { city: 'Ahmedabad', date: 'Monday, 26 October', relative: 'in 2 days', available: true },
    { city: 'Mumbai', date: 'Tuesday, 27 October', relative: 'in 3 days', available: true },
    { city: 'New Delhi', date: 'Monday, 26 October', relative: 'in 2 days', available: true },
    { city: 'Bengaluru', date: 'Wednesday, 28 October', relative: 'in 4 days', available: true },
    { city: 'Chennai', date: 'Thursday, 29 October', relative: 'in 5 days', available: true },
    { city: 'Kolkata', date: 'Tuesday, 27 October', relative: 'in 3 days', available: true },
    { city: 'Pune', date: 'Monday, 26 October', relative: 'in 2 days', available: true },
    { city: 'Hyderabad', date: 'Wednesday, 28 October', relative: 'in 4 days', available: true },
    { city: 'Kochi', date: 'Thursday, 29 October', relative: 'in 5 days', available: true },
    { city: 'Chandigarh', date: 'Friday, 30 October', relative: 'in 6 days', available: true }
  ],

  // Quick Spec Pills
  quickSpecs: [
    { title: 'Length of Stay', value: 'Upto 30 days', icon: 'calendar' },
    { title: 'Validity', value: 'Upto 1 months', icon: 'clock' },
    { title: 'Entry', value: 'Multiple', icon: 'refresh-cw' }
  ],

  // Pricing Structure
  pricing: {
    appointmentFee: 9900,
    serviceFee: 6000,
    currency: 'INR',
    currencySymbol: '₹',
    protectIncluded: true,
    phoneSupport: '+91 97852 52897',
    whatsappSupport: '+919785252897'
  },

  // Government Fee Structure
  governmentFeeStructure: {
    appointment: {
      title: 'Pay when booking appt.',
      name: 'Appointment fee',
      amountINR: 9900,
      description: 'Paid directly to government to facilitate appointments only'
    },
    embassy: {
      title: 'Pay at embassy',
      name: 'Visa Fee',
      amountEUR: 90,
      amountINR: 6000,
      description: 'Paid in person directly to the embassy official, subject to currency conversion'
    }
  },

  // Interactive Profile Scenarios
  profileScenarios: [
    {
      id: 'married-employed-not-traveled',
      marital: 'married',
      employment: 'employed',
      travel: 'not traveled',
      othersAction: 'Process application as is without additional ties',
      othersRisk: 'High risk of rejection due to unproven return intent and social ties to India.',
      amaraAction: 'Asks for marriage certificate and spouse employment / leaves details',
      amaraBenefit: 'Establishes rock-solid family ties and domestic obligations ensuring undeniable return assurance.'
    },
    {
      id: 'single-student-traveled',
      marital: 'single',
      employment: 'student',
      travel: 'traveled',
      othersAction: 'No additional financial backing or sponsor documents',
      othersRisk: 'Embassy doubts financial stability since student has no independent income.',
      amaraAction: "Asks for verified sponsor's 3-month salary slips and bonafide NOC letter",
      amaraBenefit: 'Proves guaranteed financial sponsorship along with continuation of university studies in India.'
    },
    {
      id: 'single-unemployed-not-traveled',
      marital: 'single',
      employment: 'unemployed',
      travel: 'not traveled',
      othersAction: 'Submit simple personal bank account with zero context',
      othersRisk: 'Almost certain refusal under suspicion of seeking employment abroad.',
      amaraAction: 'Builds comprehensive proof of family assets, parental sponsorship, and strong community ties',
      amaraBenefit: 'Restructures your application around legitimate tourism intent and family wealth backing.'
    },
    {
      id: 'married-self-employed-traveled',
      marital: 'married',
      employment: 'self employed',
      travel: 'traveled',
      othersAction: 'Only attaches basic GST registration copy',
      othersRisk: 'Officers question company active operations and genuine liquidity.',
      amaraAction: 'Audits 2-year ITR-V, company current account, and active business contracts',
      amaraBenefit: 'Validates flourishing business operations in India that require the applicant’s presence.'
    }
  ],

  // Embassy-Grade Documents
  embassyDocuments: [
    {
      id: 'flight',
      title: 'Flight Reservations',
      badge: 'Embassy-Grade',
      description: 'Confirmed round-trip flight itineraries with valid live PNR numbers. No need to purchase non-refundable tickets before visa issuance.',
      icon: 'plane'
    },
    {
      id: 'hotel',
      title: 'Hotel Reservations',
      badge: '100% Verifiable',
      description: 'Pre-vetted hotel reservations across Zurich, Lucerne, Interlaken, and Geneva matching your exact travel dates and cover letter itinerary.',
      icon: 'hotel'
    },
    {
      id: 'financial',
      title: 'Financial Review',
      badge: 'Approval-Driven Guidance',
      description: 'In-depth audit of your 6-month bank statement. We ensure sufficient daily balance (€100/day), verify regular salary/income credits, and eliminate red flags.',
      icon: 'wallet'
    },
    {
      id: 'sponsorship',
      title: 'Sponsorship Letter',
      badge: 'Embassy-Approved Format',
      description: 'Legally compliant sponsorship declaration with financial undertaking, relationship proof, and sponsor employment documentation.',
      icon: 'file-text'
    },
    {
      id: 'noc',
      title: 'No Objection Certificate (NOC)',
      badge: 'Custom Drafted',
      description: 'Formal leave authorization letter drafted on company letterhead indicating approved dates of travel and confirmed position upon return.',
      icon: 'check-square'
    },
    {
      id: 'property',
      title: 'Property Ownership',
      badge: 'Only if it strengthens your case',
      description: 'Optional submission of property deeds, fixed deposits, or mutual fund holdings to indisputably cement financial and economic ties to India.',
      icon: 'home'
    }
  ],

  // Why amaravisa Comparison Cards
  whyAmaraCards: [
    {
      number: '01',
      title: 'Document Checklist',
      others: {
        label: 'Others',
        desc: 'Send a generic, one-size-fits-all 25-point checklist leaving you anxious and guessing what applies to you.'
      },
      amara: {
        label: 'amaravisa',
        desc: 'Builds a dynamic checklist customized strictly around your job, marital status, and travel history.'
      }
    },
    {
      number: '02',
      title: 'Verification Depth',
      others: {
        label: 'Others',
        desc: 'Simply forwards your uploaded documents to the appointment center as-is with zero manual scrutiny.'
      },
      amara: {
        label: 'amaravisa',
        desc: 'Visa experts review every single bank statement line, date consistency, and photo dimension with embassy precision.'
      }
    },
    {
      number: '03',
      title: 'Data-Backed Logic',
      others: {
        label: 'Others',
        desc: 'Treats every application in isolation without understanding specific Swiss visa officer tendencies.'
      },
      amara: {
        label: 'amaravisa',
        desc: 'Leverages historical approval data from thousands of successful Swiss Schengen files to predict and plug gaps.'
      }
    },
    {
      number: '04',
      title: 'Risk Prevention',
      others: {
        label: 'Others',
        desc: 'Realizes an issue occurred only when you receive an embassy refusal letter with a standard rejection clause.'
      },
      amara: {
        label: 'amaravisa',
        desc: 'Pre-screens red flags before submission, guiding you to replace weak proofs with authoritative documentation.'
      }
    }
  ],

  // Real Customer Testimonials
  testimonials: [
    {
      name: 'Akshay Awasthy',
      initials: 'AA',
      country: 'Switzerland Schengen',
      rating: 5,
      date: 'Visited Switzerland • Oct 2026',
      review: 'I got my first ever Schengen visa through amaravisa after 2 refusals in the last 3 years through local agents. Their guidance on restructuring my business turnover documents and hotel vouchers made all the difference. Got a multiple-entry visa stamped within 8 days!'
    },
    {
      name: 'Rakesh Khosla',
      initials: 'RK',
      country: 'Switzerland & Greece Tour',
      rating: 5,
      date: 'Visited Zurich & Athens • Sep 2026',
      review: 'amaravisa Team guided me so well. So perfect and spot on with inputs and suggestions. The day-to-day itinerary they crafted was accepted by the Swiss consulate without a single question. Highly recommend their VIP assisted service!'
    },
    {
      name: 'Sneha & Tarun Verma',
      initials: 'SV',
      country: 'Switzerland Honeymoon',
      rating: 5,
      date: 'Visited Interlaken & Zermatt • Oct 2026',
      review: 'Our honeymoon was planned for Switzerland. As newly-weds, we were nervous about the appointment slot in Delhi. amaravisa booked an early slot in 2 days and helped us prepare the sponsor documents flawlessly.'
    },
    {
      name: 'Dr. Vivek Mandyam',
      initials: 'VM',
      country: 'Switzerland Medical Conference',
      rating: 5,
      date: 'Visited Geneva • Aug 2026',
      review: 'The transparency of fees was what won me over. No hidden surprises. Government fee ₹9,900 clearly separated from the service fee. Exceptional turnaround time and 24/7 phone support.'
    }
  ],

  // Red Flag Radar Workflow
  radarWorkflow: [
    { step: 1, label: 'We scan your docs', detail: 'Automated OCR & human expert review check 42 critical compliance points' },
    { step: 2, label: 'We predict the outcome', detail: 'Our algorithm checks your profile strength against recent Swiss approval patterns' },
    { step: 3, label: 'We fix if required', detail: 'We draft personalized cover letters and request supporting proofs to eliminate weak spots' },
    { step: 4, label: 'We provide final packet', detail: 'You receive a complete, indexed dossier ready for your VFS biometric appointment' }
  ],

  // 5-Step S-Curve Process Pathway
  processPathway: [
    {
      step: 1,
      title: 'Provide documents and select appointment',
      desc: 'Complete our simple 5-minute online form and choose your preferred biometric city & date.',
      status: 'Start'
    },
    {
      step: 2,
      title: 'If required, we request additional documents',
      desc: 'Our Swiss visa specialists review your documents within 4 hours. If any paper is missing or ambiguous, we alert you immediately.',
      status: 'Review'
    },
    {
      step: 3,
      title: 'We guide you on all documents & bookings',
      desc: 'We generate your embassy-compliant flight itinerary, hotel vouchers, and cover letter tailored to your profile.',
      status: 'Enhance'
    },
    {
      step: 4,
      title: 'We get you the final packet for submission',
      desc: 'Download your fully indexed, print-ready submission dossier and attend your brief biometric appointment.',
      status: 'Submit'
    },
    {
      step: 5,
      title: 'Visa approved on time! (Or before time)',
      desc: 'Track passport dispatch in real-time. Receive your stamped Swiss Schengen visa delivered to your doorstep.',
      status: 'Approved'
    }
  ],

  // Neighboring Schengen Destinations Carousel
  neighboringDestinations: [
    {
      name: 'France',
      flag: '🇫🇷',
      tag: 'Bordering Switzerland',
      travelTime: '3 hrs by TGV Train',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Italy',
      flag: '🇮🇹',
      tag: 'Bordering Switzerland',
      travelTime: '2 hrs by Bernina Express',
      image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Germany',
      flag: '🇩🇪',
      tag: 'Bordering Switzerland',
      travelTime: '4 hrs by ICE Train',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Austria',
      flag: '🇦🇹',
      tag: 'Bordering Switzerland',
      travelTime: '1 hr 30 mins by Railjet',
      image: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Liechtenstein',
      flag: '🇱🇮',
      tag: 'Customs Union Neighbor',
      travelTime: '40 mins from Zurich',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Czech Republic',
      flag: '🇨🇿',
      tag: 'Same Schengen Visa',
      travelTime: '1 hr 15 mins direct flight',
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Spain',
      flag: '🇪🇸',
      tag: 'Same Schengen Visa',
      travelTime: '2 hrs direct flight',
      image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Greece',
      flag: '🇬🇷',
      tag: 'Same Schengen Visa',
      travelTime: '2 hrs 30 mins direct flight',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Government Relations & Diplomatic Partners
  governmentPartners: [
    { country: 'Morocco', flag: '🇲🇦', note: 'Diplomatic Collaboration' },
    { country: 'Dominican Republic', flag: '🇩🇴', note: 'Consular Processing' },
    { country: 'Papua New Guinea', flag: '🇵🇬', note: 'Official Visa Channel' },
    { country: 'Brazil', flag: '🇧🇷', note: 'Trade & Tourism Mission' },
    { country: 'South Korea', flag: '🇰🇷', note: 'Bilateral Visa Facilitation' },
    { country: 'Solomon Islands', flag: '🇸🇧', note: 'High Commission Partner' }
  ],

  // Complete 14 FAQs
  faqs: [
    {
      question: 'What is the processing time for a Switzerland Schengen visa from India?',
      answer: 'Standard processing takes 10 to 15 calendar days from the date of your biometric appointment at the VFS center. We recommend submitting your application at least 3 to 4 weeks prior to your planned departure date to account for peak tourist seasons.'
    },
    {
      question: 'Is there a visa on arrival in Switzerland for Indian passport holders?',
      answer: 'No. Indian passport holders are required to obtain a valid Schengen visa prior to boarding their flight. There is no visa on arrival facility for tourism or business purposes.'
    },
    {
      question: 'What is the difference between single entry and multiple entry Schengen visa?',
      answer: 'A single-entry visa allows you to enter the Schengen zone once. Once you exit (e.g., fly to the UK or UAE), you cannot re-enter on the same visa. A multiple-entry visa allows you to exit and re-enter the 29 Schengen countries as many times as you like within the validity period, provided total stay does not exceed 90 days in any 180-day window.'
    },
    {
      question: 'Can a housewife or homemaker apply for a Switzerland tourist visa?',
      answer: 'Yes! A housewife can apply by having her spouse act as her financial sponsor. Required documents include the spouse’s employment letter, 6-month bank statement with sufficient balance, 3-year ITR, a formal sponsorship declaration letter, and a copy of the registered marriage certificate.'
    },
    {
      question: 'Can unemployed individuals or freelancers get a Swiss visa?',
      answer: 'Yes. Freelancers can submit client contracts, invoices, 2-year ITR-V, and bank statements showing consistent income flow. Unemployed applicants can be sponsored by immediate family members (parents, siblings, spouse) along with proof of family ties and domestic real estate/assets to demonstrate undeniable return intent.'
    },
    {
      question: 'How much minimum bank balance is required for Switzerland Schengen visa?',
      answer: 'The Swiss Embassy typically expects applicants to demonstrate approximately CHF 100 (around ₹9,500) per person per day of stay. For a 10-day vacation, maintaining a closing balance of at least ₹2,50,000 to ₹3,00,000 in your savings bank account with regular transaction history over the past 6 months is recommended.'
    },
    {
      question: 'Do I need to purchase actual non-refundable flight tickets before applying?',
      answer: 'No! The embassy explicitly advises against purchasing non-refundable air tickets before visa approval. amaravisa provides embassy-compliant, verifiable round-trip flight reservations with valid PNRs specifically designed for visa scrutiny.'
    },
    {
      question: 'What documents prove strong ties to India?',
      answer: 'Strong ties can be demonstrated through permanent employment contracts, employer-approved leave certificates, active business registration/GST, registered residential or commercial property ownership deeds, ongoing university enrollment, and immediate family dependants living in India.'
    },
    {
      question: 'What is amaravisa\'s 100% money back guarantee?',
      answer: 'If your Switzerland visa is refused by the embassy after you have followed all documentation recommendations provided by our visa experts, amaravisa refunds 100% of the service fee paid to us. Your application is truly risk-free.'
    },
    {
      question: 'Can I visit France, Italy, or Germany with my Switzerland visa?',
      answer: 'Yes! Switzerland is part of the 29-member Schengen Area. Once your Swiss visa is stamped, you can travel freely across France, Italy, Germany, Austria, and 25 other Schengen countries without border checks, provided Switzerland is your primary destination or point of first entry.'
    },
    {
      question: 'Do children need to attend the VFS appointment for biometrics?',
      answer: 'Children under 12 years of age are exempt from biometric fingerprinting, but they must still have their biometric photographs taken and submitted. Both parents must sign the minor’s application form.'
    },
    {
      question: 'Is international travel insurance mandatory for Switzerland?',
      answer: 'Yes. The Schengen visa code requires valid overseas medical travel insurance with minimum coverage of €30,000 (approx. ₹28 Lakhs), covering emergency medical evacuation and repatriation. amaravisa helps you select embassy-approved insurance.'
    },
    {
      question: 'What should I carry with me to the VFS Switzerland appointment?',
      answer: 'You must bring: (1) Your original current passport and any previous expired passports, (2) Two recent passport-size photos meeting Schengen specifications, (3) The print-ready submission dossier prepared by amaravisa, (4) Appointment appointment confirmation letter, and (5) Embassy fee payment method.'
    },
    {
      question: 'Can I reschedule my Switzerland visa appointment if an emergency arises?',
      answer: 'Yes. You can reschedule your appointment up to 2 times via the VFS appointment portal at least 48 working hours prior to your scheduled slot without losing your appointment booking fee.'
    }
  ],

  // Cross-sell Visas
  crossSellVisas: [
    { country: 'Thailand', flag: '🇹🇭', type: 'Instant Digital Arrival Card', href: '/thailand', time: '10 Mins' },
    { country: 'Malaysia', flag: '🇲🇾', type: 'Digital Arrival Card (MDAC)', href: '/malaysia', time: '30 Mins' },
    { country: 'United Kingdom', flag: '🇬🇧', type: 'Standard Visitor Visa', href: '/uk', time: 'Guaranteed by 24 Nov' },
    { country: 'Canada', flag: '🇨🇦', type: 'Sticker Visitor Visa', href: '/canada', time: 'Guaranteed by 22 Jan' }
  ]
};
