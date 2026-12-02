'use client';

import React from 'react';

// Check if string is an actual flag emoji (not plain letters like "CH", "USA", "GBR")
export function isActualFlagEmoji(str) {
  if (!str || typeof str !== 'string') return false;
  const trimmed = str.trim();
  if (!trimmed) return false;
  // If it's alphanumeric/letters, it is letters - NOT an emoji flag
  if (/^[A-Za-z0-9_\-\s.,()]+$/.test(trimmed)) return false;
  return /\p{Regional_Indicator}{2}|\p{Extended_Pictographic}/u.test(trimmed);
}

// Comprehensive hardcoded country flag dictionary (ISO-2, ISO-3, names)
export const HARDCODED_COUNTRY_FLAGS = {
  CH: '🇨🇭', CHE: '🇨🇭', SCH: '🇨🇭', SWITZERLAND: '🇨🇭',
  GB: '🇬🇧', GBR: '🇬🇧', UK: '🇬🇧', 'UNITED KINGDOM': '🇬🇧',
  CA: '🇨🇦', CAN: '🇨🇦', CANADA: '🇨🇦',
  NZ: '🇳🇿', NZL: '🇳🇿', 'NEW ZEALAND': '🇳🇿', NEWZEALAND: '🇳🇿',
  MY: '🇲🇾', MYS: '🇲🇾', MALAYSIA: '🇲🇾',
  TH: '🇹🇭', THA: '🇹🇭', THAILAND: '🇹🇭',
  US: '🇺🇸', USA: '🇺🇸', 'UNITED STATES': '🇺🇸', AMERICA: '🇺🇸',
  AE: '🇦🇪', ARE: '🇦🇪', UAE: '🇦🇪', 'UNITED ARAB EMIRATES': '🇦🇪',
  SG: '🇸🇬', SGP: '🇸🇬', SINGAPORE: '🇸🇬',
  IN: '🇮🇳', IND: '🇮🇳', INDIA: '🇮🇳',
  JP: '🇯🇵', JPN: '🇯🇵', JAPAN: '🇯🇵',
  AU: '🇦🇺', AUS: '🇦🇺', AUSTRALIA: '🇦🇺',
  ID: '🇮🇩', IDN: '🇮🇩', INDONESIA: '🇮🇩',
  VN: '🇻🇳', VNM: '🇻🇳', VIETNAM: '🇻🇳',
  TR: '🇹🇷', TUR: '🇹🇷', TURKEY: '🇹🇷',
  EG: '🇪🇬', EGY: '🇪🇬', EGYPT: '🇪🇬',
  LK: '🇱🇰', LKA: '🇱🇰', 'SRI LANKA': '🇱🇰',
  MV: '🇲🇻', MDV: '🇲🇻', MALDIVES: '🇲🇻',
  HK: '🇭🇰', HKG: '🇭🇰', 'HONG KONG': '🇭🇰',
  KR: '🇰🇷', KOR: '🇰🇷', 'SOUTH KOREA': '🇰🇷', KOREA: '🇰🇷',
  BR: '🇧🇷', BRA: '🇧🇷', BRAZIL: '🇧🇷',
  ZA: '🇿🇦', ZAF: '🇿🇦', 'SOUTH AFRICA': '🇿🇦',
  DE: '🇩🇪', DEU: '🇩🇪', GERMANY: '🇩🇪',
  FR: '🇫🇷', FRA: '🇫🇷', FRANCE: '🇫🇷',
  IT: '🇮🇹', ITA: '🇮🇹', ITALY: '🇮🇹',
  ES: '🇪🇸', ESP: '🇪🇸', SPAIN: '🇪🇸',
  NL: '🇳🇱', NLD: '🇳🇱', NETHERLANDS: '🇳🇱',
  AT: '🇦🇹', AUT: '🇦🇹', AUSTRIA: '🇦🇹',
  BE: '🇧🇪', BEL: '🇧🇪', BELGIUM: '🇧🇪',
  SE: '🇸🇪', SWE: '🇸🇪', SWEDEN: '🇸🇪',
  NO: '🇳🇴', NOR: '🇳🇴', NORWAY: '🇳🇴',
  DK: '🇩🇰', DNK: '🇩🇰', DENMARK: '🇩🇰',
  FI: '🇫🇮', FIN: '🇫🇮', FINLAND: '🇫🇮',
  PT: '🇵🇹', PRT: '🇵🇹', PORTUGAL: '🇵🇹',
  GR: '🇬🇷', GRC: '🇬🇷', GREECE: '🇬🇷',
  PL: '🇵🇱', POL: '🇵🇱', POLAND: '🇵🇱',
  CZ: '🇨🇿', CZE: '🇨🇿', CZECHIA: '🇨🇿', 'CZECH REPUBLIC': '🇨🇿',
  HU: '🇭🇺', HUN: '🇭🇺', HUNGARY: '🇭🇺',
  IE: '🇮🇪', IRL: '🇮🇪', IRELAND: '🇮🇪',
  IS: '🇮🇸', ISL: '🇮🇸', ICELAND: '🇮🇸',
  RU: '🇷🇺', RUS: '🇷🇺', RUSSIA: '🇷🇺',
  CN: '🇨🇳', CHN: '🇨🇳', CHINA: '🇨🇳',
  PH: '🇵🇭', PHL: '🇵🇭', PHILIPPINES: '🇵🇭',
  MX: '🇲🇽', MEX: '🇲🇽', MEXICO: '🇲🇽',
  SA: '🇸🇦', SAU: '🇸🇦', 'SAUDI ARABIA': '🇸🇦',
  QA: '🇶🇦', QAT: '🇶🇦', QATAR: '🇶🇦',
  OM: '🇴🇲', OMN: '🇴🇲', OMAN: '🇴🇲',
  KW: '🇰🇼', KWT: '🇰🇼', KUWAIT: '🇰🇼',
  BH: '🇧🇭', BHR: '🇧🇭', BAHRAIN: '🇧🇭',
  IL: '🇮🇱', ISR: '🇮🇱', ISRAEL: '🇮🇱',
  NP: '🇳🇵', NPL: '🇳🇵', NEPAL: '🇳🇵',
  BD: '🇧🇩', BGD: '🇧🇩', BANGLADESH: '🇧🇩',
  PK: '🇵🇰', PAK: '🇵🇰', PAKISTAN: '🇵🇰',
  RO: '🇷🇴', ROU: '🇷🇴', ROMANIA: '🇷🇴',
  BG: '🇧🇬', BGR: '🇧🇬', BULGARIA: '🇧🇬',
  HR: '🇭🇷', HRV: '🇭🇷', CROATIA: '🇭🇷',
  SI: '🇸🇮', SVN: '🇸🇮', SLOVENIA: '🇸🇮',
  SK: '🇸🇰', SVK: '🇸🇰', SLOVAKIA: '🇸🇰',
  EE: '🇪🇪', EST: '🇪🇪', ESTONIA: '🇪🇪',
  LV: '🇱🇻', LVA: '🇱🇻', LATVIA: '🇱🇻',
  LT: '🇱🇹', LTU: '🇱🇹', LITHUANIA: '🇱🇹',
  LU: '🇱🇺', LUX: '🇱🇺', LUXEMBOURG: '🇱🇺',
  MT: '🇲🇹', MLT: '🇲🇹', MALTA: '🇲🇹',
  CY: '🇨🇾', CYP: '🇨🇾', CYPRUS: '🇨🇾',
  KE: '🇰🇪', KEN: '🇰🇪', KENYA: '🇰🇪',
  TZ: '🇹🇿', TZA: '🇹🇿', TANZANIA: '🇹🇿',
  MU: '🇲🇺', MUS: '🇲🇺', MAURITIUS: '🇲🇺',
  SC: '🇸🇨', SYC: '🇸🇨', SEYCHELLES: '🇸🇨',
  GE: '🇬🇪', GEO: '🇬🇪', GEORGIA: '🇬🇪',
  AZ: '🇦🇿', AZE: '🇦🇿', AZERBAIJAN: '🇦🇿',
  AM: '🇦🇲', ARM: '🇦🇲', ARMENIA: '🇦🇲',
  KZ: '🇰🇿', KAZ: '🇰🇿', KAZAKHSTAN: '🇰🇿',
  UZ: '🇺🇿', UZB: '🇺🇿', UZBEKISTAN: '🇺🇿',
  AR: '🇦🇷', ARG: '🇦🇷', ARGENTINA: '🇦🇷',
  CL: '🇨🇱', CHL: '🇨🇱', CHILE: '🇨🇱',
  CO: '🇨🇴', COL: '🇨🇴', COLOMBIA: '🇨🇴',
  PE: '🇵🇪', PER: '🇵🇪', PERU: '🇵🇪',
};

