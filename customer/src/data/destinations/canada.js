// Canada Destination Data & Configuration
export const CANADA_DATA = {
  countryCode: 'CA',
  countryName: 'Canada',
  flagEmoji: '🇨🇦',
  slug: 'canada',
  documentType: 'STICKER',
  documentFullName: 'Canada Sticker Visa',
  documentAbbrev: 'CSV',

  // Hero Section
  title: 'Canada Visa for Indians',
  highlightText: 'Guaranteed by 22 Jan 2027',
  heroImages: [
    'https://images.unsplash.com/photo-1526406915890-0b5e3c9e2e4c?auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1518643885-9a6d5d7c9fd0?auto=format&fit=crop&w=2000&q=80'
  ],
  heroMetrics: [
    { label: 'TYPE', value: 'STICKER' },
    { label: 'LENGTH OF STAY', value: '180 DAYS' },
    { label: 'VALIDITY', value: 'PASSPORT EXPIRY' },
    { label: 'ENTRY', value: 'MULTIPLE' }
  ],

  // Guarantee
  guaranteeText: 'Visa by 22 Jan 2027 (12:29 AM)',
  guaranteeDate: '22 Jan 2027, 12:29 AM',

  // Pricing
  pricing: {
    govtFee: 12850,
    serviceFee: 8850,
    currency: 'INR',
    guaranteedText: 'Visa by 22 Jan 2027',
    guaranteedDate: '22 Jan 2027, 12:29 AM'
  },

  // Docs Required (employment tabs)
  docsRequiredTabs: ['Employed', 'Business Owner', 'Proprietor', 'Student', 'Retired'],
  docsRequired: [
    { icon: 'passport', title: 'Passport (Front & Back)' },
    { icon: 'id-card', title: 'Aadhar Card' },
    { icon: 'file-text', title: 'Income Tax Returns (ITR)' },
    { icon: 'bank', title: 'Bank Statements' },
    { icon: 'receipt', title: 'Pay Slips' }
  ],

  // Processing Timeline
  processingTimeline: {
    totalTime: '96 Days 21 Hrs 18 Mins',
    steps: [
      { label: 'Submission', time: '2 days', step: 'STEP 1', description: 'Upload documents & fill questionnaire' },
      { label: 'Verification', time: '5 days', step: 'STEP 2', description: 'amaravisa verifies & forwards to Canadian authorities' },
      { label: 'Approval', time: '89 days', step: 'STEP 3', description: 'Visa sticker issued and mailed' }
    ]
  },

  // Approval Rate Analytics
  approvalAnalytics: {
    amaravisa: { users: '8k+', rate: '96.3%' },
    industry: { users: '132k+', rate: '54%' }
  },

  // Visa Unlocks
  visaUnlocks: [
    { country: 'South Korea', badge: 'FREE VISA', image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2cbd0?auto=format&fit=crop&w=600&q=80' },
    { country: 'Georgia', badge: 'FREE VISA', image: 'https://images.unsplash.com/photo-1505842465776-3f69a09c5b4c?auto=format&fit=crop&w=600&q=80' },
    { country: 'Philippines', badge: 'FREE VISA', image: 'https://images.unsplash.com/photo-1526401485004-2c9f2c4f6c2d?auto=format&fit=crop&w=600&q=80' }
  ],

  // Rejection Reasons
  rejectionReasons: [
    'Expired Passport or less than 6 months validity',
    'Insufficient funds proof',
    'Criminal record',
    'Previous visa violations or overstays'
  ],

  // FAQs placeholder (structure matches other destinations)
  faqs: [],

  // Explore other visas
  exploreVisas: [
    { country: 'India', flag: '🇮🇳', processingTime: 'Instant', href: '/' },
    { country: 'USA', flag: '🇺🇸', processingTime: 'Within 7 Days', href: '/' }
  ]
};
