// Australia Destination Data & Configuration
export const AUSTRALIA_DATA = {
  countryCode: 'AU',
  countryName: 'Australia',
  flagEmoji: '🇦🇺',
  slug: 'australia',
  documentType: 'E-VISA',
  documentFullName: 'Australia Visitor Visa (Subclass 600)',
  documentAbbrev: 'AVV',

  // Hero Section
  title: 'Australia Visa for Indians',
  guaranteeDate: '5th Dec',
  guaranteeTime: '03:22 PM',
  guaranteeFullText: 'Visa by 5th Dec 03:22 PM',
  heroImage: '/images/australia_hero_bg.jpg',

  // Visa Specifications
  specs: [
    { label: 'VALID', value: 'UPTO 6 MONTHS', icon: 'stopwatch' },
    { label: 'PURPOSE', value: 'TOURISM', icon: 'compass' },
    { label: 'MAX STAY', value: 'UPTO 90 DAYS', icon: 'calendar' },
    { label: 'ENTRY', value: 'MULTIPLE', icon: 'door' },
    { label: 'METHOD', value: 'PAPERLESS', icon: 'folder' }
  ],

  // Pricing (From Australia page)
  pricing: {
    govtFee: 18900, // Government fee
    serviceFee: 5310, // amaravisa fee
    totalAmount: 24210, // Total fee
    currency: 'INR',
    guaranteeText: 'Visa by 5th Dec 03:22 PM'
  },

  // Required Documents
  documents: [
    {
      id: 'passport',
      title: 'Original Passport',
      description: 'Valid for at least 6 months beyond travel dates with 2 blank pages.',
      required: true
    },
    {
      id: 'photo',
      title: 'Passport Size Photograph',
      description: '35mm x 45mm, white background, taken within last 6 months.',
      required: true
    },
    {
      id: 'bank_statement',
      title: 'Bank Statement',
      description: 'Last 6 months bank statement showing healthy closing balance.',
      required: true
    },
    {
      id: 'itr',
      title: 'Income Tax Return (ITR)',
      description: 'ITR-V acknowledging tax returns for last 2-3 assessment years.',
      required: true
    }
  ],

  // Customer Reviews
  reviews: [
    {
      id: 1,
      initials: 'VG',
      name: 'vishwanath gaitonde',
      platform: 'apple',
      date: '9th Jun 26',
      text: 'Got my Australian visa done through amaravisa last month ...for sure the entire documentation process through the App is smooth ! Thanx Karan for all your help and support'
    },
    {
      id: 2,
      initials: 'SS',
      name: 'Sandesh sachdev',
      platform: 'apple',
      date: '1st Jun 26',
      text: 'Despite the negative reviews from 2023, amaravisa has clearly made significant improvements. Although my Australian visa was rejected for reasons unrelated to their...'
    },
    {
      id: 3,
      initials: 'AS',
      name: 'Anshuman S.',
      platform: 'apple',
      date: '2nd Apr 26',
      text: 'amaravisa team guides you through paperwork and ensures it is first time right ( and one understands the real benefit of it to the customer and the service provider). This...'
    },
    {
      id: 4,
      initials: 'SP',
      name: 'sanjay pai',
      platform: 'apple',
      date: '22nd Oct 25',
      text: 'I had issues in getting Australia visa for my son .. but amaravisa always assured that it will be done and it came in time for us to travel .. thank you team amaravisa'
    },
    {
      id: 5,
      initials: 'SP',
      name: 'SUYASH PRADEEPRAO BHOSE',
      platform: 'amaravisa',
      date: '4th Sep 25',
      text: 'I had an excellent experience with amaravisa while applying for my Australia visa. The entire process was smooth, and the documentation was simplified, which saved me a lot of time...'
    }
  ],

  // FAQs
  faqs: [
    {
      q: "Do Indians need a visa for Australia?",
      a: "Yes, Indian passport holders require a valid visa prior to travelling to Australia. The most common category for leisure and holiday is the Visitor Visa (subclass 600)."
    },
    {
      q: "What are the eligibility criteria for getting an Australia tourist visa for Indians?",
      a: "You must hold a valid passport, demonstrate sufficient funds for your stay in Australia, have a genuine intention to stay temporarily, and meet public health and character standards."
    },
    {
      q: "What are the Australia visa requirements for Indians?",
      a: "Standard requirements include your original valid passport, recent passport-size photograph, proof of funds (bank statements/pay slips), travel itinerary, and PAN or Aadhaar card."
    },
    {
      q: "How will I receive my approved Australia visa?",
      a: "Australia issues electronic visas (eVisa). Once approved, your Visa Grant Notice will be sent directly to your email address and digitally linked to your passport."
    },
    {
      q: "What does the Australia tourist visa look like?",
      a: "It is an electronic document (PDF) detailing your Visa Grant Number, validity dates, permitted length of stay, entry conditions (e.g., Multiple Entry), and visa conditions (like 8101 - No Work)."
    },
    {
      q: "How much time does it take to get an Australia visa for Indians?",
      a: "Standard embassy processing usually takes 15 to 30 working days. With amaravisa, your application is verified and expedited so you receive your visa with guaranteed timely delivery."
    },
    {
      q: "How much bank balance is required for Australian tourist visa?",
      a: "Generally, having a minimum closing balance of ₹2.5 to ₹5 lakhs per applicant with consistent transaction activity over the last 6 months is recommended to demonstrate sufficient funds."
    },
    {
      q: "Is it compulsory to submit a health certificate when applying for an Australia visa?",
      a: "Most short-term tourist visa applicants do not need medical examinations unless planning to stay over 3 months, visiting a hospital/healthcare facility, or aged 75 and above."
    },
    {
      q: "Can I apply for an Australia visa with a criminal record?",
      a: "You must declare any criminal convictions honestly on your application. Minor offenses might be reviewed under Australian character requirements, but failure to declare will lead to refusal."
    },
    {
      q: "What are the documents required for minors applying for an Australia visa?",
      a: "Minors require a birth certificate, consent letter (Form 1229) signed by non-accompanying parents, and identity proofs of both parents along with the standard application documents."
    },
    {
      q: "Do I need travel insurance to apply for an Australia visa?",
      a: "While travel health insurance is not strictly mandatory for short tourist visas, it is strongly advised to cover unexpected medical emergencies and trip cancellations in Australia."
    },
    {
      q: "Can I include family members when applying for an Australia visa?",
      a: "Each family member (including children) must submit their own individual visa application, but applications can be linked together as a family group on amaravisa."
    },
    {
      q: "Is biometric data collection mandatory for Indian residents applying for an Australia tourist visa?",
      a: "Currently, Indian citizens applying from within India for subclass 600 Tourist stream are not required to provide biometrics at VFS centres, as the entire process is handled online."
    },
    {
      q: "How can I ensure my Australia visa application is not rejected?",
      a: "Ensure complete transparency, submit accurate employment/income proof, avoid unexplained recent bank balance surges, and let amaravisa pre-screen documents to eliminate errors."
    },
    {
      q: "What can I do if my Australia visa is rejected?",
      a: "Review the refusal decision letter carefully to understand the grounds of rejection. After correcting any discrepancies or strengthening your financial ties, you can reapply."
    },
    {
      q: "Will I get the Australia visa stamped on my passport?",
      a: "No physical sticker or stamp is placed in your passport. Australia uses digital visa records linked automatically to your passport number via Australian immigration systems."
    },
    {
      q: "Can Indians get a visa on arrival in Australia?",
      a: "No, Australia does not offer visa-on-arrival facilities for Indian passport holders. You must obtain an approved visa before boarding your flight."
    },
    {
      q: "Can I apply for an Australia visa at the embassy?",
      a: "Australia processes visa applications 100% online. Physical paper submissions at embassies or high commissions are no longer accepted."
    },
    {
      q: "Can I work on an Australia tourist visa?",
      a: "No, tourist visas have condition 8101 attached, strictly forbidding any form of paid employment or work in Australia."
    },
    {
      q: "I have received a multiple-entry Australia visa. What does that mean?",
      a: "You may enter and leave Australia as many times as you like during the visa validity period, staying up to the approved maximum duration (typically 90 days) per visit."
    },
    {
      q: "Can I extend the tourist visa when in Australia?",
      a: "You cannot extend the existing visa itself, but you can apply for a new visa while inside Australia if your current visa does not have condition 8503 ('No Further Stay')."
    },
    {
      q: "What are the different types of Australian visas?",
      a: "Key types include Tourist / Visitor Visa (subclass 600), Transit Visa (subclass 771), Business Visitor Visa, Student Visa (subclass 500), and Work & Holiday Visas."
    },
    {
      q: "How to get Australia tourist visa online for Indians?",
      a: "Apply easily on amaravisa by uploading your passport and financial proofs, verifying your application details with our expert team, and having your visa delivered guaranteed on time."
    },
    {
      q: "Why choose amaravisa?",
      a: "amaravisa provides end-to-end assistance, automated document scanning, expert error checks, guaranteed on-time delivery with full fee protection, and real-time live tracking."
    }
  ]
};