// Main flag resolution helper:
// If backend responds with a valid country flag -> show that!
// If backend does NOT respond with a country flag (or responds letters) -> use hardcoded country flags!
export function getCountryFlag(identifier, backendFlag = null) {
  if (isActualFlagEmoji(backendFlag)) {
    return backendFlag;
  }
  if (isActualFlagEmoji(identifier)) {
    return identifier;
  }
  const clean = String(identifier || '').toUpperCase().trim();
  if (HARDCODED_COUNTRY_FLAGS[clean]) {
    return HARDCODED_COUNTRY_FLAGS[clean];
  }
  // Convert 2-letter ISO code to emoji
  if (/^[A-Z]{2}$/.test(clean)) {
    const codePoints = [...clean].map((char) => 0x1f1e6 + char.charCodeAt(0) - 65);
    return String.fromCodePoint(...codePoints);
  }
  return '🌍';
}

// Convert emoji flag to 2-letter ISO code
export function flagEmojiToIso2(emoji) {
  if (!emoji || typeof emoji !== 'string') return null;
  const chars = [...emoji];
  if (chars.length >= 2) {
    const cp1 = chars[0].codePointAt(0);
    const cp2 = chars[1].codePointAt(0);
    if (cp1 >= 0x1f1e6 && cp1 <= 0x1f1ff && cp2 >= 0x1f1e6 && cp2 <= 0x1f1ff) {
      return String.fromCharCode(cp1 - 0x1f1e6 + 65, cp2 - 0x1f1e6 + 65).toUpperCase();
    }
  }
  return null;
}

