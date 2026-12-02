// United Kingdom (UK) Destination Data & Configuration
// Extracted from reference (1515 - 1562)

export const UK_DATA = {
  countryCode: 'GB',
  countryName: 'United Kingdom',
  flagEmoji: '🇬🇧',
  slug: 'uk',
  documentType: 'APPOINTMENT',
  documentFullName: 'UK Standard Visitor Visa (E-Visa)',
  documentAbbrev: 'UK-SV',

  // Hero Section
  title: 'UK Visa for Indians',
  guaranteePill: 'E-visa by 24 Nov 2026',
  guaranteeDateStandard: '24 Nov 2026',
  guaranteeDateExpress: '02 Nov 2026',
  guaranteeTime: '07:23 pm',
  heroImages: [
    {
      url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2400&q=85',
      title: 'Big Ben & Houses of Parliament, London',
    },
    {
      url: 'https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?auto=format&fit=crop&w=2400&q=85',
      title: 'London Eye & Westminster Bridge',
    },
    {
      url: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=2400&q=85',
      title: 'Tower Bridge & River Thames',
    },
    {
      url: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=2400&q=85',
      title: 'Edinburgh Castle, Scotland',
    },
    {
      url: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=2400&q=85',
      title: 'St Pauls Cathedral & London Skyline',
    },
  ],

  // Sticky Pricing Cards (Two Tabs from 1516 & 1562)
  pricing: {
    standard: {
      id: 'standard',
      name: 'Standard Processing',
      tabLabel: 'Visa by 24th Nov, 07:23 pm',
      tabSubLabel: '22 days faster',
      shortTabLabel: '24th Nov',
      deliveryDate: '24th Nov, 07:23 pm',
      validity: '180 Days · Multi-entry',
      validityDays: 180,
      govtFee: 18322,
      serviceFee: 7068,
      totalAmount: 25390,
      badge: '22 days faster',
      processingTimeText: 'Approx. 3 weeks',
    },
    express: {
      id: 'express',
      name: 'Express Fast-Track',
      tabLabel: 'Visa by 2nd Nov, 07:23 pm',
      tabSubLabel: 'Fast Track 5-day',
      shortTabLabel: 'Visa by 2nd Nov, 07:23 pm',
      deliveryDate: '2nd Nov, 07:23 pm',
      validity: '180 Days · Multi-entry',
      validityDays: 180,
      govtFee: 87560,
      serviceFee: 23600,
      totalAmount: 111160,
      badge: '5-Day Priority',
      processingTimeText: 'Priority 5 working days',
    },
  },

  // Visa Specifications
  specs: [
    { label: 'Type:', value: 'Appointment', icon: 'smartphone' },
    { label: 'Length of Stay:', value: '180 days', icon: 'calendar' },
    { label: 'Validity:', value: '180 days', icon: 'stopwatch' },
    { label: 'Entry:', value: 'Multiple', icon: 'door' },
  ],

  // Interactive Walkthrough Slides
  walkthroughSteps: [
    {
      step: 1,
      badge: 'Step 1',
      title: 'Get a Personalized Checklist',
      subtitle: 'Answer a few questions and get the exact document list needed for your application.',
      checklist: [
        'Passport',
        'Aadhar Card',
        'Personal ITRs',
        'Bank Statements',
        'Pay Slips',
      ],
    },
    {
      step: 2,
      badge: 'Step 2',
      title: 'Easily Upload Documents',
      subtitle: 'amaravisa instantly extracts your information for a faster and error-free experience.',
      ocrMock: {
        name: 'JOHN DOE',
        gender: 'MALE',
        dob: '06.01.2000',
        passportNumber: 'Z8472910',
        nationality: 'INDIAN',
        mrzLine1: 'P<INDDOE<<JOHN<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<',
        mrzLine2: 'Z8472910<4IND0001064M3001068<<<<<<<<<<<<<<<02',
      },
    },
    {
      step: 3,
      badge: 'Step 3',
      title: 'Submit Your Application Form',
      subtitle: 'Answer questions with ease and finish in a few minutes.',
      questions: [
        {
          id: 1,
          label: 'QUESTION 1',
          question: 'Have you been to the United Kingdom in the past 10 years?',
          defaultAnswer: 'No',
        },
        {
          id: 2,
          label: 'QUESTION 2',
          question: 'Will anyone be paying towards the cost of your trip?',
          defaultAnswer: 'Yes',
        },
        {
          id: 3,
          label: 'QUESTION 3',
          question: 'Do you have any other form of income outside of your job?',
          defaultAnswer: 'No',
        },
      ],
    },
    {
      step: 4,
      badge: 'Step 4',
      title: 'We Book an Appointment Within 7 days',
      subtitle: 'We find you an appointment in your preferred city within 7 days, or no service fee charged.',
      calendar: {
        month: 'March, 2025',
        detectorBadge: 'Appointment Detector',
        days: [
          { dayName: 'Sun', date: '01', status: 'available' },
          { dayName: 'Mon', date: '02', status: 'available' },
          { dayName: 'Tue', date: '03', status: 'available' },
          { dayName: 'Wed', date: '04', status: 'available' },
          { dayName: 'Thu', date: '05', status: 'detected', label: 'Appointment Detected SUCCESSFUL' },
          { dayName: 'Fri', date: '06', status: 'available' },
          { dayName: 'Sat', date: '07', status: 'available' },
        ],
      },
    },
    {
      step: 5,
      badge: 'Step 5',
      title: 'Attend Appointment & Get Your Visa',
      subtitle: 'Go for your appointment, submit biometrics and get visa within 14 Days.',
      stamp: {
        text: 'APPROVED',
        stars: 12,
        subtitle: 'UKVI VERIFIED & GRANTED',
      },
    },
  ],

  // Required Documents Tabs
  employmentTabs: [
    {
      id: 'employed',
      name: 'Employed',
      icon: 'briefcase',
      docs: [
        { name: 'Passport Front', required: true, desc: 'Original valid Indian passport bio-page copy' },
        { name: 'Passport Back', required: true, desc: 'Address and endorsement page of passport' },
        { name: 'Aadhar Card', required: true, desc: 'National identity verification' },
        { name: 'Pay Slips', required: true, desc: 'Last 3 to 6 months stamped company salary slips' },
        { name: 'Bank Statements', required: true, desc: 'Last 6 months bank statement with seal & signature' },
        { name: 'Personal ITRs', required: true, desc: 'Form 16 / ITR acknowledgments for last 2 assessment years' },
      ],
    },
    {
      id: 'business',
      name: 'Business Owner',
      icon: 'building',
      docs: [
        { name: 'Passport Front & Back', required: true, desc: 'Original valid Indian passport bio & address pages' },
        { name: 'GST Certificate / Business Proof', required: true, desc: 'Company registration deed or GST document' },
        { name: 'Company Bank Statements', required: true, desc: 'Current account statement for last 6 months' },
        { name: 'Business ITRs', required: true, desc: 'Last 3 assessment years computation of business income' },
      ],
    },
    {
      id: 'student',
      name: 'Student',
      icon: 'graduation-cap',
      docs: [
        { name: 'Passport Front & Back', required: true, desc: 'Valid passport copies' },
        { name: 'School/College ID Card', required: true, desc: 'Valid bonafide student ID' },
        { name: 'No Objection Certificate (NOC)', required: true, desc: 'Leave grant letter from institute' },
        { name: 'Sponsorship Letter', required: true, desc: 'Affidavit of support from parents or sponsor' },
      ],
    },
    {
      id: 'freelancer',
      name: 'Freelancer',
      icon: 'laptop',
      docs: [
        { name: 'Passport Front & Back', required: true, desc: 'Valid passport copies' },
        { name: 'Client Invoices & Contracts', required: true, desc: 'Recent professional service contracts' },
        { name: 'Bank Statements', required: true, desc: '6 months statement showing incoming client funds' },
        { name: 'Personal ITR-4 Filings', required: true, desc: 'Presumptive or regular ITR acknowledgment' },
      ],
    },
  ],

  // Appointment Centers in India
  appointmentCenters: {
    total: 19,
    regularCount: 12,
    additionalCount: 7,
    regularCenters: [
      { name: 'Ahmedabad', state: 'Gujarat', coordinates: [23.0225, 72.5714] },
      { name: 'Bangalore', state: 'Karnataka', coordinates: [12.9716, 77.5946] },
      { name: 'Chandigarh', state: 'Punjab/Haryana', coordinates: [30.7333, 76.7794] },
      { name: 'Chennai', state: 'Tamil Nadu', coordinates: [13.0827, 80.2707] },
      { name: 'Cochin', state: 'Kerala', coordinates: [9.9312, 76.2673] },
      { name: 'Hyderabad', state: 'Telangana', coordinates: [17.3850, 78.4867] },
      { name: 'Jalandhar', state: 'Punjab', coordinates: [31.3260, 75.5762] },
      { name: 'Kolkata', state: 'West Bengal', coordinates: [22.5726, 88.3639] },
      { name: 'Mumbai (BKC)', state: 'Maharashtra', coordinates: [19.0760, 72.8777] },
      { name: 'Mumbai (South)', state: 'Maharashtra', coordinates: [18.9220, 72.8346] },
      { name: 'New Delhi', state: 'Delhi NCR', coordinates: [28.6139, 77.2090] },
      { name: 'Pune', state: 'Maharashtra', coordinates: [18.5204, 73.8567] },
    ],
    additionalCenters: [
      { name: 'Coimbatore', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Goa', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Lucknow', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Jaipur', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Indore', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Thiruvananthapuram', feeNotice: '₹9,000 additional charge applies' },
      { name: 'Gurgaon', feeNotice: '₹9,000 additional charge applies' },
    ],
  },

  // Simplified Visas with UK Visa for 8 More Countries
  simplifiedCountries: [
    {
      country: 'Georgia',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Qatar',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Oman',
      type: 'Visa on Arrival',
      badge: 'Visa on Arrival',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Albania',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Mexico',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Bahamas',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Serbia',
      type: 'Visa Free',
      badge: 'Visa Free',
      image: 'https://images.unsplash.com/photo-1555992336-fb0d29498b13?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Turkey',
      type: 'Conditional E-Visa',
      badge: 'E-Visa Eligible',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
    },
  ],

  // Popular UK Cities
  popularCities: [
    { name: 'London', desc: 'World capital of culture, history, and commerce', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80' },
    { name: 'Edinburgh', desc: 'Historic Scottish crown jewel with medieval grandeur', image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=600&q=80' },
    { name: 'Manchester', desc: 'Epicenter of football, music, and vibrant nightlife', image: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&w=600&q=80' },
    { name: 'Birmingham', desc: 'Canals, diverse culinary traditions, and shopping', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Bristol', desc: 'Street art, maritime heritage, and vibrant harbors', image: 'https://images.unsplash.com/photo-1590483736622-39da86788755?auto=format&fit=crop&w=600&q=80' },
    { name: 'Liverpool', desc: 'The Beatles, rich docks, and iconic football legacy', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80' },
  ],

  // Statistics
  statistics: {
    averageProcessingPill: '33 Days 19 Hrs 45 Mins',
    deliveryDateReference: 'Tuesday, 24 November',
    chartData: [
      { day: 'Wed', hours: 700 },
      { day: 'Thu', hours: 680 },
      { day: 'Fri', hours: 650 },
      { day: 'Sat', hours: 620 },
      { day: 'Sun', hours: 720 },
      { day: 'Mon', hours: 780 },
      { day: 'Tue', hours: 780 },
    ],
  },

  // Rejection Reasons
  rejectionReasons: [
    {
      title: 'Vague Purpose of Visit',
      desc: 'UKVI caseworkers reject applications when travel itineraries, flight reservations, and accommodations appear unverified or lack solid intent.',
      mitigation: 'amaravisa produces a certified day-wise travel itinerary and accommodation bookings matching UKVI guidance.',
    },
    {
      title: 'Unexplained Large Bank Deposits',
      desc: 'Sudden lump-sum funds deposited into your account without clear provenance trigger scrutiny under Immigration Rules Appendix V.',
      mitigation: 'Our documentation team analyzes your 6-month statement and includes source-of-wealth declarations.',
    },
    {
      title: 'Weak Home Ties to India',
      desc: 'Failure to convince the consular officer that you will leave the UK before visa expiry (e.g., job leave sanction, property, family ties).',
      mitigation: 'We draft employer verification letters and family continuity documentation.',
    },
    {
      title: 'Discrepancies in Previous Travel Disclosures',
      desc: 'Omitting past visa refusals (to USA, Schengen, or Canada) results in mandatory 10-year bans under deception rules paragraph 320.',
      mitigation: 'Full forensic disclosure review ensuring 100% compliance with UKVI historical databases.',
    },
  ],

  // Reviews
  reviewsData: {
    rating: 4.55,
    ratingText: 'Very Good',
    totalReviews: 89,
    keywords: ['Quick Decision', 'Easy Application', 'Customer Support', 'Documentation', 'On Time'],
    reviews: [
      {
        id: 1,
        author: 'Tamaltaru',
        travelerType: 'Solo',
        date: '14 Oct, 2026',
        rating: 5,
        title: 'Visa got approved in a week',
        content: 'I applied for uk visa through amaravisa. The process was smooth the consultants were helpful and proactive and resolved all the doubts I was having though out the process. I would highly recommend 5 ⭐',
      },
      {
        id: 2,
        author: 'Ratra—',
        travelerType: 'Family',
        date: '19 Aug, 2026',
        rating: 5,
        title: 'Amazing services!!!!!',
        content: 'The appointment booking detector saved our summer holiday. Got an appointment within 3 days in Delhi and visa delivered ahead of scheduled departure.',
      },
      {
        id: 3,
        author: 'Vikramjit S.',
        travelerType: 'Business',
        date: '02 Sep, 2026',
        rating: 5,
        title: 'Express Priority delivered on time',
        content: 'Opted for the 5-day priority track. Fingerprints completed on Monday at BKC Mumbai, stamped passport arrived Friday afternoon without any hiccups.',
      },
    ],
  },

  // Government Partners
  governmentPartners: [
    { name: 'Morocco', code: 'MA', flagBg: '#C1272D', star: true },
    { name: 'Dominican Republic', code: 'DO', flagBg: '#002F6C', cross: true },
    { name: 'Papua New Guinea', code: 'PG', flagBg: '#000000', bird: true },
    { name: 'Brazil', code: 'BR', flagBg: '#009B3A', diamond: true },
    { name: 'South Korea', code: 'KR', flagBg: '#FFFFFF', yinYang: true },
    { name: 'Solomon Islands', code: 'SB', flagBg: '#0051BA', stars: true },
  ],

  // Frequently Asked Questions
  faqCategories: [
    'General Information',
    'Eligibility & Requirements',
    'Status Tracking',
    'Application Process',
    'Entry & Exit Regulations',
    'Refunds, Rejections & Reapplications',
    'Visa Extension & Overstays',
    'Download EVisa and UKVI account setup',
  ],

  faqs: [
    {
      category: 'General Information',
      question: 'Do Indians need a visa to travel to the United Kingdom?',
      answer: 'Yes, Indian passport holders need a valid Standard Visitor Visa to visit England, Scotland, Wales, or Northern Ireland for tourism, leisure, family visits, or short business meetings. Most standard visitor visas are granted with 6-month validity and multiple entries.',
    },
    {
      category: 'General Information',
      question: 'What is the UK E-Visa transition taking place in 2025-2026?',
      answer: 'UK Visas and Immigration (UKVI) has fully replaced physical BRP cards and vignette stickers with digital e-Visas. Once approved, your visa status is linked directly to your Indian passport in your online UKVI account, eliminating the need for physical vignettes on travel.',
    },
    {
      category: 'Eligibility & Requirements',
      question: 'What minimum bank balance is recommended for a UK tourist visa?',
      answer: 'While UKVI does not mandate a rigid minimum figure, applicants typically demonstrate ₹3,50,000 to ₹6,00,000 INR per person for a 1-2 week trip, showing steady source of funds and disposable income without recent unexplained deposits.',
    },
    {
      category: 'Eligibility & Requirements',
      question: 'Is biometric submission mandatory at VFS Global in India?',
      answer: 'Yes. Every Indian applicant must attend an in-person biometric appointment at an approved VFS Global centre across India to submit digital facial scans and fingerprints.',
    },
    {
      category: 'Status Tracking',
      question: 'How do I track my UK visa application in real-time?',
      answer: 'amaravisa provides live status tracking from the moment your dossier is submitted to UKVI, through VFS appointment dispatch, biometric processing, decision made, and courier dispatch.',
    },
    {
      category: 'Application Process',
      question: 'How fast can amaravisa secure my biometric appointment slot?',
      answer: 'Our proprietary Appointment Detector continuously scans VFS slot inventories in your preferred city and guarantees securing your biometric date within 7 days, or our service fee is waived.',
    },
    {
      category: 'Entry & Exit Regulations',
      question: 'Can I visit Scotland, Wales, and Northern Ireland with this visa?',
      answer: 'Yes. A UK Standard Visitor Visa allows unrestricted domestic travel throughout England, Scotland, Wales, and Northern Ireland. (Note: The Republic of Ireland requires a separate Irish visa unless qualifying under the British-Irish Visa Scheme).',
    },
    {
      category: 'Refunds, Rejections & Reapplications',
      question: 'What is the amaravisa Risk-Free 100% Visa Protection Guarantee?',
      answer: 'Under our Risk-Free Visa Protection plan, if your UK visa application prepared and audited by amaravisa is rejected by UKVI, you receive 100% of your government fee and service fees refunded back to your source account.',
    },
    {
      category: 'Visa Extension & Overstays',
      question: 'Can I extend my stay beyond 180 days while inside the UK?',
      answer: 'Visitor visa extensions inside the UK are strictly limited to humanitarian emergencies, ongoing private medical treatment, or academic resits. Overstaying is a criminal offense under the Immigration Act.',
    },
    {
      category: 'Download EVisa and UKVI account setup',
      question: 'How do I access and share my UK digital e-Visa status?',
      answer: 'You access your digital status via the UKVI "View and Prove" portal by logging into your account with your passport number. You can generate a 6-digit share code to present to airlines and border officials.',
    },
  ],

  // Nearby Countries Map Pins
  nearbyCountries: [
    { name: 'United Kingdom', label: '24 Nov', coordinates: [-0.1278, 51.5074], active: true },
    { name: 'Ireland', label: '06 Nov', coordinates: [-6.2603, 53.3498] },
    { name: 'France', label: '05 Nov', coordinates: [2.3522, 48.8566] },
    { name: 'Netherlands', label: '12 Nov', coordinates: [4.9041, 52.3676] },
    { name: 'Germany', label: '20 Nov', coordinates: [13.4050, 52.5200] },
    { name: 'Switzerland', label: '22 Apr', coordinates: [7.4474, 46.9480] },
    { name: 'Denmark', label: '04 Nov', coordinates: [12.5683, 55.6761] },
    { name: 'Norway', label: '05 Nov', coordinates: [10.7522, 59.9139] },
    { name: 'Sweden', label: '22 Apr', coordinates: [18.0686, 59.3293] },
    { name: 'Czechia', label: '22 Nov', coordinates: [14.4378, 50.0755] },
    { name: 'Austria', label: '08 Nov', coordinates: [16.3738, 48.2082] },
    { name: 'Italy', label: '06 Nov', coordinates: [12.4964, 41.9028] },
  ],

  // Editorial Review & Citations
  editorialSources: [
    { title: 'Government of UK (Web)', url: 'https://www.gov.uk/' },
    { title: 'UK Visas and Immigration (UKVI)', url: 'https://www.gov.uk/government/organisations/uk-visas-and-immigration' },
    { title: 'Visit Great Britain (Web)', url: 'https://www.visitbritain.com/en/' },
  ],
};
