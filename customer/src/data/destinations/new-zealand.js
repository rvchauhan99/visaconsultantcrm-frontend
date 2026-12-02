// New Zealand Destination Data & Configuration (Extracted from reference)
export const NEW_ZEALAND_DATA = {
  countryCode: 'NZ',
  countryName: 'New Zealand',
  flagEmoji: '🇳🇿',
  slug: 'new-zealand',
  documentType: 'E-VISA',
  documentFullName: 'New Zealand Tourist E-Visa',
  documentAbbrev: 'NZEV',

  // Hero Section
  title: 'New Zealand Visa for Indians',
  guaranteeDate: '03 Nov 2026',
  guaranteeTime: '12:50 PM',
  guaranteeFullText: 'Visa by 03 Nov 2026, 12:50 PM',

  heroImages: [
    {
      url: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=2400&q=85',
      title: 'Auckland Skyline & Sky Tower',
    },
    {
      url: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=2400&q=85',
      title: 'Milford Sound & Fiordland National Park',
    },
    {
      url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=85',
      title: 'Queenstown & Lake Wakatipu',
    },
    {
      url: 'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?auto=format&fit=crop&w=2400&q=85',
      title: 'Aoraki Mount Cook & Southern Alps',
    },
    {
      url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=2400&q=85',
      title: 'Wellington Waterfront & Hills',
    },
  ],

  // Visa Specifications (5 Metrics from 1501)
  specs: [
    { label: 'Visa Type:', value: 'E-Visa', icon: 'smartphone' },
    { label: 'Length of Stay:', value: 'Upto 180 days', icon: 'calendar' },
    { label: 'Validity:', value: 'Upto 1 years', icon: 'stopwatch' },
    { label: 'Entry:', value: 'Single', icon: 'door' },
    { label: 'Method:', value: 'Paperless', icon: 'folder' },
  ],

  // Pricing
  pricing: {
    govtFee: 24550, // Pay Now (Government Fees)
    serviceFee: 5841, // Pay on approval (amaravisa Fees)
    totalAmount: 30391, // Total Amount
    currency: 'INR',
    guaranteeText: 'Visa by 3rd Nov, 12:50 pm',
  },

  // Requirements Pills
  requirementsPills: [
    { id: 'photo', label: 'Photo', icon: 'camera' },
    { id: 'passport', label: 'Passport', icon: 'passport' },
    { id: 'bank-statement', label: 'Bank Statement', icon: 'receipt' },
    { id: 'itr', label: 'Income Tax Return (ITR)', icon: 'file-text' },
  ],

  // Partners We Work With
  partners: [
    {
      name: 'IATA',
      subtitle: 'International Air Transport Association',
      badge: 'Certified',
      logoType: 'iata',
    },
    {
      name: 'Tourism New Zealand',
      subtitle: 'Official Tourism Board',
      badge: 'Partner',
      logoType: 'tourism_nz',
    },
    {
      name: 'Air New Zealand',
      subtitle: 'National Carrier',
      badge: 'Preferred',
      logoType: 'air_nz',
    },
  ],

  // Process Steps
  processSteps: [
    {
      stepNumber: 1,
      title: 'Apply on amaravisa',
      description: 'Submit your documents on amaravisa — only pay government fee.',
    },
    {
      stepNumber: 2,
      title: 'Your Documents Are Verified',
      description: 'amaravisa verifies your documents and submits to Immigration',
    },
    {
      stepNumber: 3,
      title: 'Your Visa Gets Processed',
      description: 'We work with Immigration to ensure you get your Visa on time.',
      subEvents: [
        {
          text: 'Application has been sent to the immigration supervisor',
          timestamp: '8 Jan, 5:45 AM',
          status: 'ON TIME',
        },
        {
          text: 'Application has been sent to internal intelligence',
          timestamp: '8 Jan, 5:45 AM',
          status: 'ON TIME',
        },
      ],
    },
    {
      stepNumber: 4,
      title: 'Get Your Visa on 03 Nov, 12:50 PM',
      guarantees: [
        {
          condition: 'Your visa is approved on time',
          actionText: 'Pay amaravisa Fee',
          type: 'success',
        },
        {
          condition: 'Your visa is approved even one second after the promised time',
          actionText: 'amaravisa Fee Waived',
          type: 'warning',
        },
        {
          condition: 'Your visa is rejected',
          actionText: 'Government Fee Refunded',
          type: 'danger',
        },
      ],
    },
  ],

  // Turnaround statistics
  statistics: {
    averageDeliveryDate: 'Tuesday, 3 November',
    averageDuration: '13 Days 2 Hrs 15 Mins',
    days: [
      { day: 'Wed', hours: 260 },
      { day: 'Thu', hours: 300 },
      { day: 'Fri', hours: 285 },
      { day: 'Sat', hours: 320 },
      { day: 'Sun', hours: 325 },
      { day: 'Mon', hours: 275 },
      { day: 'Tue', hours: 290 },
    ],
  },

  // Rejection Factors
  rejectionReasons: [
    {
      id: 'expired-passport',
      title: 'Expired Passport',
      description: 'Applying with a passport that has expired or expires within 6 months',
      icon: 'passport',
    },
    {
      id: 'insufficient-funds',
      title: 'Insufficient Funds',
      description: 'Failing to demonstrate enough financial resources to support your stay.',
      icon: 'wallet',
    },
    {
      id: 'criminal-record',
      title: 'Criminal Record',
      description: 'Having a criminal history that disqualifies you from obtaining a visa.',
      icon: 'shield-alert',
    },
    {
      id: 'previous-violations',
      title: 'Previous Visa Violations',
      description: 'Having overstayed or violated the terms of a previous visa.',
      icon: 'alert-triangle',
    },
  ],

  // FAQs
  faqCategories: [
    'General Information',
    'Eligibility & Requirements',
    'Application Process',
    'Refunds, Rejections & Reapplications',
    'Entry & Exit Regulations',
    'Visa Extension & Overstays',
  ],

  faqs: [
    {
      category: 'General Information',
      question: 'What is the New Zealand Tourist E-Visa for Indians?',
      answer: 'The New Zealand Visitor Visa (Visitor E-Visa) is an official travel authorization granting Indian citizens permission to enter New Zealand for tourism, sightseeing, visiting family, or short amateur sports and business consultations for up to 9 months within an 18-month period (commonly issued for stays up to 180 days).',
    },
    {
      category: 'General Information',
      question: 'Can I travel to Australia with a New Zealand visa?',
      answer: 'No. Australia and New Zealand maintain separate immigration systems. You require an Australian ETA or Subclass 600 visa to visit Australia, even if you hold a valid New Zealand visa.',
    },
    {
      category: 'Eligibility & Requirements',
      question: 'What are the financial requirements for New Zealand tourist visa?',
      answer: 'Immigration New Zealand requires proof of at least NZD $1,000 per person per month of stay, or NZD $400 per month if your accommodation is prepaid. This is proven through 6 months of certified bank statements, pay slips, and Income Tax Returns (ITR).',
    },
    {
      category: 'Eligibility & Requirements',
      question: 'Do I need physical passport submission or biometric appointment?',
      answer: 'The New Zealand visa process is 100% paperless and digital through amaravisa. You only need to upload clear color scans of your passport bio pages, passport photograph, and supporting documents online.',
    },
    {
      category: 'Application Process',
      question: 'How does amaravisa guaranteed timeline work for New Zealand?',
      answer: 'We provide an exact guaranteed delivery date and time (e.g. 03 Nov 2026 at 12:50 PM). If your visa decision is delayed by even one second past this timestamp, our entire amaravisa service fee is waived. If rejected, you receive a 100% refund of all fees paid including government fees under amaravisa Protect.',
    },
    {
      category: 'Refunds, Rejections & Reapplications',
      question: 'What happens if my New Zealand visa gets rejected?',
      answer: 'Under the amaravisa Protect guarantee included with every application, you receive a full 100% refund of all fees paid, including the government visa fee of ₹24,550. Our visa experts will also provide a detailed rejection analysis report.',
    },
    {
      category: 'Entry & Exit Regulations',
      question: 'What do I need to present upon arrival in New Zealand?',
      answer: 'Present your valid Indian passport (must be valid for at least 3 months past intended departure), your New Zealand electronic visa approval grant letter, proof of return or onward ticket, and completed New Zealand Traveler Declaration (NZTD).',
    },
    {
      category: 'Visa Extension & Overstays',
      question: 'Can I extend my stay in New Zealand while in the country?',
      answer: 'Yes, you may apply for an extension with Immigration New Zealand before your current visitor visa expires, provided you have genuine reasons and sufficient funds to support your extended stay.',
    },
  ],

  // Reviews
  reviewsData: {
    overallRating: 4.55,
    ratingText: 'Very Good',
    totalReviews: 16,
    commonKeywords: [
      'Quick Decision',
      'Easy Application',
      'Customer Support',
      'Documentation',
      'On Time',
    ],
    reviews: [
      {
        id: 1,
        author: 'ishika10',
        travelerType: 'Solo',
        rating: 5,
        date: '20 Nov, 2025',
        title: 'New zealand visa',
        body: "I have applied new zealand visa through amaravisa and i got my visa on time with multiple entries, I'll recommend amaravisa to apply any country visa they provide you for sure its a seemless process you need.",
        popular: true,
        platform: 'apple',
      },
      {
        id: 2,
        author: 'Arjun Azad',
        travelerType: 'Solo',
        rating: 5,
        date: '11 Jul, 2025',
        title: 'Super fast and hassle free',
        body: 'Smooth digital process from start to finish. I uploaded my bank statement and passport scans, and the document verification team was proactive in ensuring my funds breakdown met Immigration NZ criteria.',
        popular: false,
        platform: 'google',
      },
      {
        id: 3,
        author: 'Meera Sengupta',
        travelerType: 'Family',
        rating: 5,
        date: '18 Sep, 2025',
        title: 'Guaranteed on time delivery',
        body: 'Was anxious about New Zealand processing timelines, but amaravisa promised Nov 3 and delivered right on schedule. The amaravisa Protect guarantee gave us total peace of mind!',
        popular: false,
        platform: 'google',
      },
    ],
  },

  // Citations / Sources
  editorialSources: [
    {
      name: 'New Zealand Immigration. (Web).',
      url: 'https://www.immigration.govt.nz/',
    },
    {
      name: 'New Zealand Government. (Web).',
      url: 'https://www.govt.nz/',
    },
    {
      name: 'New Zealand Ministry of Foreign Affairs & Trade. (Web).',
      url: 'https://www.mfat.govt.nz/',
    },
  ],
};