export const ISO3_TO_ISO2 = {
  MYS: 'MY',
  USA: 'US',
  SCH: 'EU',
  EUR: 'EU',
  CHE: 'CH',
  GBR: 'GB',
  CAN: 'CA',
  NZL: 'NZ',
  SGP: 'SG',
  THA: 'TH',
  ARE: 'AE',
  IND: 'IN',
  JPN: 'JP',
  AUS: 'AU',
  IDN: 'ID',
  VNM: 'VN',
  TUR: 'TR',
  EGY: 'EG',
  LKA: 'LK',
  MDV: 'MV',
  HKG: 'HK',
  KOR: 'KR',
  BRA: 'BR',
  ZAF: 'ZA',
  DEU: 'DE',
  FRA: 'FR',
  ITA: 'IT',
  ESP: 'ES',
  NLD: 'NL',
  AUT: 'AT',
  BEL: 'BE',
  SWE: 'SE',
  NOR: 'NO',
  DNK: 'DK',
  FIN: 'FI',
  PRT: 'PT',
  GRC: 'GR',
  POL: 'PL',
  CZE: 'CZ',
  HUN: 'HU',
  IRL: 'IE',
  ISL: 'IS',
  RUS: 'RU',
  CHN: 'CN',
  PHL: 'PH',
  MEX: 'MX',
  SAU: 'SA',
  QAT: 'QA',
  OMN: 'OM',
  KWT: 'KW',
  BHR: 'BH',
  ISR: 'IL',
  NPL: 'NP',
  BGD: 'BD',
  PAK: 'PK',
  ROU: 'RO',
  BGR: 'BG',
  HRV: 'HR',
  SVN: 'SI',
  SVK: 'SK',
  EST: 'EE',
  LVA: 'LV',
  LTU: 'LT',
  LUX: 'LU',
  MLT: 'MT',
  CYP: 'CY',
};

export const NAME_TO_ISO2 = {
  SWITZERLAND: 'CH',
  'UNITED KINGDOM': 'GB',
  UK: 'GB',
  ENGLAND: 'GB',
  CANADA: 'CA',
  'NEW ZEALAND': 'NZ',
  NEWZEALAND: 'NZ',
  MALAYSIA: 'MY',
  THAILAND: 'TH',
  'UNITED STATES': 'US',
  USA: 'US',
  AMERICA: 'US',
  'SCHENGEN (EUROPE)': 'EU',
  SCHENGEN: 'EU',
  EUROPE: 'EU',
  SINGAPORE: 'SG',
  'UNITED ARAB EMIRATES': 'AE',
  UAE: 'AE',
  DUBAI: 'AE',
  INDIA: 'IN',
  JAPAN: 'JP',
  AUSTRALIA: 'AU',
  INDONESIA: 'ID',
  BALI: 'ID',
  VIETNAM: 'VN',
  TURKEY: 'TR',
  EGYPT: 'EG',
  'SRI LANKA': 'LK',
  MALDIVES: 'MV',
  'HONG KONG': 'HK',
  'SOUTH KOREA': 'KR',
  BRAZIL: 'BR',
  'SOUTH AFRICA': 'ZA',
  GERMANY: 'DE',
  FRANCE: 'FR',
  ITALY: 'IT',
  SPAIN: 'ES',
  NETHERLANDS: 'NL',
};

