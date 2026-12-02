// Authentic catalog seed data compliant with Visa Consultancy API schema
// Used when backend is in standalone demo mode or offline

export const FALLBACK_COUNTRIES = [
  { id: 'AU', code: 'AU', name: 'Australia', flag: '🇦🇺', continent: 'Oceania', popular: true, route: '/australia' },
  { id: 'TH', code: 'TH', name: 'Thailand', flag: '🇹🇭', continent: 'Asia', popular: true, route: '/thailand' },
  { id: 'CA', code: 'CA', name: 'Canada', flag: '🇨🇦', continent: 'Americas', popular: true, route: '/canada' },
  { id: 'NZ', code: 'NZ', name: 'New Zealand', flag: '🇳🇿', continent: 'Oceania', popular: true, route: '/new-zealand' },
  { id: 'GB', code: 'GB', name: 'United Kingdom', flag: '🇬🇧', continent: 'Europe', popular: true, route: '/uk' },
  { id: 'AE', code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', continent: 'Middle East', popular: true },
  { id: 'MY', code: 'MY', name: 'Malaysia', flag: '🇲🇾', continent: 'Asia', popular: true, route: '/malaysia' },
  { id: 'CH', code: 'CH', name: 'Switzerland', flag: '🇨🇭', continent: 'Europe', popular: true, route: '/switzerland' },
  { id: 'AT', code: 'AT', name: 'Austria', flag: '🇦🇹', continent: 'Europe', popular: true, route: '/austria' },
  { id: 'BE', code: 'BE', name: 'Belgium', flag: '🇧🇪', continent: 'Europe', popular: true, route: '/belgium' },
  { id: 'BG', code: 'BG', name: 'Bulgaria', flag: '🇧🇬', continent: 'Europe', popular: false, route: '/bulgaria' },
  { id: 'HR', code: 'HR', name: 'Croatia', flag: '🇭🇷', continent: 'Europe', popular: true, route: '/croatia' },
  { id: 'CZ', code: 'CZ', name: 'Czech Republic', flag: '🇨🇿', continent: 'Europe', popular: true, route: '/czech-republic' },
  { id: 'DK', code: 'DK', name: 'Denmark', flag: '🇩🇰', continent: 'Europe', popular: true, route: '/denmark' },
  { id: 'EE', code: 'EE', name: 'Estonia', flag: '🇪🇪', continent: 'Europe', popular: false, route: '/estonia' },
  { id: 'FI', code: 'FI', name: 'Finland', flag: '🇫🇮', continent: 'Europe', popular: true, route: '/finland' },
  { id: 'FR', code: 'FR', name: 'France', flag: '🇫🇷', continent: 'Europe', popular: true, route: '/france' },
  { id: 'DE', code: 'DE', name: 'Germany', flag: '🇩🇪', continent: 'Europe', popular: true, route: '/germany' },
  { id: 'GR', code: 'GR', name: 'Greece', flag: '🇬🇷', continent: 'Europe', popular: true, route: '/greece' },
  { id: 'HU', code: 'HU', name: 'Hungary', flag: '🇭🇺', continent: 'Europe', popular: true, route: '/hungary' },
  { id: 'IS', code: 'IS', name: 'Iceland', flag: '🇮🇸', continent: 'Europe', popular: true, route: '/iceland' },
  { id: 'IT', code: 'IT', name: 'Italy', flag: '🇮🇹', continent: 'Europe', popular: true, route: '/italy' },
  { id: 'LV', code: 'LV', name: 'Latvia', flag: '🇱🇻', continent: 'Europe', popular: false, route: '/latvia' },
  { id: 'LI', code: 'LI', name: 'Liechtenstein', flag: '🇱🇮', continent: 'Europe', popular: false, route: '/liechtenstein' },
  { id: 'LT', code: 'LT', name: 'Lithuania', flag: '🇱🇹', continent: 'Europe', popular: false, route: '/lithuania' },
  { id: 'LU', code: 'LU', name: 'Luxembourg', flag: '🇱🇺', continent: 'Europe', popular: false, route: '/luxembourg' },
  { id: 'MT', code: 'MT', name: 'Malta', flag: '🇲🇹', continent: 'Europe', popular: false, route: '/malta' },
  { id: 'NL', code: 'NL', name: 'Netherlands', flag: '🇳🇱', continent: 'Europe', popular: true, route: '/netherlands' },
  { id: 'NO', code: 'NO', name: 'Norway', flag: '🇳🇴', continent: 'Europe', popular: true, route: '/norway' },
  { id: 'PL', code: 'PL', name: 'Poland', flag: '🇵🇱', continent: 'Europe', popular: false, route: '/poland' },
  { id: 'PT', code: 'PT', name: 'Portugal', flag: '🇵🇹', continent: 'Europe', popular: true, route: '/portugal' },
  { id: 'RO', code: 'RO', name: 'Romania', flag: '🇷🇴', continent: 'Europe', popular: false, route: '/romania' },
  { id: 'SK', code: 'SK', name: 'Slovakia', flag: '🇸🇰', continent: 'Europe', popular: false, route: '/slovakia' },
  { id: 'SI', code: 'SI', name: 'Slovenia', flag: '🇸🇮', continent: 'Europe', popular: false, route: '/slovenia' },
  { id: 'ES', code: 'ES', name: 'Spain', flag: '🇪🇸', continent: 'Europe', popular: true, route: '/spain' },
  { id: 'SE', code: 'SE', name: 'Sweden', flag: '🇸🇪', continent: 'Europe', popular: true, route: '/sweden' },
  { id: 'LK', code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', continent: 'Asia', popular: true },
  { id: 'VN', code: 'VN', name: 'Vietnam', flag: '🇻🇳', continent: 'Asia', popular: true },
  { id: 'ID', code: 'ID', name: 'Indonesia', flag: '🇮🇩', continent: 'Asia', popular: true },
  { id: 'HK', code: 'HK', name: 'Hong Kong SAR China', flag: '🇭🇰', continent: 'Asia', popular: true },
  { id: 'JP', code: 'JP', name: 'Japan', flag: '🇯🇵', continent: 'Asia', popular: true },
  { id: 'EG', code: 'EG', name: 'Egypt', flag: '🇪🇬', continent: 'Africa', popular: true },
  { id: 'US', code: 'US', name: 'United States', flag: '🇺🇸', continent: 'Americas', popular: true, route: '/usa' },
];

export const FALLBACK_PRODUCTS = [
  {
    id: 'prod_schengen_tourist',
    visa_product_id: '7906978e-7871-419f-bbca-446d709d4b00',
    country_code: 'SCH',
    country_name: 'Schengen (Europe)',
    visa_type: 'tourist',
    visa_format: 'sticker',
    title: 'Schengen Tourist Visa (Type C)',
    description: 'Official sticker visa allowing travel across all 29 European Schengen member states.',
    banner_image_url: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    stay_days: 90,
    processing_time_days: 15,
    passport_min_validity_months: 6,
    display_order: 1,
    complexity: 'medium',
    fees: {
      govt_fee: 9900,
      service_fee: 6000,
      currency: 'INR',
    },
    govt_fee_inr: 9900,
    service_fee_inr: 6000,
    total_fee_inr: 15900,
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg', 'png'], max_file_size_mb: 10 },
      { doc_key: 'bank_statement', doc_name: '6-Month Bank Statement', required: true, formats_allowed: ['pdf'], max_file_size_mb: 20 },
      { doc_key: 'itr', doc_name: 'ITR-V (3 Years)', required: true, formats_allowed: ['pdf'], max_file_size_mb: 10 },
    ],
  },
  {
    id: 'prod_au_tourist',
    visa_product_id: '704af139-bd53-40ac-92e6-2c6d19463b04',
    country_code: 'AU',
    country_name: 'Australia',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: 'Australia Visitor Visa (Subclass 600)',
    description: 'Official electronic visitor visa for tourism and leisure across Australia with fast tracking and expert support.',
    banner_image_url: '/images/australia_hero_bg.jpg',
    validity_days: 180,
    processing_time_days: 20,
    passport_min_validity_months: 6,
    display_order: 1,
    complexity: 'medium',
    fees: {
      govt_fee: 18900,
      service_fee: 5310,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg', 'png'], max_file_size_mb: 10 },
      { doc_key: 'photo', doc_name: 'Passport Photo', required: true, formats_allowed: ['jpg', 'png'], max_file_size_mb: 5 },
      { doc_key: 'bank_statement', doc_name: 'Bank Statement (6 Months)', required: true, formats_allowed: ['pdf'], max_file_size_mb: 15 },
      { doc_key: 'itr', doc_name: 'ITR / Proof of Employment', required: true, formats_allowed: ['pdf'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_th_tourist',
    country_code: 'TH',
    country_name: 'Thailand',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '60/90 Days Tourist E-Visa',
    description: 'Direct digital visa authorization for tourism, leisure, and sightseeing across Thailand.',
    banner_image_url: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    processing_time_days: 0,
    passport_min_validity_months: 6,
    display_order: 1,
    complexity: 'simple',
    fees: {
      govt_fee: 1900,
      service_fee: 500,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_ca_sticker',
    country_code: 'CA',
    country_name: 'Canada',
    visa_type: 'tourist',
    visa_format: 'sticker_visa',
    title: 'Canada Sticker Visa',
    description: 'Multiple entry visitor visa for Indian citizens valid up to passport expiry with stays up to 180 days.',
    banner_image_url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=800&q=80',
    validity_days: 180,
    processing_time_days: 93,
    passport_min_validity_months: 6,
    display_order: 2,
    complexity: 'medium',
    fees: {
      govt_fee: 12850,
      service_fee: 8850,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport', required: true },
      { doc_key: 'photo', doc_name: 'Photo', required: true },
      { doc_key: 'bank_statement', doc_name: 'Bank Statement', required: true },
      { doc_key: 'itr', doc_name: 'ITR', required: true }
    ],
    fields: []
  },
  {
    id: 'prod_nz_tourist',
    country_code: 'NZ',
    country_name: 'New Zealand',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: 'New Zealand Tourist E-Visa',
    description: '100% paperless electronic visitor visa for Indian travelers valid up to 1 year with stays up to 180 days.',
    banner_image_url: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80',
    validity_days: 180,
    processing_time_days: 13,
    passport_min_validity_months: 6,
    display_order: 3,
    complexity: 'medium',
    fees: {
      govt_fee: 24550,
      service_fee: 5841,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport', required: true },
      { doc_key: 'photo', doc_name: 'Photo', required: true },
      { doc_key: 'bank_statement', doc_name: 'Bank Statement', required: true },
      { doc_key: 'itr', doc_name: 'ITR', required: true }
    ],
    fields: []
  },
  {
    id: 'prod_uk_tourist',
    country_code: 'GB',
    country_name: 'United Kingdom',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: 'UK Standard Visitor Visa',
    description: 'Multiple-entry standard visitor visa for Indian travelers valid for 180 days with guaranteed 7-day appointment detector.',
    banner_image_url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    validity_days: 180,
    processing_time_days: 21,
    passport_min_validity_months: 6,
    display_order: 4,
    complexity: 'medium',
    fees: {
      govt_fee: 18322,
      service_fee: 7068,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Front & Back', required: true },
      { doc_key: 'aadhar', doc_name: 'Aadhar Card', required: true },
      { doc_key: 'bank_statement', doc_name: '6 Months Bank Statement', required: true },
      { doc_key: 'itr', doc_name: 'Personal ITRs & Pay Slips', required: true }
    ],
    fields: []
  },
  {
    id: 'prod_uae_tourist_30',
    country_code: 'AE',
    country_name: 'United Arab Emirates',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '30 Days Single Entry Tourist E-Visa',
    description: 'Direct electronic visa for tourism, leisure, and family visits in Dubai, Abu Dhabi, and across all UAE emirates.',
    banner_image_url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    validity_days: 60,
    processing_time_days: 4,
    passport_min_validity_months: 6,
    display_order: 4,
    complexity: 'simple',
    fees: {
      govt_fee: 6979,
      service_fee: 1200,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 },
      { doc_key: 'photo_white_bg', doc_name: 'Photograph', required: true, formats_allowed: ['jpg', 'png'], max_file_size_mb: 5 }
    ],
    fields: []
  },
  {
    id: 'prod_my_tourist',
    country_code: 'MY',
    country_name: 'Malaysia',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '30 Days E-Visa / MDAC Registration',
    description: 'Fast digital single-entry visa for holiday trips across Kuala Lumpur, Penang, and Langkawi.',
    banner_image_url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80',
    validity_days: 30,
    processing_time_days: 0,
    passport_min_validity_months: 6,
    display_order: 5,
    complexity: 'simple',
    fees: {
      govt_fee: 1000,
      service_fee: 500,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_lk_tourist',
    country_code: 'LK',
    country_name: 'Sri Lanka',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '180 Days Electronic Travel Authorization (ETA)',
    description: 'Electronic Travel Authorization valid for holiday, sightseeing, and visiting friends.',
    banner_image_url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
    validity_days: 180,
    processing_time_days: 3,
    passport_min_validity_months: 6,
    display_order: 6,
    complexity: 'simple',
    fees: {
      govt_fee: 3200,
      service_fee: 1000,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_vn_tourist',
    country_code: 'VN',
    country_name: 'Vietnam',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '90 Days E-Visa',
    description: 'Official Vietnam Immigration digital e-visa for tourism across all international airports.',
    banner_image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    processing_time_days: 7,
    passport_min_validity_months: 6,
    display_order: 7,
    complexity: 'simple',
    fees: {
      govt_fee: 3370,
      service_fee: 1000,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_id_tourist',
    country_code: 'ID',
    country_name: 'Indonesia',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '90 Days Electronic Visa on Arrival (e-VoA)',
    description: 'Official digital e-VoA for direct entry through Bali Ngurah Rai, Jakarta, and major ports.',
    banner_image_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    processing_time_days: 1,
    passport_min_validity_months: 6,
    display_order: 8,
    complexity: 'simple',
    fees: {
      govt_fee: 2850,
      service_fee: 600,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_hk_tourist',
    country_code: 'HK',
    country_name: 'Hong Kong SAR China',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '180 Days Pre-Arrival Registration (PAR)',
    description: 'Online pre-arrival registration for Indian passport holders visiting Hong Kong for up to 14 days per visit.',
    banner_image_url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
    validity_days: 180,
    processing_time_days: 1,
    passport_min_validity_months: 6,
    display_order: 9,
    complexity: 'simple',
    fees: {
      govt_fee: 425,
      service_fee: 750,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true, formats_allowed: ['pdf', 'jpg'], max_file_size_mb: 10 }
    ],
    fields: []
  },
  {
    id: 'prod_jp_tourist',
    country_code: 'JP',
    country_name: 'Japan',
    visa_type: 'tourist',
    visa_format: 'sticker_visa',
    title: '90 Days Tourist Visa',
    description: 'Short-term stay visa for tourism, cultural exploration, and sightseeing across Japan.',
    banner_image_url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    processing_time_days: 19,
    passport_min_validity_months: 6,
    display_order: 10,
    complexity: 'complex',
    fees: {
      govt_fee: 2500,
      service_fee: 1700,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'itr', doc_name: 'Income Tax Returns', required: true },
      { doc_key: 'bank', doc_name: 'Bank Statements', required: true },
      { doc_key: 'photo', doc_name: 'Photo', required: true },
      { doc_key: 'passport_front', doc_name: 'Passport', required: true }
    ],
    fields: []
  },
  {
    id: 'prod_eg_tourist',
    country_code: 'EG',
    country_name: 'Egypt',
    visa_type: 'tourist',
    visa_format: 'e_visa',
    title: '90 Days Single Entry E-Visa',
    description: 'Official electronic visa for tourism in Cairo, Giza, Luxor, and the Red Sea resorts.',
    banner_image_url: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
    validity_days: 90,
    processing_time_days: 6,
    passport_min_validity_months: 6,
    display_order: 11,
    complexity: 'medium',
    fees: {
      govt_fee: 3416,
      service_fee: 1000,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'passport_front', doc_name: 'Passport Bio Page', required: true }
    ],
    fields: []
  },
  {
    id: 'prod_us_tourist',
    country_code: 'US',
    country_name: 'United States',
    visa_type: 'tourist',
    visa_format: 'sticker_visa',
    title: 'B1/B2 Visitor Visa',
    description: '10-year multiple-entry visa for business, tourism, visiting family, or medical treatment in the USA.',
    banner_image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    validity_days: 3650,
    processing_time_days: 62,
    passport_min_validity_months: 6,
    display_order: 12,
    complexity: 'complex',
    fees: {
      govt_fee: 15500,
      service_fee: 2700,
      currency: 'INR'
    },
    documents: [
      { doc_key: 'ds160', doc_name: 'DS-160 Confirmation', required: true },
      { doc_key: 'passport_front', doc_name: 'Passport', required: true },
      { doc_key: 'photo', doc_name: 'US Spec Photo', required: true }
    ],
    fields: []
  }
];