export function CountryFlag({
  code,
  flag,
  country_flag,
  countryName,
  name,
  className = 'w-6 h-6',
}) {
  const backendFlag = flag || country_flag;

  // Resolve country code to 2-letter ISO or normalized key
  // This handles:
  // 1) Backend emoji flags (converts to ISO-2 so we render actual SVG instead of Windows letters)
  // 2) 3-letter codes like MYS, USA, SCH, SGP, THA, GBR, CAN, NZL, CHE
  // 3) Full country names like "Malaysia", "United States", "Schengen (Europe)"
  let c = '';
  const fromEmoji = flagEmojiToIso2(backendFlag) || flagEmojiToIso2(code);
  if (fromEmoji) {
    c = fromEmoji;
  } else {
    const rawCode = String(code || '').toUpperCase().trim();
    if (ISO3_TO_ISO2[rawCode]) {
      c = ISO3_TO_ISO2[rawCode];
    } else if (/^[A-Z]{2}$/.test(rawCode)) {
      c = rawCode;
    } else {
      const rawName = String(countryName || name || '').toUpperCase().trim();
      if (NAME_TO_ISO2[rawName]) {
        c = NAME_TO_ISO2[rawName];
      } else {
        c = rawCode || rawName;
      }
    }
  }

  switch (c) {
    // 29 Schengen Countries + Popular Destinations
    case 'CH':
    case 'CHE':
    case 'SWITZERLAND':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#D52B1E" />
          <rect x="13.5" y="7" width="5" height="18" fill="#FFFFFF" rx="0.5" />
          <rect x="7" y="13.5" width="18" height="5" fill="#FFFFFF" rx="0.5" />
        </svg>
      );
    case 'EU':
    case 'SCH':
    case 'SCHENGEN':
    case 'EUROPE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#003399" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, idx) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 16 + 9.5 * Math.sin(rad);
            const cy = 16 - 9.5 * Math.cos(rad);
            return <circle key={idx} cx={cx} cy={cy} r="1.15" fill="#FFCC00" />;
          })}
        </svg>
      );
    case 'LI':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleLI"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleLI)">
            <rect width="32" height="16" fill="#002B7F" />
            <rect y="16" width="32" height="16" fill="#CE1126" />
            <circle cx="8" cy="8" r="3" fill="#FFD100" />
            <circle cx="8" cy="7" r="1.2" fill="#002B7F" />
          </g>
        </svg>
      );
    case 'LT':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleLT"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleLT)">
            <rect width="32" height="10.7" fill="#FDB913" />
            <rect y="10.7" width="32" height="10.6" fill="#006A44" />
            <rect y="21.3" width="32" height="10.7" fill="#C1272D" />
          </g>
        </svg>
      );
    case 'LU':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleLU"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleLU)">
            <rect width="32" height="10.7" fill="#ED2939" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#00A1DE" />
          </g>
        </svg>
      );
    case 'MT':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleMT"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleMT)">
            <rect width="16" height="32" fill="#FFFFFF" />
            <rect x="16" width="16" height="32" fill="#C8102E" />
            <rect x="4" y="5" width="4" height="4" fill="#9CA3AF" rx="0.5" />
          </g>
        </svg>
      );
    case 'NL':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleNL"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleNL)">
            <rect width="32" height="10.7" fill="#AE1C28" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#21468B" />
          </g>
        </svg>
      );
    case 'NO':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleNO"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleNO)">
            <rect width="32" height="32" fill="#BA0C2F" />
            <rect x="9" width="6" height="32" fill="#FFFFFF" />
            <rect y="13" width="32" height="6" fill="#FFFFFF" />
            <rect x="10.5" width="3" height="32" fill="#00205B" />
            <rect y="14.5" width="32" height="3" fill="#00205B" />
          </g>
        </svg>
      );
    case 'PL':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circlePL"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circlePL)">
            <rect width="32" height="16" fill="#FFFFFF" />
            <rect y="16" width="32" height="16" fill="#DC143C" />
          </g>
        </svg>
      );
    case 'PT':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circlePT"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circlePT)">
            <rect width="13" height="32" fill="#046A38" />
            <rect x="13" width="19" height="32" fill="#DA291C" />
            <circle cx="13" cy="16" r="4.5" fill="#FFD100" stroke="#000000" strokeWidth="0.5" />
            <circle cx="13" cy="16" r="2.5" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'RO':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleRO"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleRO)">
            <rect width="10.7" height="32" fill="#002B7F" />
            <rect x="10.7" width="10.6" height="32" fill="#FCD116" />
            <rect x="21.3" width="10.7" height="32" fill="#CE1126" />
          </g>
        </svg>
      );
    case 'SK':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleSK"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleSK)">
            <rect width="32" height="10.7" fill="#FFFFFF" />
            <rect y="10.7" width="32" height="10.6" fill="#0B4EA2" />
            <rect y="21.3" width="32" height="10.7" fill="#EE1C25" />
            <path d="M7 11h6v6c0 3-3 5-3 5s-3-2-3-5v-6z" fill="#EE1C25" stroke="#FFFFFF" strokeWidth="0.6" />
            <path d="M10 13v6M8 15h4" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'SI':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleSI"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleSI)">
            <rect width="32" height="10.7" fill="#FFFFFF" />
            <rect y="10.7" width="32" height="10.6" fill="#005DA4" />
            <rect y="21.3" width="32" height="10.7" fill="#ED1C24" />
            <path d="M7 8h5v5c0 2-2.5 3.5-2.5 3.5S7 15 7 13V8z" fill="#005DA4" stroke="#FFFFFF" strokeWidth="0.6" />
            <polygon points="9.5,10 8,13 11,13" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'ES':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleES"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleES)">
            <rect width="32" height="8" fill="#AA151B" />
            <rect y="8" width="32" height="16" fill="#F1BF00" />
            <rect y="24" width="32" height="8" fill="#AA151B" />
            <circle cx="10" cy="16" r="2.8" fill="#AA151B" />
            <circle cx="10" cy="16" r="1.6" fill="#F1BF00" />
          </g>
        </svg>
      );
    case 'SE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleSE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleSE)">
            <rect width="32" height="32" fill="#006AA7" />
            <rect x="10" width="4" height="32" fill="#FECC00" />
            <rect y="14" width="32" height="4" fill="#FECC00" />
          </g>
        </svg>
      );
    case 'AT':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleAT"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleAT)">
            <rect width="32" height="10.7" fill="#ED2939" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#ED2939" />
          </g>
        </svg>
      );
    case 'BE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleBE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleBE)">
            <rect width="10.7" height="32" fill="#000000" />
            <rect x="10.7" width="10.6" height="32" fill="#FDDA24" />
            <rect x="21.3" width="10.7" height="32" fill="#EF3340" />
          </g>
        </svg>
      );
    case 'BG':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleBG"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleBG)">
            <rect width="32" height="10.7" fill="#FFFFFF" />
            <rect y="10.7" width="32" height="10.6" fill="#00966E" />
            <rect y="21.3" width="32" height="10.7" fill="#D62612" />
          </g>
        </svg>
      );
    case 'HR':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleHR"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleHR)">
            <rect width="32" height="10.7" fill="#FF0000" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#171796" />
            <rect x="13" y="12" width="6" height="8" rx="1" fill="#FF0000" stroke="#FFFFFF" strokeWidth="0.5" />
            <rect x="14.5" y="13.5" width="3" height="5" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'CZ':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleCZ"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleCZ)">
            <rect width="32" height="16" fill="#FFFFFF" />
            <rect y="16" width="32" height="16" fill="#D7141A" />
            <polygon points="0,0 16,16 0,32" fill="#11457E" />
          </g>
        </svg>
      );
    case 'DK':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleDK"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleDK)">
            <rect width="32" height="32" fill="#C60C30" />
            <rect x="10" width="4" height="32" fill="#FFFFFF" />
            <rect y="14" width="32" height="4" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'EE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleEE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleEE)">
            <rect width="32" height="10.7" fill="#0072CE" />
            <rect y="10.7" width="32" height="10.6" fill="#000000" />
            <rect y="21.3" width="32" height="10.7" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'FI':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleFI"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleFI)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect x="10" width="5" height="32" fill="#002F6C" />
            <rect y="13.5" width="32" height="5" fill="#002F6C" />
          </g>
        </svg>
      );
    case 'FR':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleFR"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleFR)">
            <rect width="10.7" height="32" fill="#002654" />
            <rect x="10.7" width="10.6" height="32" fill="#FFFFFF" />
            <rect x="21.3" width="10.7" height="32" fill="#ED2939" />
          </g>
        </svg>
      );
    case 'DE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleDE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleDE)">
            <rect width="32" height="10.7" fill="#000000" />
            <rect y="10.7" width="32" height="10.6" fill="#DD0000" />
            <rect y="21.3" width="32" height="10.7" fill="#FFCE00" />
          </g>
        </svg>
      );
    case 'GR':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleGR"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleGR)">
            <rect width="32" height="32" fill="#0D5EAF" />
            <rect y="3.5" width="32" height="3.5" fill="#FFFFFF" />
            <rect y="10.5" width="32" height="3.5" fill="#FFFFFF" />
            <rect y="17.5" width="32" height="3.5" fill="#FFFFFF" />
            <rect y="24.5" width="32" height="3.5" fill="#FFFFFF" />
            <rect width="14" height="14" fill="#0D5EAF" />
            <rect x="5.5" width="3" height="14" fill="#FFFFFF" />
            <rect y="5.5" width="14" height="3" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'HU':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleHU"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleHU)">
            <rect width="32" height="10.7" fill="#CE2939" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#477050" />
          </g>
        </svg>
      );
    case 'IS':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleIS"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleIS)">
            <rect width="32" height="32" fill="#02529C" />
            <rect x="9" width="6" height="32" fill="#FFFFFF" />
            <rect y="13" width="32" height="6" fill="#FFFFFF" />
            <rect x="10.5" width="3" height="32" fill="#DC1E35" />
            <rect y="14.5" width="32" height="3" fill="#DC1E35" />
          </g>
        </svg>
      );
    case 'IT':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleIT"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleIT)">
            <rect width="10.7" height="32" fill="#009246" />
            <rect x="10.7" width="10.6" height="32" fill="#FFFFFF" />
            <rect x="21.3" width="10.7" height="32" fill="#CE2B37" />
          </g>
        </svg>
      );
    case 'LV':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleLV"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleLV)">
            <rect width="32" height="12.8" fill="#9E3039" />
            <rect y="12.8" width="32" height="6.4" fill="#FFFFFF" />
            <rect y="19.2" width="32" height="12.8" fill="#9E3039" />
          </g>
        </svg>
      );

    // Other Global Countries
    case 'JP':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="6" fill="#BC002D" />
        </svg>
      );
    case 'ID':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#FFFFFF" />
          <path d="M0 16C0 7.163 7.163 0 16 0s16 7.163 16 16H0z" fill="#CE1126" />
        </svg>
      );
    case 'VN':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#DA251D" />
          <polygon
            points="16,8 18.5,14 25,14 19.5,18 21.5,24 16,20 10.5,24 12.5,18 7,14 13.5,14"
            fill="#FFFF00"
          />
        </svg>
      );
    case 'HK':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#EC1B24" />
          <circle cx="16" cy="16" r="4.5" fill="#FFFFFF" opacity="0.9" />
          <circle cx="16" cy="16" r="2.5" fill="#EC1B24" />
        </svg>
      );
    case 'TH':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleTH"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleTH)">
            <rect width="32" height="32" fill="#ED1C24" />
            <rect y="5.3" width="32" height="21.4" fill="#FFFFFF" />
            <rect y="10.7" width="32" height="10.6" fill="#241D4F" />
          </g>
        </svg>
      );
    case 'AE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleAE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleAE)">
            <rect width="32" height="10.7" fill="#00732F" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#000000" />
            <rect width="8" height="32" fill="#FF0000" />
          </g>
        </svg>
      );
    case 'MY':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleMY"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleMY)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect y="0" width="32" height="2.3" fill="#CC0000" />
            <rect y="4.6" width="32" height="2.3" fill="#CC0000" />
            <rect y="9.2" width="32" height="2.3" fill="#CC0000" />
            <rect y="13.8" width="32" height="2.3" fill="#CC0000" />
            <rect y="18.4" width="32" height="2.3" fill="#CC0000" />
            <rect y="23" width="32" height="2.3" fill="#CC0000" />
            <rect y="27.6" width="32" height="2.3" fill="#CC0000" />
            <rect width="16" height="16" fill="#000066" />
            <circle cx="9" cy="8" r="4.5" fill="#FFCC00" />
            <circle cx="10.5" cy="8" r="3.8" fill="#000066" />
          </g>
        </svg>
      );
    case 'EG':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleEG"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleEG)">
            <rect width="32" height="10.7" fill="#CE1126" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#000000" />
            <circle cx="16" cy="16" r="2.2" fill="#C09300" />
          </g>
        </svg>
      );
    case 'US':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleUS"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleUS)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect y="0" width="32" height="2.5" fill="#B22234" />
            <rect y="4.9" width="32" height="2.5" fill="#B22234" />
            <rect y="9.8" width="32" height="2.5" fill="#B22234" />
            <rect y="14.8" width="32" height="2.5" fill="#B22234" />
            <rect y="19.7" width="32" height="2.5" fill="#B22234" />
            <rect y="24.6" width="32" height="2.5" fill="#B22234" />
            <rect y="29.5" width="32" height="2.5" fill="#B22234" />
            <rect width="14" height="16" fill="#3C3B6E" />
            <circle cx="4" cy="5" r="1" fill="#FFFFFF" />
            <circle cx="8" cy="5" r="1" fill="#FFFFFF" />
            <circle cx="6" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="10" cy="9" r="1" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'LK':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleLK"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleLK)">
            <rect width="32" height="32" fill="#FFBE00" />
            <rect x="2" y="2" width="28" height="28" fill="#8D153A" />
            <rect x="2" y="2" width="5" height="28" fill="#00534E" />
            <rect x="7" y="2" width="5" height="28" fill="#EB7400" />
          </g>
        </svg>
      );
    case 'TR':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#E30A17" />
          <circle cx="14" cy="16" r="6" fill="#FFFFFF" />
          <circle cx="15.5" cy="16" r="4.8" fill="#E30A17" />
          <polygon
            points="19,16 22,14.8 20.8,17.8 23,16.8 21.2,19"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'SA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#006C35" />
          <rect x="8" y="17" width="16" height="1.5" rx="0.5" fill="#FFFFFF" />
          <path d="M12 13h8M14 11h4" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'AZ':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleAZ"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleAZ)">
            <rect width="32" height="10.7" fill="#00B5E2" />
            <rect y="10.7" width="32" height="10.6" fill="#EF3340" />
            <rect y="21.3" width="32" height="10.7" fill="#509E2F" />
            <circle cx="15" cy="16" r="3.2" fill="#FFFFFF" />
            <circle cx="15.8" cy="16" r="2.5" fill="#EF3340" />
            <polygon
              points="18.5,16 20,15 19.5,16.5 21,16.8 19.5,17.2 19.8,18.8 18.5,17.5"
              fill="#FFFFFF"
            />
          </g>
        </svg>
      );
    case 'CA':
    case 'CAN':
    case 'CANADA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleCA"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleCA)">
            <rect width="32" height="32" fill="#FF0000" />
            <rect x="8" width="16" height="32" fill="#FFFFFF" />
            <path
              d="M16 8 L17 12 L19.5 11 L18.5 13.5 L21 14.5 L20.5 16.5 L18 16 L19 18.5 L16.8 18 L16.5 23 L15.5 23 L15.2 18 L13 18.5 L14 16 L11.5 16.5 L11 14.5 L13.5 13.5 L12.5 11 L15 12 Z"
              fill="#FF0000"
            />
          </g>
        </svg>
      );
    case 'NZ':
    case 'NZL':
    case 'NEW ZEALAND':
    case 'NEWZEALAND':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleNZ"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleNZ)">
            <rect width="32" height="32" fill="#00247D" />
            <circle cx="23" cy="9" r="1.8" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
            <circle cx="20" cy="15" r="1.5" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
            <circle cx="26" cy="17" r="1.5" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
            <circle cx="23" cy="23" r="2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6" />
            <rect width="14" height="14" fill="#00247D" />
            <path d="M0 0L14 14M14 0L0 14" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M0 0L14 14M14 0L0 14" stroke="#CC142B" strokeWidth="1" />
            <path d="M7 0v14M0 7h14" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M7 0v14M0 7h14" stroke="#CC142B" strokeWidth="1.8" />
          </g>
        </svg>
      );
    case 'GB':
    case 'GBR':
    case 'UK':
    case 'UNITED KINGDOM':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleGB"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleGB)">
            <rect width="32" height="32" fill="#012169" />
            <path d="M0 0L32 32M32 0L0 32" stroke="#FFFFFF" strokeWidth="4.5" />
            <path d="M0 0L32 32M32 0L0 32" stroke="#C8102E" strokeWidth="2.2" />
            <path d="M16 0v32M0 16h32" stroke="#FFFFFF" strokeWidth="8" />
            <path d="M16 0v32M0 16h32" stroke="#C8102E" strokeWidth="4.8" />
          </g>
        </svg>
      );
    case 'MY':
    case 'MYS':
    case 'MALAYSIA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleMY"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleMY)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect y="0" width="32" height="2.3" fill="#CC0000" />
            <rect y="4.6" width="32" height="2.3" fill="#CC0000" />
            <rect y="9.2" width="32" height="2.3" fill="#CC0000" />
            <rect y="13.8" width="32" height="2.3" fill="#CC0000" />
            <rect y="18.4" width="32" height="2.3" fill="#CC0000" />
            <rect y="23" width="32" height="2.3" fill="#CC0000" />
            <rect y="27.6" width="32" height="2.3" fill="#CC0000" />
            <rect width="16" height="17" fill="#000066" />
            <circle cx="7" cy="8.5" r="4.5" fill="#FFCC00" />
            <circle cx="8.2" cy="8.5" r="3.7" fill="#000066" />
            <circle cx="10" cy="8.5" r="2.2" fill="#FFCC00" />
          </g>
        </svg>
      );
    case 'TH':
    case 'THA':
    case 'THAILAND':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleTH"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleTH)">
            <rect width="32" height="5.33" fill="#A51931" />
            <rect y="5.33" width="32" height="5.34" fill="#F4F5F8" />
            <rect y="10.67" width="32" height="10.66" fill="#2D2A4A" />
            <rect y="21.33" width="32" height="5.34" fill="#F4F5F8" />
            <rect y="26.67" width="32" height="5.33" fill="#A51931" />
          </g>
        </svg>
      );
    case 'US':
    case 'USA':
    case 'UNITED STATES':
    case 'AMERICA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleUS"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleUS)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect y="0" width="32" height="2.46" fill="#B22234" />
            <rect y="4.92" width="32" height="2.46" fill="#B22234" />
            <rect y="9.84" width="32" height="2.46" fill="#B22234" />
            <rect y="14.76" width="32" height="2.46" fill="#B22234" />
            <rect y="19.68" width="32" height="2.46" fill="#B22234" />
            <rect y="24.6" width="32" height="2.46" fill="#B22234" />
            <rect y="29.52" width="32" height="2.48" fill="#B22234" />
            <rect width="14" height="17.2" fill="#3C3B6E" />
            <circle cx="3.5" cy="4" r="0.9" fill="#FFFFFF" />
            <circle cx="7" cy="4" r="0.9" fill="#FFFFFF" />
            <circle cx="10.5" cy="4" r="0.9" fill="#FFFFFF" />
            <circle cx="5.25" cy="8.5" r="0.9" fill="#FFFFFF" />
            <circle cx="8.75" cy="8.5" r="0.9" fill="#FFFFFF" />
            <circle cx="3.5" cy="13" r="0.9" fill="#FFFFFF" />
            <circle cx="7" cy="13" r="0.9" fill="#FFFFFF" />
            <circle cx="10.5" cy="13" r="0.9" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'AE':
    case 'ARE':
    case 'UAE':
    case 'UNITED ARAB EMIRATES':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleAE"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleAE)">
            <rect width="32" height="10.7" fill="#00732F" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#000000" />
            <rect width="9" height="32" fill="#FF0000" />
          </g>
        </svg>
      );
    case 'SG':
    case 'SGP':
    case 'SINGAPORE':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleSG"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleSG)">
            <rect width="32" height="16" fill="#ED2939" />
            <rect y="16" width="32" height="16" fill="#FFFFFF" />
            <circle cx="8" cy="8" r="4.5" fill="#FFFFFF" />
            <circle cx="9.2" cy="8" r="3.7" fill="#ED2939" />
          </g>
        </svg>
      );
    case 'IN':
    case 'IND':
    case 'INDIA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleIN"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleIN)">
            <rect width="32" height="10.7" fill="#FF9933" />
            <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
            <rect y="21.3" width="32" height="10.7" fill="#138808" />
            <circle cx="16" cy="16" r="3.5" fill="none" stroke="#000080" strokeWidth="0.8" />
            <circle cx="16" cy="16" r="0.7" fill="#000080" />
          </g>
        </svg>
      );
    case 'JP':
    case 'JPN':
    case 'JAPAN':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleJP"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleJP)">
            <rect width="32" height="32" fill="#FFFFFF" />
            <circle cx="16" cy="16" r="6" fill="#BC002D" />
          </g>
        </svg>
      );
    case 'AU':
    case 'AUS':
    case 'AUSTRALIA':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none">
          <clipPath id="circleAU"><circle cx="16" cy="16" r="16" /></clipPath>
          <g clipPath="url(#circleAU)">
            <rect width="32" height="32" fill="#00008B" />
            <circle cx="23" cy="9" r="1.2" fill="#FFFFFF" />
            <circle cx="20" cy="15" r="1.2" fill="#FFFFFF" />
            <circle cx="26" cy="17" r="1.2" fill="#FFFFFF" />
            <circle cx="23" cy="23" r="1.5" fill="#FFFFFF" />
            <circle cx="9" cy="23" r="2.2" fill="#FFFFFF" />
            <rect width="14" height="14" fill="#00008B" />
            <path d="M0 0L14 14M14 0L0 14" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M0 0L14 14M14 0L0 14" stroke="#CC142B" strokeWidth="1" />
            <path d="M7 0v14M0 7h14" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M7 0v14M0 7h14" stroke="#CC142B" strokeWidth="1.8" />
          </g>
        </svg>
      );
    default: {
      const iso = (/^[A-Z]{2}$/.test(c) ? c : (ISO3_TO_ISO2[c] || NAME_TO_ISO2[c]))?.toLowerCase();
      if (iso) {
        return (
          <img
            src={`https://flagcdn.com/w80/${iso}.png`}
            alt={countryName || name || c}
            className={`${className} object-cover rounded-full shadow-2xs`}
            loading="lazy"
          />
        );
      }
      const fallbackEmoji = getCountryFlag(c || countryName || name);
      return (
        <span
          className={`inline-flex items-center justify-center text-center select-none text-base leading-none ${className}`}
          title={countryName || name || c}
        >
          {fallbackEmoji}
        </span>
      );
    }
  }
}
